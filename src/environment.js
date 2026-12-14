import {sanitize,RANGES,lightingPreset} from './settings.js';

export const WEATHER_KEYS=['clouds','veil','haze','rain','cloudDepth','cloudType','windSpeed','windDir'];
export const SEA_KEYS=['windSpeed','windDir','fetchKm','swellHs','swellDir','swellLength'];
const D=Math.PI/180, clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
const angle=(a,b,t)=>(a+(((b-a+540)%360)-180)*t+360)%360;
const weights=t=>[t===0?1:0,t===1?1:0,t===2?1:0];
const copy=x=>JSON.parse(JSON.stringify(x));

// Bound each transport update, never the total wave time of an admitted frame.
export const waveSteps=(dt,p)=>p.paused?1:Math.max(1,Math.ceil(dt*p.timeScale/.1));
function moveFoam(distance,sea,p,seconds){
  const a=sea.windDir*D,b=p.currentDir*D;
  distance[0]+=seconds*Math.fround(.03*sea.windSpeed*Math.cos(a)+p.currentSpeed*Math.cos(b));
  distance[1]+=seconds*Math.fround(.03*sea.windSpeed*Math.sin(a)+p.currentSpeed*Math.sin(b));
  return distance;
}
export function frontPosition(f,time){
  const d=(time-(f.epoch??0))*f.speed,a=f.heading*D;
  return [f.x+Math.cos(a)*d,f.z+Math.sin(a)*d];
}

// A bounded moving regional event, not a meteorological solver. All distances m.
// Analytic evaluation avoids map interpolation/rebake jumps under origin shifts.
export function frontWeight(front,x,z,weatherSeconds){
  if(!front.enabled)return 0;
  const [cx,cz]=frontPosition(front,weatherSeconds);
  const a=front.heading*D,dx=x-cx,dz=z-cz;
  const along=(dx*Math.cos(a)+dz*Math.sin(a))/front.width;
  const across=(-dx*Math.sin(a)+dz*Math.cos(a))/front.length;
  return 1-smooth((Math.hypot(along,across)-.55)/.45);
}
export function sampleEnvironment(state,x,z){
  const w=state.weather, f=state.front, a=frontWeight(f,x,z,state.clocks.weather+state.remainder);
  const cloudWeights=w.weights.map((v,i)=>mix(v,i===2?1:0,a));
  const coverage=mix(w.clouds,.98,a),depth=mix(w.cloudDepth,3.5,a);
  const rain=mix(w.rain,.8,a)*smooth((coverage-.55)/.35);
  const windSpeed=mix(w.windSpeed,22,a), windDir=angle(w.windDir,f.heading,a*.3);
  // Bounded gust field: U10 is the mean; this modulation is not wave energy.
  const gust=1+.12*a*Math.sin((x*Math.cos(f.heading*D)+z*Math.sin(f.heading*D))*.0013-(state.clocks.weather+state.remainder)*.035+state.seed);
  return {clouds:coverage,cloudDepth:depth,weights:cloudWeights,veil:mix(w.veil,.8,a),
    haze:mix(w.haze,7,a),rain,windSpeed,windDir,gust,
    wind:[Math.cos(windDir*D)*windSpeed*gust,Math.sin(windDir*D)*windSpeed*gust],
    convection:a*cloudWeights[2],lightningEligible:f.electrified&&a>.65,
    frontId:a>0?f.id:0,frontWeight:a};
}

export function createEnvironment(settings,time=0){
  const p=sanitize(settings),weather=Object.fromEntries(WEATHER_KEYS.map(k=>[k,p[k]]));
  weather.weights=weights(p.cloudType);
  return {schema:1,seed:p.seed,revision:0,mode:p.environmentMode,
    clocks:{weather:time,astronomy:0,wave:time,exposure:0},remainder:0,
    utcEpoch:Date.parse(p.date+'T00:00:00Z')+p.hour*3600000,
    weather,target:copy(weather),sea:Object.fromEntries(SEA_KEYS.map(k=>[k,p[k]])),
    swellTarget:Object.fromEntries(SEA_KEYS.filter(k=>k.startsWith('swell')).map(k=>[k,p[k]])),
    fetchTarget:p.fetchKm,drift:[Math.cos(p.windDir*D)*p.windSpeed*.65*time,Math.sin(p.windDir*D)*p.windSpeed*.65*time],
    foamDistance:moveFoam([0,0],p,p,time),
    front:{enabled:p.frontEnabled,id:p.seed,x:p.frontX,z:p.frontZ,epoch:0,width:p.frontWidth*500,length:15000,
      speed:p.frontSpeed,heading:p.frontHeading,electrified:p.electrified}};
}

export function commandEnvironment(s,patch,{instant=false,weatherOnly=false}={}){
  const p=sanitize(patch,{...sanitize({}),...s.target,...s.sea});
  for(const k of WEATHER_KEYS)if(k in patch)s.target[k]=p[k];
  if('cloudType' in patch)s.target.weights=weights(p.cloudType);
  if(!weatherOnly){
    for(const k of Object.keys(s.swellTarget))if(k in patch)s.swellTarget[k]=p[k];
    if('fetchKm' in patch)s.fetchTarget=p.fetchKm;
  }
  const f=s.front,t=s.clocks.weather+s.remainder;
  if('frontX' in patch||'frontZ' in patch||'frontHeading' in patch||'frontSpeed' in patch||('frontEnabled' in patch&&p.frontEnabled&&!f.enabled)){
    // Explicit placement starts here. Velocity edits retain the previous centre.
    if(f.enabled)[f.x,f.z]=frontPosition(f,t);
    f.epoch=t;
  }
  const map={frontEnabled:'enabled',frontX:'x',frontZ:'z',frontSpeed:'speed',frontHeading:'heading',electrified:'electrified'};
  for(const [k,v]of Object.entries(map))if(k in patch)s.front[v]=p[k];
  if('frontWidth' in patch)s.front.width=p.frontWidth*500;
  if(instant){s.weather=copy(s.target);s.sea.windSpeed=s.target.windSpeed;s.sea.windDir=s.target.windDir;s.sea.fetchKm=s.fetchTarget;Object.assign(s.sea,s.swellTarget);}
  s.revision++;
}

export function previewLighting(s,settings,name){
  const next=lightingPreset(name,settings);
  if(next.astronomy){
    s.utcEpoch=Date.parse(next.date+'T00:00:00Z')+next.hour*3600000;
    s.clocks.astronomy=0;
  }
  Object.assign(settings,next);
  s.revision++;
}

export function advanceEnvironment(s,dt,settings,x=0,z=0){
  if(!Number.isFinite(dt)||dt<0)throw Error('Environment dt must be finite and nonnegative');
  if(settings.paused)return;
  s.clocks.astronomy+=dt*settings.astronomyRate;
  s.clocks.wave+=dt*settings.timeScale;
  s.clocks.exposure+=dt;
  s.remainder+=dt*settings.weatherRate;
  // One-second physical weather ticks keep relaxation/advection replay independent
  // of render scheduling. Remainder is serialized; no wall-clock Date.now input.
  const ticks=Math.floor(s.remainder+1e-9);s.remainder-=ticks;
  let remaining=dt;
  for(let i=0;i<ticks;i++){
    const segment=clamp(i===0?dt-(ticks-1+s.remainder)/settings.weatherRate:1/settings.weatherRate,0,remaining);
    moveFoam(s.foamDistance,s.sea,settings,segment*settings.timeScale);
    remaining-=segment;
    const a=-Math.expm1(-1/180),oldWind=s.weather.windSpeed;
    for(const k of WEATHER_KEYS){if(k==='cloudType')continue;
      s.weather[k]=k==='windDir'?angle(s.weather[k],s.target[k],a):mix(s.weather[k],s.target[k],a);
    }
    s.weather.weights=s.weather.weights.map((v,j)=>mix(v,s.target.weights[j],a));
    s.clocks.weather++;
    const b=-Math.expm1(-settings.seaRate/1800),c=-Math.expm1(-settings.seaRate/10800);
    // This spectrum covers the entire ocean. Moving the observer through a
    // regional front must not rewrite its wind-sea or swell history.
    s.sea.windSpeed=mix(s.sea.windSpeed,s.weather.windSpeed,b);s.sea.windDir=angle(s.sea.windDir,s.weather.windDir,b);
    s.sea.fetchKm=mix(s.sea.fetchKm,s.fetchTarget,b);
    for(const k of Object.keys(s.swellTarget))s.sea[k]=k.endsWith('Dir')?angle(s.sea[k],s.swellTarget[k],c):mix(s.sea[k],s.swellTarget[k],c);
    const speed=.65*(oldWind+s.weather.windSpeed)*.5;
    s.drift[0]+=Math.cos(s.weather.windDir*D)*speed;s.drift[1]+=Math.sin(s.weather.windDir*D)*speed;
  }
  moveFoam(s.foamDistance,s.sea,settings,remaining*settings.timeScale);
}

export function environmentSnapshot(s){return copy(s);}

// Air phase is reduced before f32 upload, at the coordinate system's anchor.
// Particles use the camera; material clipmaps use the wave origin.
export function airWindUniforms(s,x,z,out,offset){
  const a=s.front.heading*D,t=s.clocks.weather+s.remainder,w=s.weather;
  const phase=(x*Math.cos(a)+z*Math.sin(a))*.0013-t*.035+s.seed;
  out.set([w.windSpeed,(((s.front.heading-w.windDir+540)%360)-180)*D,
    ((phase%(2*Math.PI))+2*Math.PI)%(2*Math.PI),+s.front.enabled],offset);
}

// UI edits are commands. Keep their targets stable while rendered conditions evolve.
export function environmentControls(s,settings,x=0,z=0){
  const local=sampleEnvironment(s,x,z);
  return {values:{...settings,...s.target,...s.swellTarget,fetchKm:s.fetchTarget},
    current:{windSpeed:local.windSpeed,seaWindSpeed:s.sea.windSpeed,clouds:local.clouds,rain:local.rain},
    target:{windSpeed:s.target.windSpeed,clouds:s.target.clouds,rain:s.target.rain}};
}
export function restoreEnvironment(raw,settings){
  if(!raw||raw.schema!==1)throw Error('Unsupported environment snapshot');
  const s=createEnvironment(settings);
  // Accept only known shape, finite numbers and bounded front metadata.
  function assign(dst,src){for(const k of Object.keys(dst)){
    if(!(k in src))throw Error('Incomplete environment snapshot: '+k);
    if(dst[k]&&typeof dst[k]==='object')assign(dst[k],src[k]);
    else if(typeof dst[k]==='number'){if(!Number.isFinite(src[k]))throw Error('Nonfinite environment snapshot: '+k);dst[k]=src[k];}
    else if(typeof src[k]===typeof dst[k])dst[k]=src[k];else throw Error('Invalid environment snapshot: '+k);
  }}
  assign(s,{...raw,front:{epoch:0,...raw.front},foamDistance:raw.foamDistance??[0,0]});
  if(s.front.epoch<0||s.front.epoch>s.clocks.weather+s.remainder+1e-8||s.foamDistance.some(v=>Math.abs(v)>3e10))throw Error('Invalid transport history');
  if(!raw.foamDistance)s.foamDistance=moveFoam([0,0],s.sea,sanitize(settings),s.clocks.wave);
  // A long accelerated run may legitimately carry an anchored centre beyond
  // the initial placement limit. Bound its travel by the maximum front speed.
  const reach=1e6+RANGES.frontSpeed[1]*s.front.epoch;
  if(s.front.width<500||s.front.width>50000||s.front.length<500||s.front.length>100000||Math.abs(s.front.x)>reach||Math.abs(s.front.z)>reach||s.front.speed<0||s.front.speed>60||s.front.heading<0||s.front.heading>360||s.remainder<-.00001||s.remainder>=1.00001||Object.values(s.clocks).some(v=>v<0||v>1e10)||Math.abs(s.utcEpoch)>8.64e15||s.drift.some(v=>Math.abs(v)>1e9))throw Error('Out-of-range environment snapshot');
  for(const fields of [s.weather,s.target,s.sea,s.swellTarget])for(const [k,v]of Object.entries(fields)){
    if(RANGES[k]&&(v<RANGES[k][0]||v>RANGES[k][1]))throw Error('Out-of-range environment field: '+k);
  }
  if(!['natural','instant'].includes(s.mode)||s.fetchTarget<5||s.fetchTarget>800)throw Error('Invalid environment mode/fetch');
  for(const w of [s.weather,s.target])if(w.weights.some(v=>v<0||v>1)||Math.abs(w.weights.reduce((a,b)=>a+b,0)-1)>1e-5)throw Error('Invalid cloud weights');
  return s;
}

// Packed camera-relative front coordinates retain physical world anchoring in f32.
export function environmentUniforms(s,cam,out,offset=148){
  const f=s.front,a=f.heading*D,t=s.clocks.weather+s.remainder;
  const local=sampleEnvironment(s,cam.x,cam.z),w=s.weather;
  const [cx,cz]=frontPosition(f,t);
  out.set([(cx-cam.x)*.001,(cz-cam.z)*.001,f.width*.001,f.length*.001],offset);
  out.set([Math.cos(a),Math.sin(a),+f.enabled,+f.electrified],offset+4);
  out.set([w.clouds,w.cloudDepth,w.rain,w.haze],offset+8);
  out.set([...w.weights,w.veil],offset+12);
  // Existing noise periods remain; integrating velocity avoids wind*time jumps.
  const driftRemainder=s.remainder*w.windSpeed*.65;
  out.set([(s.drift[0]+Math.cos(w.windDir*D)*driftRemainder)*.001,(s.drift[1]+Math.sin(w.windDir*D)*driftRemainder)*.001,t,s.revision],offset+16);
  out.set([local.wind[0],local.wind[1],local.gust,local.frontId],offset+20);
  airWindUniforms(s,cam.x,cam.z,out,offset+104);
  // Wave/foam consumers follow shared sea history; air is sampled spatially.
  out.set([Math.cos(s.sea.windDir*D),Math.sin(s.sea.windDir*D),s.sea.windSpeed],56);
}
