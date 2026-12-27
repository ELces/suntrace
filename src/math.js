export const TAU = Math.PI * 2;
export const clamp = (v,lo=0,hi=1) => Math.max(lo,Math.min(v,hi));
export const mix = (a,b,t) => a+(b-a)*t;
export const damp = (a,b,k,dt) => mix(a,b,1-Math.exp(-k*dt));
export const smooth = t=>(t=clamp(t),t*t*(3-2*t));
export const out = t=>1-(1-clamp(t))**3;
export const ease = t=>.5-.5*Math.cos(clamp(t)*Math.PI);
export const dist = (a,b,aspect=1) => Math.hypot((a.x-b.x)*aspect,a.y-b.y);
export const pad=(s,n=2)=>(''+s).padStart(n,'0');
export const timefmt=s=>pad(Math.floor(s/60))+':'+pad(Math.floor(s%60));
export const numfmt=n=>Math.floor(n).toLocaleString('en-US');
export function rng(seed){
  let x=seed|0;
  const rand=()=>{x=(Math.imul(1664525,x)+1013904223)|0;return (x>>>0)/4294967296};
  rand.state=()=>x;
  return rand
}
export function shuffle(a,random){
 a=a.slice();for(let i=a.length-1;i>0;i--){const j=(random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a
}
