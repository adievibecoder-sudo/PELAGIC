import {replaceShader} from './shader-patch.js';

// The additive mip chain recursively weights each wider octave. Normalize
// the geometric series in the composite to keep uniform radiance unchanged.
export const LENS_DECAY=.72;
export function lensScatter(code,levels){
  if(!code.includes('fn agxEotf('))return code;
  const norm=(1-LENS_DECAY)/(1-LENS_DECAY**levels);
  return replaceShader(code,'(1.0 / 8.0);',norm.toFixed(9)+';');
}

// Estimate solar irradiance entering a shallow horizontal layer using the
// same resolved height atlas that supplies solar visibility. No additional
// full-screen pass. Ignore multi-valued rays at caustic folds.
export function focusLighting(code){
  if(code.includes('vec4f(visibility,lunar,0,1)')){
    code=replaceShader(code,'@compute @workgroup_size(8,8) fn main(',/* wgsl */`
fn macroHeight(uv:vec2f,layer:u32)->f32 {
  return textureSampleLevel(heights,linearClamp,uv,layer,0.0).r;
}
fn fluxRay(uv:vec2f,layer:u32,spacing:f32)->vec3f {
  let du=vec2f(1.0/256.0,0);
  let dx=macroHeight(uv+du,layer)-macroHeight(uv-du,layer);
  let dz=macroHeight(uv+du.yx,layer)-macroHeight(uv-du.yx,layer);
  let n=normalize(vec3f(-dx,2.0*spacing,-dz));
  let mu=dot(n,F.sunDir.xyz);
  let ray=refract(-F.sunDir.xyz,n,1.0/1.333);
  let c=clamp(mu,0.0,1.0);
  let ct=sqrt(1.0-(1.0-c*c)/(1.333*1.333));
  let rs=(c-1.333*ct)/(c+1.333*ct);
  let rp=(1.333*c-ct)/(1.333*c+ct);
  return vec3f(ray.xz/max(-ray.y,.35),c*(1.0-.5*(rs*rs+rp*rp))/max(n.y,.35));
}
fn upperFlux(uv:vec2f,layer:u32,span:f32)->f32 {
  if(F.sunDir.y<=0.0){return 0.0;}
  let spacing=span/256.0;
  let depth=2.0;
  let entry=uv-fluxRay(uv,layer,spacing).xy*(depth/span);
  let du=vec2f(1.0/256.0,0);
  let a=fluxRay(entry,layer,spacing);
  let dx=(fluxRay(entry+du,layer,spacing).xy-fluxRay(entry-du,layer,spacing).xy)*(depth/(2.0*spacing));
  let dz=(fluxRay(entry+du.yx,layer,spacing).xy-fluxRay(entry-du.yx,layer,spacing).xy)*(depth/(2.0*spacing));
  let area=(1.0+dx.x)*(1.0+dz.y)-dx.y*dz.x;
  // Near singular rays cannot be reconstructed with one inverse sample.
  let valid=smoothstep(.12,.55,area);
  return min(2.0,a.z*mix(1.0,1.0/max(area,.45),valid));
}
@compute @workgroup_size(8,8) fn main(`);
    return replaceShader(code,'vec4f(visibility,lunar,0,1)',
      'vec4f(visibility,lunar,upperFlux((vec2f(id.xy)+.5)/256.0,id.z,span),1)');
  }
  if(!code.includes('fn reflectedEnvironment('))return code;
  return replaceShader(code,'  var body=subsurfaceReflectance*downwelling/(1.333*1.333);',/* wgsl */`
  let nearFlux=textureSampleLevel(waveShadow,sampC,nearUV,0u,0.0).b;
  let farFlux=textureSampleLevel(waveShadow,sampC,farUV,1u,0.0).b;
  let planarFlux=max(Ld.y,0.0)*(1.0-fresnelWater(Ld.y));
  // Only the optically shallow fraction sees fine-scale concentration.
  let shallow=1.0-exp(-4.0*(aWater+waterMolecularScatter(bb)+waterParticleScatter(bb)));
  let localFlux=mix(farFlux,nearFlux,nearWeight);
  let fluxChange=sunE*farWeight*shallow*(localFlux-planarFlux);
  var body=subsurfaceReflectance*max(downwelling+fluxChange,vec3f(0))/(1.333*1.333);`);
}

// Display exposure only. No change to the energy stored in the sky or sea.
export function duskGain(sinElevation){
  const t=Math.min(1,Math.max(0,-Math.asin(Math.min(1,Math.max(-1,sinElevation)))*180/Math.PI/9));
  return 2**(2.6*t*t*(3-2*t));
}

// A directional chord through the top of a resolved gravity ridge. This is
// an optical thickness proxy, not a refracted path or a nonlinear water mesh.
export function spanLighting(code){
  if(!code.includes('fn reflectedEnvironment('))return code;
  code=replaceShader(code,'fn reflectedEnvironment(',/* wgsl */`
fn sunwardSpan(p:vec2f,dir:vec2f)->vec2f {
  let uv=(p-waveMapCentre(F.camPos.xz,0u))/128.0+.5;
  let support=1.0-smoothstep(.32,.41,max(abs(uv.x-.5),abs(uv.y-.5)));
  if(support<=0.0){return vec2f(0);}
  let centre=textureSampleLevel(gravityHeight,sampC,uv,0u,0.0).rg;
  let back=textureSampleLevel(gravityHeight,sampC,uv-dir*(2.0/128.0),0u,0.0).r;
  let exposure=smoothstep(.05,.65,centre.x-back)*support*(1.0-smoothstep(.08,.45,centre.y));
  if(exposure<=0.0){return vec2f(0);}
  var lastDistance=0.0;
  var lastHeight=.10;
  var peak=.10;
  for(var i=0u;i<7u;i++){
    let distance=.5+f32(i*i)*.24;
    let sample=textureSampleLevel(gravityHeight,sampC,uv+dir*(distance/128.0),0u,0.0).rg;
    let h=sample.x-centre.x+.10;
    if(h<0.0){
      let span=mix(lastDistance,distance,lastHeight/(lastHeight-h));
      let slope=(lastHeight-h)/(distance-lastDistance);
      let weight=exposure*smoothstep(.08,.38,peak)*smoothstep(.02,.32,slope)*
        (1.0-smoothstep(6.0,9.0,span))*(1.0-smoothstep(.08,.45,sample.y));
      return vec2f(span,weight);
    }
    peak=max(peak,h);lastHeight=h;lastDistance=distance;
  }
  return vec2f(0);
}
fn reflectedEnvironment(`);
  return replaceShader(code,'  body += exp(-(aWater + bb*12.0)*crestPath) * sunE * k1 * 0.035;',/* wgsl */`
  let horizontal=max(length(Ld.xz),.001);
  let chord=sunwardSpan(displacedXZ,Ld.xz/horizontal);
  let extinction=aWater+waterMolecularScatter(bb)+waterParticleScatter(bb);
  let tr=exp(-extinction*chord.x);
  let shoulder=chord.y*pow(toSun,2.0)*horizontal;
  let incident=sunIlluminance()*cloudT*max(0.0,Ld.y+.24*horizontal);
  // Replace the empirical source only where the forward face was resolved.
  let legacy=exp(-(aWater+bb*12.0)*crestPath)*sunE*k1*.035;
  let scatter=waterMolecularScatter(bb)+waterParticleScatter(bb);
  let source=incident*tr*(1.0-exp(-scatter*chord.x))*(.75/PI);
  body+=mix(legacy,source,shoulder);`);
}

export function depthLighting(code){
  if(!code.includes('fn volumeWater('))return code;
  // Integrate source extinction at depth along the viewing ray. Factor out
  // the shallower endpoint to avoid exp(large) on upward views.
  code=replaceShader(code,'fn volumeWater(',/* wgsl */`
fn depthIntegral(ext:vec3f,z:f32,rayY:f32,d:f32,falloff:f32)->vec3f {
  let a=ext*(z*falloff);
  let b=ext*(d+max(z-rayY*d,0.0)*falloff);
  let delta=abs(b-a);
  let factor=select((1.0-exp(-delta))/max(delta,vec3f(.0001)),1.0-.5*delta,delta<vec3f(.0001));
  return exp(-min(a,b))*factor*ext*d;
}
fn volumeWater(`);
  const start=code.indexOf('  let sun=sunIlluminance()*directT.x'),end=code.indexOf('\n}',start);
  if(start<0||end<0)throw Error('Underwater light contract changed');
  code=code.slice(0,start)+/* wgsl */`
  let sun=sunIlluminance()*directT.x*max(F.sunDir.y,0.0)*depthIntegral(ext,depth,ray.y,distance,1.0/max(-lightDir.y,.2));
  let moonDirection=refract(-F.moonDir.xyz,vec3f(0,1,0),1.0/1.333);
  let moon=moonIlluminance()*directT.y*max(F.moonDir.y,0.0)*depthIntegral(ext,depth,ray.y,distance,1.0/max(-moonDirection.y,.2));
  let u=F.backscatter.rgb/(F.absorption.rgb+F.backscatter.rgb);
  let diffuse=ambient*u*.18*depthIntegral(ext,depth,ray.y,distance,.35);
  return diffuse+(sun*phase+moon*waterPhase(dot(ray,-moonDirection),molecular,particles))/max(ext,vec3f(1e-5));`+code.slice(end);
  if(code.includes('fn reflectedEnvironment('))code=replaceShader(code,'F.absorption.rgb+F.backscatter.rgb*12.0',
    'F.absorption.rgb+waterMolecularScatter(F.backscatter.rgb)+waterParticleScatter(F.backscatter.rgb)');
  return code;
}
