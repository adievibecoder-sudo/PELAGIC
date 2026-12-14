import {omega} from './numerics.js';

// Dispersion depends only on radius. Reference one of the eight symmetric
// lattice locations, preserving the original double precision angle reduction.
export function phaseInitializer(n,lengths){
  const half=n/2,indices=new Uint32Array(n*n);
  const radii=[],lookup=new Map();
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const a=Math.min(x,n-x),b=Math.min(y,n-y);
    const key=Math.max(a,b)*(half+1)+Math.min(a,b);
    if(!lookup.has(key)){lookup.set(key,radii.length);radii.push(Math.hypot(a,b));}
    indices[y*n+x]=2*lookup.get(key);
  }
  const frequencies=lengths.map(l=>Float64Array.from(radii,r=>omega(r*2*Math.PI/l)));
  const pairs=new Float32Array(2*radii.length);
  return (out,time)=>{
    let dst=0;
    for(const band of frequencies){
      for(let r=0;r<band.length;r++){
        const phase=(band[r]*time)%(2*Math.PI);
        pairs[2*r]=Math.cos(phase);pairs[2*r+1]=Math.sin(phase);
      }
      for(let j=0;j<indices.length;j++){
        const i=indices[j];out[dst++]=pairs[i];out[dst++]=pairs[i+1];
      }
    }
  };
}
