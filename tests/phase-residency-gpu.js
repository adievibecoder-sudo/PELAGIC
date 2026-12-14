import {FOAM_UPDATE,FOAM_RES} from '../src/wgsl/sim.js';
import {FOAM_BYTES} from '../src/spatial-origin.js';
import {breakingEventsShader} from '../src/wgsl/breaking-events.js';
import {breakingPhaseShader} from '../src/wgsl/breaking-phase.js';
import {crestSurfaceShader,CREST_SURFACE_SIZE} from '../src/wgsl/crest-surface.js';
import {decodeHalf} from '../src/numerics.js';

// Production kernel, manufactured constant fields: isolate rejected phase
// estimates from texture advection and compare to an independent decay ODE.
export async function verifyPhaseResidency(device,deposit=false){
  const resources=[],checks=[];
  const q=new URLSearchParams('abBreaking=phase-resident');
  if(deposit){
    q.set('abCrestSurface','water');q.set('abCrestShape','sheet');q.set('abTrail','deposit');
  }
  const source=breakingPhaseShader(breakingEventsShader(FOAM_UPDATE,q),q);
  const module=device.createShaderModule({code:crestSurfaceShader(source,q)});
  const pipeline=await device.createComputePipelineAsync({layout:'auto',compute:{module,entryPoint:'main'}});
  const sampler=device.createSampler({addressModeU:'repeat',addressModeV:'repeat',minFilter:'linear',magFilter:'linear'});
  const tex=(layers,half)=>{
    const t=device.createTexture({size:[1,1,layers],format:'rgba16float',usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});
    resources.push(t);const a=new Uint16Array(layers*4);
    for(let i=0;i<layers;i++)a.set(half,i*4);
    device.queue.writeTexture({texture:t},a,{bytesPerRow:8,rowsPerImage:1},[1,1,layers]);
    return t.createView({dimension:'2d-array'});
  };
  const previous=tex(2,[0,deposit?0:0x3800,0,0]),empty=tex(6,[0,0,0,0]);
  const output=device.createTexture({size:[FOAM_RES,FOAM_RES,2],format:'rgba16float',usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC});
  const frame=device.createBuffer({size:FOAM_BYTES+(deposit?16:0),usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
  const extra=[];
  if(deposit){
    const grid=new Uint32Array(CREST_SURFACE_SIZE**2);
    for(let y=255;y<257;y++)grid.fill(65535,y*512+255,y*512+257);
    const field=device.createBuffer({size:grid.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});
    resources.push(field);device.queue.writeBuffer(field,0,grid);
    extra.push({binding:7,resource:{buffer:field}});
  }
  const read=device.createBuffer({size:256,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});
  resources.push(output,frame,read);
  const group=device.createBindGroup({layout:pipeline.getBindGroupLayout(0),entries:[
    {binding:0,resource:{buffer:frame}},{binding:1,resource:previous},
    {binding:2,resource:output.createView({dimension:'2d-array'})},
    {binding:3,resource:empty},{binding:4,resource:empty},{binding:5,resource:sampler},
    {binding:6,resource:empty},...extra]});
  const uniform=new Float32Array(frame.size/4);uniform[8]=.25;uniform[9]=2;
  uniform[11]=.22;uniform[12]=.65;uniform[13]=3;uniform[14]=5;uniform[15]=1;uniform[34]=1;
  for(let c=0;c<6;c++){uniform[16+c]=128;uniform[24+c]=1/128;}
  try{
    const cases=[0,1/120,1/60,1/24,1/15].map(dt=>({dt}));
    if(deposit)cases.push({dt:.1,offset:4},{dt:.1,strength:0},{dt:.1,offset:288,rebase:288});
    for(const {dt,offset=0,strength=1,rebase=0} of cases){
      uniform[15]=strength;
      if(deposit)uniform.set([offset,0,rebase,0],FOAM_BYTES/4);
      uniform[10]=dt;device.queue.writeBuffer(frame,0,uniform);
      const encoder=device.createCommandEncoder(),pass=encoder.beginComputePass();
      pass.setPipeline(pipeline);pass.setBindGroup(0,group);pass.dispatchWorkgroups(1);pass.end();
      encoder.copyTextureToBuffer({texture:output},{buffer:read,bytesPerRow:256,rowsPerImage:1},[1,1,1]);
      device.queue.submit([encoder.finish()]);await read.mapAsync(GPUMapMode.READ);
      const values=Array.from(new Uint16Array(read.getMappedRange()).slice(0,4),decodeHalf);read.unmap();
      const active=deposit?0:.5*Math.exp(-dt*(1/.4+12));
      const residual=deposit?(offset===rebase?strength*(1-Math.exp(-2.5*dt)):0):.5-active;
      const error=Math.max(Math.abs(values[1]-active),Math.abs(values[0]+values[3]-residual));
      checks.push({dt,offset,strength,rebase,values,expected:{active,residual},error,status:error<.0003?'PASS':'FAIL'});
    }
    return {status:checks.every(c=>c.status==='PASS')?'PASS':'FAIL',checks,
      scope:deposit?'Residual release, pause, disabled foam, offset and origin compensation in the production kernel.':
        'Rejected phase estimate and paused identity; half-float error bound. No crossing, event identity or visual acceptance.'};
  }finally{resources.forEach(r=>r.destroy());}
}
