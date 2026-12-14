import {replaceShader} from './shader-patch.js';

// Optional, isolated intracloud illumination. The same event reaches the
// cubemap and visible cloud. Suppress flashes during time compression.
export function stormPulse(s,rate){
  if(!s.front.enabled||!s.front.electrified||rate!==1)return 0;
  const t=s.clocks.weather+s.remainder;
  const block=Math.floor(t/42);
  const hash=Math.imul(s.seed^Math.imul(block+1,0x9e3779b1),0x85ebca6b)>>>0;
  const age=t-42*block-(6+30*hash/4294967296);
  return age<0||age>1.2?0:Math.sin(Math.PI*age/1.2)**2;
}

// Life is attached to the advected cell. A tapered growth/decay envelope
// changes the plume above its lifting level without stretching the world grid.
export function cloudEvolution(code){
  if(!code.includes('fn thermalShape('))return code;
  if(!code.includes('let cell=floor(world.xz/size);'))throw Error('Cloud evolution requires profile or legacy organisation');
  code=replaceShader(code,'let size=mix(3.6,7.0,storm);','let size=4.6;');
  code=replaceShader(code,'let cell=floor(world.xz/size);',`
  let axis=vec2f(.8,.6);
  let localXZ=vec2f(dot(world.xz,axis),dot(world.xz,vec2f(-axis.y,axis.x)));
  let cell=floor(localXZ/size);`);
  code=replaceShader(code,'let random=vec3f(hash3(vec3f(id,13.7)),hash3(vec3f(id.yx,29.3)),hash3(vec3f(id,71.9)));',`
    let key=F.roughnessWind.w*.013;
    let random=vec3f(hash3(vec3f(id,13.7+key)),hash3(vec3f(id.yx,29.3+key)),hash3(vec3f(id,71.9+key)));`);
  code=replaceShader(code,'let centre=(id+0.2+random.xy*0.6)*size;',`
    let centreLocal=(id+.12+random.xy*.76)*size;
    let centre=axis*centreLocal.x+vec2f(-axis.y,axis.x)*centreLocal.y;
    let variety=hash3(vec3f(id.yx,91.3+key));
    let age=fract(F.cloudDrift.z/(870.0+960.0*variety)+hash3(vec3f(id,41.1+key)));
    let growth=smoothstep(.0,.42,age)*(1.0-smoothstep(.6,1.0,age));
    let life=mix(growth,1.0,.64*storm);
    if(life<.0001){continue;}`);
  code=replaceShader(code,'let depth=layerDepth*(0.20+0.64*random.y*random.y);',
    'let depth=layerDepth*mix(.28,.92,variety)*(.35+.65*life);');
  code=replaceShader(code,'let radius=size*(0.17+0.29*random.x)*pow(strength,0.333333);',`
    // Bound side-lobe and shear support inside the 3x3 cell neighbourhood.
    let maxRadius=(1.11*size-.22*depth)/1.81;
    let radius=max(.001,min(maxRadius,size*(.19+.31*random.x)*pow(strength,.333333)*sqrt(life)));`);
  code=replaceShader(code,'let q=vec3f((world.xz-centre-bend)/radius,(h-0.30)/0.52);',`
    let offset=world.xz-centre-bend;
    if(dot(offset,offset)>3.28*radius*radius){continue;}
    let orientation=6.2831853*variety;
    let v=vec2f(cos(orientation),sin(orientation));
    let q=vec3f(dot(offset,v)/radius,dot(offset,vec2f(-v.y,v.x))/radius,(h-.30)/.52);`);
  code=code.replace('    if(any(abs(q.xy)>vec2f(1.519))){continue;}','');
  return replaceShader(code,'let lobe=max(max(core,turret),side);',
    'let lobe=max(max(core,turret-(1.0-life)*.8),side-.25*variety)-.36*(1.0-life);');
}

// Both horizons use the precipitation column already sampled at particle
// birth. Quadrature spans the nearer of the surface, cloud base and map edge.
const RAIN_PATH=/* wgsl */`
fn rainPath(view:vec3f,limit:f32)->f32 {
  if(F.regional.z<=0.0 && F.frontControl.z<.5){return 0.0;}
  let base=F.cloudP.x*1000.0;
  let y=F.camPos.y;
  let start=select(0.0,max(0.0,(y-base)/max(-view.y,.00001)),y>base);
  let end=min(min(limit,19000.0),select(19000.0,(base-y)/max(view.y,.00001),view.y>0.0));
  if(end<=start){return 0.0;}
  var tau=0.0;
  for(var i=0u;i<8u;i++){
    let t=mix(start,end,(f32(i)+.5)/8.0);
    let uv=view.xz*(t/40000.0)+.5;
    let amount=textureSampleLevel(cloudShadow,sampC,uv,0.0).b;
    tau+=amount*(1.0-smoothstep(.8*base,base,max(y+view.y*t,0.0)));
  }
  return tau*(end-start)*(.00022/8.0);
}
fn rainLight(ray:vec3f)->vec3f {
  let ambient=textureSampleLevel(skyIrradiance,sampC,vec3f(0,1,0),0.0).rgb/PI;
  let horizon=normalize(vec3f(ray.x,.12,ray.z));
  let incident=skyAtmo(horizon);
  let open=textureSampleLevel(cloudShadow,sampC,ray.xz*.20+.5,0.0).r;
  return mix(ambient*.67,incident,.12+.34*open);
}
`;
export function weatherColumns(code){
  if(code.includes('fn cloudLayers(')){
    code=replaceShader(code,'let stepT=exp(-density*sigma*ds);',`
      let delta=(p.xz-F.front.xy)/max(F.front.z,.5);
      let discharge=F.sssCol.z*regionalWeight(p.xz)*exp(-7.0*dot(delta,delta));
      let stepT=exp(-density*sigma*ds);`);
    code=replaceShader(code,'(light*aerial+fog*(1.0-aerial))',
      '((light+vec3f(.64,.79,1.0)*discharge*.85)*aerial+fog*(1.0-aerial))');
  }
  if(!code.includes('fn volumeWater('))return code;
  code=replaceShader(code,'fn waterFraction(',RAIN_PATH+'fn waterFraction(');
  if(code.includes('fn reflectedEnvironment(')){
    return replaceShader(code,'  col = col * T + fogCol * (1.0 - T);',`
  col = col * T + fogCol * (1.0 - T);
  let transmission=exp(-rainPath(-V,dist));
  col=mix(rainLight(-V),col,transmission);`);
  }
  return replaceShader(code,'  L=mix(L,volumeWater(dir,200.0,surfaceAtLens),waterFraction(in.pos.xy));',`
  L=mix(rainLight(dir),L,exp(-rainPath(dir,19000.0)));
  L=mix(L,volumeWater(dir,200.0,surfaceAtLens),waterFraction(in.pos.xy));`);
}
