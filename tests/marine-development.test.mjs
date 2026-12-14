import test from 'node:test';
import assert from 'node:assert/strict';
import {phaseInitializer} from '../src/wave-phases.js';
import {PATCHES,omega} from '../src/numerics.js';
import {independentSwell} from '../src/wgsl/independent-swell.js';
import {SIM_INIT} from '../src/wgsl/sim.js';
import {stormPulse,weatherColumns,cloudEvolution} from '../src/wgsl/weather-columns.js';
import {duskGain,depthLighting,spanLighting} from '../src/wgsl/marine-light.js';
import {LENS_DECAY,lensScatter,focusLighting} from '../src/wgsl/marine-light.js';
import {WAVE_SHADOW} from '../src/wgsl/wave-visibility.js';
import {COMPOSITE} from '../src/wgsl/post.js';
import {OCEAN,SKY_BG} from '../src/wgsl/ocean.js';
import {CLOUD_SHADOW,CLOUD_SCREEN,ENV_CUBE} from '../src/wgsl/sky.js';
import {cloudOrganizationShader} from '../src/wgsl/cloud-organization.js';
import {cloudWorkShader} from '../src/wgsl/cloud-work.js';
import {lightStorageShader} from '../src/wgsl/light-storage.js';
import {spillingSheet} from '../src/wgsl/crest-sheet.js';
import {crestSurfaceShader} from '../src/wgsl/crest-surface.js';
import {breakingPhaseShader} from '../src/wgsl/breaking-phase.js';
import {breakingEventsShader} from '../src/wgsl/breaking-events.js';
import {FOAM_UPDATE} from '../src/wgsl/sim.js';
import {createEnvironment} from '../src/environment.js';
import {preset} from '../src/settings.js';

test('symmetry preserves all original Float32 phase pairs, including Nyquist axes',()=>{
  const n=256,out=new Float32Array(2*n*n*6),fill=phaseInitializer(n,PATCHES);
  for(const time of [24,86400.25]){
    fill(out,time);
    for(let c=0,i=0;c<6;c++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=Math.hypot(x>=128?x-n:x,y>=128?y-n:y)*2*Math.PI/PATCHES[c];
      const a=omega(k)*time%(2*Math.PI);
      assert.equal(out[i++],Math.fround(Math.cos(a)));
      assert.equal(out[i++],Math.fround(Math.sin(a)));
    }
  }
});

test('new paths compose in all shared shader sources and fail on missing contracts',()=>{
  const q=new URLSearchParams('abClouds=profile&abRadiance=scaled');
  for(const code of [CLOUD_SHADOW,CLOUD_SCREEN,ENV_CUBE,SKY_BG,OCEAN]){
    const original=cloudOrganizationShader(cloudWorkShader(code,q),q);
    const result=lightStorageShader(weatherColumns(cloudEvolution(depthLighting(spanLighting(original)))),q);
    if(original.includes('fn thermalShape('))assert.match(result,/let life=mix/);
    if(original.includes('fn volumeWater(')){
      assert.match(result,/fn rainPath/);assert.match(result,/depthIntegral\(ext,depth/);
    }
  }
  assert.match(independentSwell(SIM_INIT),/realization\(-k,c,seed\+my\*N\+mx\)/);
  assert.match(spillingSheet(),/spillPoint\(n,across\)/);
  assert.throws(()=>independentSwell(SIM_INIT.replace('Sw += jonswap','Sw += newSwell')),/expected/);
});

test('lens profile preserves a constant source and focused flux leaves the direct glints alone',()=>{
  const code=lensScatter(COMPOSITE,8);
  const norm=Number(code.match(/let b = textureSampleLevel\(bloom,.*?\* ([\d.]+);/)[1]);
  const total=Array.from({length:8},(_,k)=>LENS_DECAY**k).reduce((a,b)=>a+b);
  assert.ok(Math.abs(total*norm-1)<1e-8);
  assert.match(focusLighting(WAVE_SHADOW),/visibility,lunar,upperFlux/);
  const glints=s=>s.slice(s.indexOf('let spec = sunE'),s.indexOf('let Fr=clamp'));
  assert.ok(glints(OCEAN).length>500);
  assert.equal(glints(focusLighting(OCEAN)),glints(OCEAN));
  assert.equal(focusLighting(SKY_BG),SKY_BG);
});

test('crest deposits use previous displaced support and leave event birth and transport intact',()=>{
  const q=new URLSearchParams('abBreaking=phase-resident&abCrestSurface=water&abCrestShape=sheet');
  const original=breakingPhaseShader(breakingEventsShader(FOAM_UPDATE,q),q);
  assert.equal(crestSurfaceShader(original,q),original);
  q.set('abTrail','deposit');
  const code=crestSurfaceShader(original,q);
  assert.match(code,/crestOrigin\(U.previousCrestGrid.xy\)-U.previousCrestGrid.zw/);
  assert.match(code,/if\(hasHistory && dt>0.0 && U.p1.w>0.0\)/);
  assert.ok(code.indexOf('let fresh=')<code.indexOf('var released=retired;'));
  for(const hz of [15,24,60,120]){
    let coverage=0;
    for(let i=0;i<hz;i++)coverage=1-(1-coverage)*Math.exp(-2.5/hz);
    assert.ok(Math.abs(coverage-(1-Math.exp(-2.5)))<1e-12);
  }
});

test('night gain stays monotone, finite and isolated to negative solar elevations',()=>{
  let last=1;
  for(let i=90;i>=-90;i--){
    const gain=duskGain(Math.sin(i*Math.PI/180));
    if(i>=0)assert.equal(gain,1);
    assert.ok(gain>=last&&gain<6.1);last=gain;
  }
});

test('intracloud lighting is deterministic and requires an enabled electrified front at realtime',()=>{
  const s=createEnvironment(preset('storm'));
  let peak=0;
  for(let n=0;n<840;n++){
    s.clocks.weather=n/20;s.front.enabled=true;s.front.electrified=true;
    const value=stormPulse(s,1);
    assert.equal(value,stormPulse(s,1));peak=Math.max(peak,value);
    assert.equal(stormPulse(s,60),0);
    s.front.enabled=false;assert.equal(stormPulse(s,1),0);
    s.front.enabled=true;s.front.electrified=false;assert.equal(stormPulse(s,1),0);
  }
  assert.ok(peak>.99&&peak<=1);
});
