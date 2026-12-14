import test from 'node:test';
import assert from 'node:assert/strict';
import {withRenderDefaults,renderOptions,previewOptions} from '../src/render-options.js';
import {createEnvironment,restoreEnvironment} from '../src/environment.js';
import {preset,toURL} from '../src/settings.js';
import {OCEAN} from '../src/wgsl/ocean.js';
import {FOAM_UPDATE} from '../src/wgsl/sim.js';
import {breakingEventsShader} from '../src/wgsl/breaking-events.js';
import {breakingPhaseShader} from '../src/wgsl/breaking-phase.js';
import {foamTransportShader} from '../src/wgsl/foam-transport.js';
import {lightStorageShader} from '../src/wgsl/light-storage.js';
import {CLOUD_VOLUME} from '../src/wgsl/clouds.js';
import {cloudWorkShader} from '../src/wgsl/cloud-work.js';
import {cloudOrganizationShader} from '../src/wgsl/cloud-organization.js';

test('normal development resolves to the reviewed pair without overriding historical comparisons',()=>{
  const normal=withRenderDefaults('preset=storm&seed=1307');
  assert.deepEqual(renderOptions(normal),{abBreaking:'phase-resident',abFoam:'relief',abRadiance:'scaled',abLightCache:'responsive',abClouds:'profile',abDusk:'adapt',abDepth:'integrated',abRain:'velocity'});
  assert.equal(normal.get('seed'),'1307');
  for(const choice of ['abDefaults=legacy','maBreaking=gravity','abBreaking=phase-field',
    'abFoam=volume','abWhitewater=parcels','abCrestLife=supported','abFoamPattern=bubbles']){
    const requested=new URLSearchParams(choice);
    assert.equal(withRenderDefaults(requested).toString(),requested.toString());
    assert.equal(requested.toString(),choice);
  }
  assert.deepEqual(renderOptions(withRenderDefaults('abBreaking=phase-resident&abFoam=relief')),
    {abBreaking:'phase-resident',abFoam:'relief'});
  assert.equal(withRenderDefaults('aa=taa').get('abRadiance'),'scaled');
  assert.equal(withRenderDefaults('abRadiance=legacy').get('abRadiance'),'legacy');
});

test('shared effective defaults and the legacy comparison survive reloads',()=>{
  for(const requested of ['', 'abDefaults=legacy','abBreaking=phase-field']){
    const effective=renderOptions(withRenderDefaults(requested));
    const url=toURL(preset('storm'),{x:0,y:8,z:0,yaw:0,pitch:0},30,
      'http://localhost:8080/?shot=private.png&stage=private',undefined,effective);
    const query=new URL(url).searchParams;
    assert.deepEqual(renderOptions(withRenderDefaults(query)),effective);
    assert.equal(query.has('shot'),false);assert.equal(query.has('stage'),false);
  }
});

test('preview switching retains the time, weather and camera and drops unrelated experiments',()=>{
  const settings=preset('storm'),environment=createEnvironment(settings,1500.25);
  const camera={x:201,y:8,z:-71,yaw:Math.PI/2,pitch:0};
  for(const id of ['standard','waves','optics','weather','breaking','combined','integrated']){
    const choice=previewOptions(id);
    const link=new URL(toURL(settings,camera,1500.25,'http://localhost/?abWater=volume&shot=private.png',environment,choice));
    const params=link.searchParams;
    assert.deepEqual(renderOptions(params),choice);
    assert.equal(params.get('cam'),'201,8,-71,90,0');
    assert.equal(Number(params.get('t')),1500.25);
    assert.deepEqual(restoreEnvironment(JSON.parse(params.get('environment')),settings),environment);
    const active=withRenderDefaults(params);
    assert.equal(active.get('abDusk'),'adapt');
    assert.equal(active.get('abFoam'),'relief');
    assert.equal(active.has('abRoller'),['combined','breaking','integrated'].includes(id));
    assert.equal(active.has('abWeather'),['combined','weather','integrated'].includes(id));
    assert.equal(active.has('abTrail'),id==='integrated');
  }
  assert.throws(()=>previewOptions('toString'));
});

test('default selection generates the exact reviewed shader paths',()=>{
  const normal=withRenderDefaults(''),reviewed=new URLSearchParams('abBreaking=phase-resident&abFoam=relief&abRadiance=scaled&abLightCache=responsive&abClouds=profile');
  const foam=q=>breakingPhaseShader(breakingEventsShader(FOAM_UPDATE,q),q);
  const ocean=q=>lightStorageShader(foamTransportShader(breakingEventsShader(OCEAN,q),q),q);
  assert.equal(foam(normal),foam(reviewed));assert.equal(ocean(normal),ocean(reviewed));
  const clouds=q=>cloudOrganizationShader(cloudWorkShader(CLOUD_VOLUME,q),q);
  assert.equal(clouds(normal),clouds(reviewed));
  const legacy=withRenderDefaults('abDefaults=legacy');
  assert.equal(foam(legacy),FOAM_UPDATE);assert.equal(ocean(legacy),OCEAN);
});
