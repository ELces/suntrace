import {fighter,fighterDims} from './fighter.js';
import {craft} from './arsenal.js';
import {enemyGeo} from './hostile.js';

// Orthographic recognition cards derived from the same 3D geometry as the
// playable aircraft. No additional textures, network fetches or WebGL contexts.
const cards=new Map();
function card(id){
 const c=document.createElement('canvas'),boss=id>=craft.length,stage=id-craft.length;
 const size=boss?512:220;c.width=c.height=size;
 const ctx=c.getContext('2d'),g=boss?enemyGeo('boss',stage):fighter(id,craft[id].skin);
 if(boss){
   g.rotateY(-.206);g.rotateX(-Math.PI*.5+[.415,.137,.271][stage]);g.rotateY(-.131);
   g.computeBoundingBox()
 }
 const a=g.attributes,p=a.position.array,n=a.normal.array,col=a.paint.array;
 let faces=[];
 for(let i=0;i<p.length;i+=9)faces.push([p[i+1]+p[i+4]+p[i+7],i]);
 faces.sort((a,b)=>a[0]-b[0]);
 ctx.translate(size/2,size/2);
 const width=boss?g.boundingBox.max.x-g.boundingBox.min.x:fighterDims[id].w;
 const scale=size*.891/Math.max(width,g.boundingBox.max.z-g.boundingBox.min.z);
 ctx.scale(scale,scale);
 ctx.translate(0,-(g.boundingBox.min.z+g.boundingBox.max.z)*.5);
 ctx.lineWidth=boss?.026:.043;ctx.lineJoin='round';
 if(boss&&stage){
   for(let i of [0,1,2]){
     const a=width*(.363+i*.044);
     ctx.strokeStyle=i===1?(stage===1?'#eaacff':'#ffa674'):'#2e264b';
     ctx.lineWidth=i===1?.103:.208;
     ctx.beginPath();ctx.arc(0,0,a,0,Math.PI*2);ctx.stroke();
   }
   ctx.lineWidth=.03
 }
 for(const [,i] of faces){
   let k=i/3*4,m=col[k+3],sign=n[i+1]>0?1:-1;
   let light=m>2?1.5:.62+.45*Math.max(0,sign*(.76*n[i+1]-.32*n[i]-.42*n[i+2]));
   let rgb=[0,1,2].map(j=>Math.min(255,Math.round(255*col[k+j]*light+3*j)));
   ctx.fillStyle=ctx.strokeStyle=m===2?'#437697':'rgb('+rgb.join(',')+')';
   ctx.beginPath();ctx.moveTo(p[i],p[i+2]);ctx.lineTo(p[i+3],p[i+5]);ctx.lineTo(p[i+6],p[i+8]);
   ctx.closePath();ctx.fill();ctx.stroke()
 }
 g.dispose();return c
}
export const mini=id=>'<canvas width="220" height="220" class="mini" data-mini="'+id+'" aria-hidden="true"></canvas>';
export const bossMini=i=>'<canvas width="512" height="512" class="bossMini" data-mini="'+(i+craft.length)+'" aria-hidden="true"></canvas>';
export function minis(el){
 for(const c of el.querySelectorAll('canvas[data-mini]')){
   let id=Number(c.dataset.mini);
   if(!cards.has(id))cards.set(id,card(id));
   c.getContext('2d').drawImage(cards.get(id),0,0)
 }
}
