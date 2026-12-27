// Browser fallback for machines without WebGL 2. Rasterize the same 3D mesh
// stream with perspective-correct reciprocal depth. No alternative art bundle.
import {Vector3} from 'three';
import {schemes} from './fighter.js';
import {clamp} from './math.js';
const point=new Vector3();
const pack=(r,g,b,a)=>Math.max(0,Math.min(255,r))|Math.max(0,Math.min(255,g))<<8|Math.max(0,Math.min(255,b))<<16|a<<24;
const hex=n=>'#'+n.toString(16).padStart(6,'0');
export class Software{
 constructor(canvas,view){
   this.software=true;this.view=view;this.canvas=canvas;
   this.c=canvas.getContext('2d',{alpha:false});
   this.layer=document.createElement('canvas');
   this.out=this.layer.getContext('2d');
   this.draw=o=>{if(o.isMesh&&o.geometry?.attributes.paint)this.drawMesh(o)};
 }
 setClearColor(){}
 setPixelRatio(k){this.ratio=k}
 setSize(w,h){
   const k=Math.min(this.ratio,Math.sqrt(970000/(w*h)));
   this.w=this.canvas.width=this.layer.width=Math.ceil(w*k);
   this.h=this.canvas.height=this.layer.height=Math.ceil(h*k);
   this.depth=new Float32Array(this.w*this.h);
   this.img=this.out.createImageData(this.w,this.h);
   this.rgba=new Uint32Array(this.img.data.buffer);
 }
 render(scene,camera){
   const {c,w,h,view}=this;
   scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
   const sky=view.sky.material.uniforms,image=sky.sky.value?.image;
   if(image?.naturalWidth){
     const sc=sky.scale.value,off=sky.offset.value;
     c.save();c.translate(.5*w,.5*h);c.rotate(-sky.bank.value);
     c.drawImage(image,(-.5-off.x)*w/sc.x,(-.5+off.y)*h/sc.y,w/sc.x,h/sc.y);
     c.restore();
     if(sky.combat.value){
       c.fillStyle=sky.boost.value?'#09386063':'#1020352e';c.fillRect(0,0,w,h)
     }
   }else{
     c.fillStyle='#071427';c.fillRect(0,0,w,h)
   }
   this.rgba.fill(0);this.depth.fill(0);
   scene.traverseVisible(this.draw);
   this.out.putImageData(this.img,0,0);
   c.drawImage(this.layer,0,0);
   if(view.hero.visible)this.engines()
 }
 engines(){
   const {c,w,h,view}=this;
   const a=schemes[view.paint],color=hex(a[4]),rim=hex(a[5]),m=view.hero.matrixWorld;
   if(m.elements[10]<0)return;
   c.save();c.globalCompositeOperation='lighter';
   for(const f of view.thrusters){
     point.set(f.x,f.y,f.z).applyMatrix4(m);
     const px=.5*w-h*point.x/point.z,py=.5*h+h*point.y/point.z;
     const r=Math.max(1,h*f.r*view.hero.scale.x/-point.z);
     point.set(f.x,f.y,f.z+f.jet.scale.y*.85).applyMatrix4(m);
     let dx=.5*w-h*point.x/point.z-px,dy=.5*h+h*point.y/point.z-py;
     const len=Math.max(2*r,Math.hypot(dx,dy));
     c.save();c.translate(px,py);c.rotate(Math.atan2(dy,dx));
     let grad=c.createLinearGradient(0,0,len,0);
     grad.addColorStop(0,'#fff');grad.addColorStop(.24,color+'f2');grad.addColorStop(.69,rim+'5b');grad.addColorStop(1,rim+'00');
     c.fillStyle=grad;c.beginPath();c.moveTo(0,-r*.92);c.lineTo(len,0);c.lineTo(0,r*.92);c.closePath();c.fill();
     let glow=c.createRadialGradient(0,0,0,0,0,r*3.53);
     glow.addColorStop(0,'white');glow.addColorStop(.29,color+'a6');glow.addColorStop(.53,rim+'44');glow.addColorStop(1,rim+'00');
     c.fillStyle=glow;c.fillRect(-r*4,-r*4,r*8,r*8);c.restore();
   }
   c.restore()
 }
 drawMesh(obj){
   const uniforms=obj.material.uniforms,fade=uniforms.fade.value;
   if(fade<.03)return;
   const {w,h}=this;
   const m=obj.matrixWorld.elements;
   const inv=1/Math.hypot(m[0],m[1],m[2]);
   const bc=obj.geometry.boundingSphere;
   point.copy(bc.center).applyMatrix4(obj.matrixWorld);
   const r=bc.radius/inv;
   if(-point.z+r<=.03||Math.abs(point.x)>r+(r-point.z)*.5*w/h||Math.abs(point.y)>r+(r-point.z)*.5)return;
   const attr=obj.geometry.attributes,ps=attr.position.array,ns=attr.normal.array,paint=attr.paint.array;
   const sun=uniforms.sunlight.value,light=uniforms.sunDir.value,sky=uniforms.skyLight.value,fog=uniforms.fogColor.value;
   const ls=1/Math.hypot(light.x,light.y,light.z),lx=light.x*ls,ly=light.y*ls,lz=light.z*ls;
   const guide=uniforms.ground.value,mist=uniforms.mist.value,hit=uniforms.hit.value;
   const color=this.rgba,depth=this.depth;
   for(let j=0,k=0;j<ps.length;j+=9,k+=12){
     let a=ps[j],b=ps[j+1],d=ps[j+2];
     let z0=-(m[2]*a+m[6]*b+m[10]*d+m[14]);
     if(z0<=.031)continue;
     z0=1/z0;
     let x0=.5*w-.5+(m[0]*a+m[4]*b+m[8]*d+m[12])*h*z0;
     let y0=.5*h-.5-(m[1]*a+m[5]*b+m[9]*d+m[13])*h*z0;
     a=ps[j+3];b=ps[j+4];d=ps[j+5];
     let z1=-(m[2]*a+m[6]*b+m[10]*d+m[14]);
     if(z1<=.031)continue;
     z1=1/z1;
     let x1=.5*w-.5+(m[0]*a+m[4]*b+m[8]*d+m[12])*h*z1;
     let y1=.5*h-.5-(m[1]*a+m[5]*b+m[9]*d+m[13])*h*z1;
     a=ps[j+6];b=ps[j+7];d=ps[j+8];
     let z2=-(m[2]*a+m[6]*b+m[10]*d+m[14]);
     if(z2<=.031)continue;
     z2=1/z2;
     let x2=.5*w-.5+(m[0]*a+m[4]*b+m[8]*d+m[12])*h*z2;
     let y2=.5*h-.5-(m[1]*a+m[5]*b+m[9]*d+m[13])*h*z2;
     if(Math.max(x0,x1,x2)<0||Math.min(x0,x1,x2)>=w||Math.max(y0,y1,y2)<0||Math.min(y0,y1,y2)>=h)continue;
     const det=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);
     if(Math.abs(det)<.25)continue;
     const dzx=((z1-z0)*(y2-y0)-(z2-z0)*(y1-y0))/det;
     const dzy=((x1-x0)*(z2-z0)-(x2-x0)*(z1-z0))/det;
     const metal=paint[k+3],ground=guide?clamp(((y0/h-.5)/z0-2)/6):0;
     let red=paint[k],green=paint[k+1],blue=paint[k+2];
     if(metal<2.5){
       a=ns[j];b=ns[j+1];d=ns[j+2];
       let nx=(m[0]*a+m[4]*b+m[8]*d)*inv,ny=(m[1]*a+m[5]*b+m[9]*d)*inv,nz=(m[2]*a+m[6]*b+m[10]*d)*inv;
       const vx=(.5*w-x0)/h,vy=y0/h-.5;
       let face=(vx*nx+vy*ny+nz)/Math.sqrt(1+vx*vx+vy*vy);
       if(face<0){nx=-nx;ny=-ny;nz=-nz;face=-face}
       const diffuse=Math.max(0,nx*lx+ny*ly+nz*lz);
       const ramp=ny*.5+.5,rim=(1-face)**3,ref=2*face*ny-vy;
       const spec=clamp(2*face*diffuse-(lx*vx+ly*vy+lz));
       const highlight=spec**24*(metal?.62:.34)+rim*(.12+diffuse*.49);
       const ambient=.328*(1-ramp),fill=(ref>.02?(metal?.068:.019):0)+rim*.106;
       red=red*(ambient+sky.x*ramp+diffuse*.58)+highlight+sky.x*fill+.044*diffuse;
       green=green*(ambient+sky.y*ramp+diffuse*sun.y*.57)+highlight*sun.y+sky.y*fill;
       blue=blue*(ambient+.061+sky.z*ramp+diffuse*sun.z*.5)+highlight*sun.z+sky.z*fill;
       if(metal>1.5){
         const glint=Math.max(0,1-Math.abs(ref-.14))**12;
         red=red*.29+.06+glint*.77+rim*.36;
         green=green*.36+(ref>.02?.26:.1)+glint*.51+rim*.47;
         blue=blue*.47+(ref>.02?.4:.17)+glint*.31+rim*.38
       }
     }else{red+=.06;green+=.06;blue+=.06}
     const fogT=Math.min(.96,mist+ground*.37);
     const px=pack(255*(red+(fog.x-red)*fogT+hit),255*(green+(fog.y-green)*fogT+hit*.79),255*(blue+(fog.z-blue)*fogT+hit*.56),Math.round(255*fade*(1-ground)));
     // Sort by scanline; reciprocal depth is affine in screen space.
     let swap;
     if(y1<y0){swap=x0;x0=x1;x1=swap;swap=y0;y0=y1;y1=swap;swap=z0;z0=z1;z1=swap}
     if(y2<y1){swap=x1;x1=x2;x2=swap;swap=y1;y1=y2;y2=swap;swap=z1;z1=z2;z2=swap}
     if(y1<y0){swap=x0;x0=x1;x1=swap;swap=y0;y0=y1;y1=swap;swap=z0;z0=z1;z1=swap}
     const first=Math.max(0,Math.ceil(y0)),last=Math.min(h-1,Math.floor(y2));
     const long=(x2-x0)/(y2-y0),upper=(x1-x0)/(y1-y0||1),lower=(x2-x1)/(y2-y1||1);
     for(let y=first;y<=last;y++){
       let u=x0+long*(y-y0),v=y<y1?x0+upper*(y-y0):x1+lower*(y-y1);
       const left=Math.max(0,Math.ceil(Math.min(u,v))),end=y*w+Math.min(w-1,Math.floor(Math.max(u,v)));
       let z=z0+(left-x0)*dzx+(y-y0)*dzy;
       for(let i=y*w+left;i<=end;i++,z+=dzx){
         if(z>=depth[i]){depth[i]=z;color[i]=px}
       }
     }
   }
 }
}
