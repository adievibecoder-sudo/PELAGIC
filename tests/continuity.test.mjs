import test from 'node:test';
import assert from 'node:assert/strict';
import {preset} from '../src/settings.js';
import * as E from '../src/environment.js';
import {regionalSeaUniforms} from '../src/regional-sea.js';
import {withRenderDefaults} from '../src/render-options.js';
import {sequenceReport} from '../src/sequence-report.js';

test('sequence manifest and time histories are retained once without mutating the live report',()=>{
  const data=[1,2,3],report={sourceStart:{sha256:'a',head:'b',files:['one']},browserTasks:data,
    frameRecords:data,measurements:data,lightCache:{history:data}};
  const [start,mid,end]=[0,1,2].map(i=>sequenceReport(report,'near.png',i,3));
  assert.deepEqual(start.sourceStart.files,['one']);
  assert.deepEqual(mid.sourceStart,{sha256:'a',head:'b'});
  assert.deepEqual(mid.frameRecords,[3]);assert.equal(mid.sequence.first,'near_0.json');
  assert.deepEqual(end.measurements,[1,2,3]);assert.deepEqual(end.lightCache.history,data);
});

const close=(a,b,eps=1e-8)=>assert.ok(Math.abs(a-b)<eps,`${a} vs ${b}`);
test('speed and course edits anchor both GPU fields at the current fractional weather time',()=>{
  const p={...preset('midday'),frontEnabled:true};
  const s=E.createEnvironment(p,1500);
  E.commandEnvironment(s,{frontSpeed:20});
  close(E.sampleEnvironment(s,0,0).rain,.8);
  E.advanceEnvironment(s,.25,p);
  E.commandEnvironment(s,{frontHeading:90});
  const restored=E.restoreEnvironment(E.environmentSnapshot(s),p);
  E.advanceEnvironment(restored,1,p);
  const f=new Float32Array(256);
  E.environmentUniforms(restored,{x:0,z:0},f);
  regionalSeaUniforms(restored,[0,0],true,f);
  close(f[148]*1000,-5,1e-5);close(f[149]*1000,20,1e-5);
  close(f[228],-5);close(f[229],20);
});
test('wave time, drift and bounded transport steps across schedules',()=>{
  for(const hz of [15,24,30,60,120])for(const timeScale of [0,1,10,20]){
    const p={...preset('midday'),timeScale},s=E.createEnvironment(p);
    for(let i=0;i<hz;i++)E.advanceEnvironment(s,1/hz,p);
    close(s.clocks.wave,timeScale);
    const n=E.waveSteps(1/hz,p);
    assert.ok(n>=1 && timeScale/hz/n<=.10000001);
    const old=s.foamDistance.slice();
    E.advanceEnvironment(s,0,{...p,currentSpeed:1});
    assert.deepEqual(s.foamDistance,old);
    assert.deepEqual(E.restoreEnvironment(E.environmentSnapshot(s),p),s);
  }
});
test('unrelated trials and diagnostic flags preserve lighting, clouds and breaking',()=>{
  for(const arg of ['abRain=velocity','abWaves=groups','abCrestChecks=1','maViewChecks=1','abSheetChecks=1']){
    const q=withRenderDefaults(arg);
    for(const [k,v] of withRenderDefaults(''))assert.equal(q.get(k),v);
  }
  assert.equal(withRenderDefaults('abClouds=regional').get('abClouds'),'regional');
  assert.equal(withRenderDefaults('abDefaults=legacy&abRain=velocity').has('abClouds'),false);
});
test('anchored fronts reload after extended travel while impossible jumps are rejected',()=>{
  const p={...preset('midday'),frontEnabled:true,frontSpeed:60};
  const s=E.createEnvironment(p,36000);
  E.commandEnvironment(s,{frontSpeed:5});
  assert.ok(Math.abs(s.front.x)>1e6);
  assert.deepEqual(E.restoreEnvironment(E.environmentSnapshot(s),p),s);
  s.front.x=1e8;
  assert.throws(()=>E.restoreEnvironment(s,p),/Out-of-range/);
});
test('older saved scenes reconstruct the former pattern offset and moving front',()=>{
  const p=preset('midday'),s=E.createEnvironment(p,12);
  const old=E.environmentSnapshot(s);delete old.foamDistance;delete old.front.epoch;
  assert.deepEqual(E.restoreEnvironment(old,p),s);
});
