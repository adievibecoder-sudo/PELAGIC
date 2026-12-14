import {replaceShader} from './shader-patch.js';

// Wind and remote swell can overlap in the same mode. Keep their Gaussian
// coefficients independent as forcing changes. Expected powers still add.
export function independentSwell(code){
  if(!code.includes('fn spectrum(k: vec2f)'))return code;
  code=replaceShader(code,'fn spectrum(k: vec2f) -> f32','fn spectrum(k: vec2f) -> vec2f');
  code=replaceShader(code,'  // swell: narrow, long-crested JONSWAP','  var remote=0.0;');
  code=replaceShader(code,'Sw += jonswap(w, ws','remote = jonswap(w, ws');
  code=replaceShader(code,'  Sw *= exp(-kl * kl * sc * sc);','  let power=vec2f(Sw,remote)*exp(-kl * kl * sc * sc);');
  code=replaceShader(code,'return Sw * dOmegaOf(kl)','return power * dOmegaOf(kl)');
  code=replaceShader(code,'fn amplitude(k: vec2f, c: u32) -> f32','fn realization(k: vec2f, c: u32, key:u32) -> vec2f');
  code=replaceShader(code,'S.kMax[c >> 2u][c & 3u]) { return 0.0; }','S.kMax[c >> 2u][c & 3u]) { return vec2f(0); }');
  code=replaceShader(code,'return sqrt(max(spectrum(k), 0.0)) * dk * 0.5;',`
  let a=sqrt(max(spectrum(k),vec2f(0))) * dk * .5;
  var h=gauss2(key)*a.x;
  if(a.y>0.0){h+=gauss2(key^0x5bd1e995u)*a.y;}
  return h;`);
  code=replaceShader(code,'gauss2(seed + (id.y * N + id.x)) * amplitude(k, c)','realization(k,c,seed+id.y*N+id.x)');
  return replaceShader(code,'gauss2(seed + (my * N + mx)) * amplitude(-k, c)','realization(-k,c,seed+my*N+mx)');
}
