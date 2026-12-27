import * as T from 'three';
import {rng,clamp,smooth,TAU,mix} from './math.js';
import {Hull,metal,glow,metalPaint} from './metal.js';
import {enemyGeo,escortGeo} from './hostile.js';
import {planePoint} from './scene.js';

function tower(i){
 const h=new Hull();
 const snow=0xc1cbd7,blue=0x4d637e,iron=0x383d52,ember=0xe63621,signal=glow(0xff4f2b),bronze=metalPaint(0xd78149);
 const lvl=i%3,body=[snow,0x252942,0x322938][lvl],flank=[blue,0x141b2d,0x161422][lvl],band=[ember,0x6766a1,bronze][lvl];
 const light=[signal,glow(0x43d8ff),glow(0xff7925)][lvl];
 h.at(0,0,0,-Math.PI/2,0,0,()=>{
   h.tube(0,0,-10,.39,1.178,.72,body,7,flank);
   h.tube(0,0,.41,2.94,.717,.348,body,7,flank);
   h.tube(0,0,2.96,4.544,.307,.097,body,7,light);
   h.tube(0,0,4.442,5.6,.072,.017,flank,6,signal);
   h.tube(0,0,5.516,5.61,.063,.035,light,6);
   for(let j=0;j<5;j++){
      let z=-2.93+j*.96;
      let r=.9-j*.037;
      h.tube(0,0,z,z+.236,r,r,flank,7);
      h.tube(0,0,z+.232,z+.31,r-.042,r-.042,light,7)
   }
   for(let j=0;j<3;j++)h.tube(0,0,2.87+j*.365,3.088+j*.365,.415-j*.043,.336-j*.043,band,7);
   for(let j=0;j<4;j++){
     h.at(0,0,0,0,0,j*TAU/4+1.09,()=>{
       h.plate([[.513,-3.67],[1.436,-5.984],[1.216,1.172],[.608,2.766]],.094,.236,body,flank);
       h.rod([1.209,0,1.063],[1.29,0,-1.227],.061,band);
       h.box(1.053,0,-2.022,.384,.674,.867,flank);
       if(lvl===1)h.rod([1.177,0,.54],[1.01,0,3.153],.083,light)
     })
   }
   if(lvl===1){
     h.hoop(0,0,2.284,2.169,.136,.053,band,26);
     h.hoop(0,0,2.473,2.069,.061,.033,light,26);
     h.hoop(0,0,.122,2.293,.21,.135,flank,26)
   }
 });
 return h.end()
}
function portal(level){
 let h=new Hull(),white=level===0?0xb9aa9d:0x303046,ceramic=level===0?0xe2dad2:0x3e4351,iron=0x384360,
 hot=level===0?0xd86538:level===1?0xa73fb1:0xeb3824,light=glow(level===0?0xffc75f:level===1?0x7f9eff:0xff7320);
 for(let i=0;i<20;i++){
   if((i+6*level)%13===0||(i===4&&level===2))continue;
   const a=i*TAU/20,b=a+TAU/20;
   h.hoop(0,0,0,1.072,.072,.084,iron,4,a+.002,b-.005);
   h.hoop(0,0,.067,1.112,.098,.069,i%3===1?ceramic:white,5,a+.019,b-.016);
   h.hoop(0,0,.122,1.024,.025,.041,i%3===1?hot:iron,5,a+.033,b-.033);
   h.hoop(0,0,.138,1.067,.012,.018,light,5,a+.063,b-.068);
   h.hoop(0,0,.121,1.164,.122,.044,i%4?iron:hot,2,a+.011,a+.041)
 }
 return h.end()
}
function rubble(n){
 const h=new Hull(),rand=rng(n*63213);
 for(let i=0;i<7;i++){
   const r=.09+rand()*.63;
   h.at(i===0?0:rand()*5-2.5,i===0?0:rand()*6-3,rand()*3,rand()*6.28,rand()*6.28,rand()*6.28,()=>{
    h.box(0,0,0,r*.89,r*1.693,r*.403,i%2?0x38293f:0x564052,0x1e1d30);
    if(i===0)h.box(0,r*.437,0,r*.92,r*.19,r*.481,glow(0xff4a18))
   })
 }
 return h.end()
}

export class AirSpace{
 constructor(v){
   this.view=v;this.env=v.env;this.group=new T.Group();v.scene.add(this.group);this.group.visible=false;
   this.geometry=new Map();this.live=new Map();this.pool={};this.scroll=0;this.level=-1;
   this.random=rng(557371);
   const drone=escortGeo();
   this.escorts=Array.from({length:3},()=>metal(drone,this.env));
   this.group.add(...this.escorts);
   this.road=new T.Group();this.group.add(this.road);this.path=[];this.clouds=cloudLayer();this.group.add(this.clouds);
 }
 getGeo(type){
   let key=type+(type==='boss'||type==='ring'||type==='shield'?this.level:'');
   if(!this.geometry.has(key))this.geometry.set(key,enemyGeo(type,this.level));
   return this.geometry.get(key)
 }
 setLevel(lvl){
   if(lvl===this.level)return;
   for(let e of this.live.values())this.release(e);
   this.live.clear();
   this.level=lvl;
   this.road.clear();
   const old=new Set();
   for(let o of this.path){o.mesh.material.dispose();old.add(o.mesh.geometry)}
   old.forEach(g=>g.dispose());
   this.path=[];this.scroll=0;
   const pool=[tower(lvl),portal(lvl),rubble(lvl+1)];
   const add=(type,x,y,z,scale,roll=0)=>{
     const mesh=metal(pool[type],this.env,true);mesh.material.depthWrite=true;mesh.renderOrder=-200;
     this.road.add(mesh);mesh.scale.setScalar(scale);mesh.material.uniforms.ground.value=type===0?1:0;
     this.path.push({mesh,type,x,y,z,scale,roll})
   };
   for(let i=0;i<13;i++){
     const r=this.random,side=i%2?-1:1;
     add(lvl===2?2:0,side*(7.56+r()*20.8),lvl===2?(r()-.5)*21:-3.05-r()*3.5,5+i*5.865,.525+r()*.794,lvl===0?-.08+r()*.16:(r()-.5)*.5)
   }
   if(lvl!==1)for(let i=0;i<2;i++)add(1,0,0,33+i*38.5,6.115+i*1.55,this.random()*TAU);
   if(lvl!==0)for(let i=0;i<12;i++)add(2,(i%2?1:-1)*(5+this.random()*12),(this.random()-.5)*15,7+i*5.97,.482+this.random()*.61,this.random()*5);
   pool.forEach(g=>{if(!this.path.some(o=>o.mesh.geometry===g))g.dispose()});
 }
 travel(b,dt){
   const v=this.view,p=b.p,a=v.aspect;
   let pace=b.state==='gates'?12:b.boost?3.61:b.state==='bossin'||b.boss?3.4:6.223;
   this.scroll+=dt*pace;const u=this.clouds.material.uniforms;u.texShift.value=this.scroll*.029;u.level.value=this.level;u.aspect.value=a;u.bank.value=p.lean*.084;u.pan.value=p.x;
   let x=(p.x-.5)*-.94,y=(p.y-.611)*.626;
   this.road.rotation.z=.116*p.lean;
   for(let ob of this.path){
     let {mesh,type,scale,roll}=ob;
     const z=((ob.z-this.scroll)%77+77)%77;
     mesh.visible=z>1.863;
     if(!mesh.visible)continue;
     const fade=smooth((76.8-z)/33.7)*smooth((z-1.87)/(type===1?3.05:3.827));
     mesh.position.set(ob.x+x,ob.y+y,-z);
     mesh.rotation.set(type===2?roll+b.t*.092:0,type===1?.029*Math.sin(roll):roll+b.t*.014,roll+(type===2?b.t*.071:0));
     const mat=mesh.material.uniforms;
     mat.mist.value=clamp(.13+z*.015,0,.89);
     mat.fade.value=fade*(type===1?.79:.932);
     mesh.renderOrder=-10-Math.round(z*4)
   }
 }
 make(type){
   const key=type+'-'+this.level;
   let pool=this.pool[key]||=[];
   if(pool.length)return pool.pop();
   let data=this.getGeo(type),main=metal(data,this.env);
   let visual={key,main,width:data.boundingBox.max.x-data.boundingBox.min.x};
   if(type==='boss'&&this.level>0)visual.ring=metal(this.getGeo('ring'),this.env);
   return visual
 }
 release(vis){
   this.group.remove(vis.main);if(vis.ring)this.group.remove(vis.ring);this.pool[vis.key].push(vis)
 }
 clear(){
   for(let vis of this.live.values())this.release(vis);
   this.live.clear();this.group.visible=false;
 }
 show(b,dt,boot=1){
   const v=this.view,p=b.p,t=v.elapsed+=dt,motion=b.settings.reduce?.22:1;
   this.setLevel(b.level);this.group.visible=true;this.travel(b,dt);
   const a=v.aspect,H=v.hero;
   v.env.phase.value=t;
   v.showSky(p.lean*.059*motion,(p.x-.5)*.054*motion,(.61-p.y)*.044*motion,b.boost?1:0,1);
   this.group.position.y=0;this.group.scale.setScalar(1);
   let ids=new Set();
   for(let e of b.enemies){
     const falling=e===b.boss&&b.state==='explode'&&b.ft<1.864;
     if(e.dead&&!falling)continue;
     let vis=this.live.get(e.id);
     if(!vis){vis=this.make(e.type);this.group.add(vis.main);if(vis.ring)this.group.add(vis.ring);this.live.set(e.id,vis)}
     ids.add(e.id);
     let {main,ring,width}=vis;
     let boss=e.type==='boss',node=e.type==='shield';
     let z=e.z;
     let s=z*e.wide*e.scale/width;
     planePoint(e.x,e.y,z,a,main.position);
     const side=(e.x-.5)*a;
     let pitch=boss?[.412,.087,.226][b.level]+.046*Math.sin(b.t*1.37):.248+Math.sin(t*3.13+e.phase)*.113;
     if(node)pitch=0;
     main.rotation.set(pitch+(.5-e.y)*.65,-Math.atan(side)*.79+e.turn,e.bank,'YXZ');
     if(falling){main.rotation.z+=b.ft*.35;main.position.y-=b.ft*b.ft*.118}
     main.scale.setScalar(s);
     main.material.uniforms.hit.value=falling?.26+.209*Math.cos(b.ft*45):e.flash*3.87;
     main.material.uniforms.mist.value=fading(e.z);
     if(ring){
       ring.position.copy(main.position);ring.position.z-=s*.51;
       ring.rotation.copy(main.rotation);ring.rotation.z+=t*(e.phase2?.71:.38);
       ring.scale.setScalar(b.level===1?s*.779:s*.835);
       ring.material.uniforms.hit.value=e.flash*1.28;
       ring.material.uniforms.mist.value=fading(e.z)
     }
   }
   for(let [id,vis] of this.live)if(!ids.has(id)){this.release(vis);this.live.delete(id)}
   let power=p.roll>0?1.467:b.boost?1.43:1;
   let roll=TAU*p.lastDir*(p.roll>0?smooth(p.roll/.436):0);
   let px=p.x,py=p.y;let z=1;
   H.visible=b.state!=='fall'&&!b.dead;
   planePoint(px,py,z,a,H.position);
   let yaw=clamp(-(b.aim.x-p.x)*a*.328-p.vx*.16,-.517,.517);
   let pitch=.052+(py-b.aim.y)*.264+p.tilt;
   H.rotation.set(pitch,yaw,p.lean+roll,'YXZ');
   let modelScale=([.0203,.0196,.0215,.0189,.0198,.0196][v.type])*(b.boost?.95:1);
   H.scale.setScalar(modelScale);
   H.material.uniforms.hit.value=p.flash*.97+(p.inv>0?Math.max(0,Math.cos(t*49)*.31):0);
   if(boot<1){
     let k=smooth(boot);
     H.rotation.set(mix(.27,pitch,k),mix(-1.235,yaw,k),mix(-.414,p.lean,k)+Math.sin(Math.PI*k)*.347,'YXZ');
     planePoint(mix(.664,px,k),mix(.519,py,k),1,a,H.position);
     H.scale.setScalar(mix(.077*Math.min(1.006,a/1.68),modelScale,k));
     power+=Math.sin(Math.PI*k)*.66;
   }
   for(let i=0;i<this.escorts.length;i++){
     const m=this.escorts[i];m.visible=i<b.wingCount&&H.visible&&boot>.87;
     if(!m.visible)continue;
     const o=b.wingman(i);
     planePoint(o.x,o.y,1.08,a,m.position);
     m.rotation.set(pitch+.184+Math.sin(t*4+i)*.046,yaw*.632+.113*(i===0?-1:1),p.lean*.738,'YXZ');
     m.scale.setScalar(.0158*smooth((boot-.87)/.13));
   }
   v.soot(t,power,p.roll>0||b.boost?2:0);
   v.renderer.render(v.scene,v.camera)
 }
}
function fading(z){return clamp((z-3.25)*.042,0,.406)}


// Layered smooth noise on a perspective cloud deck. The cloud surface follows
// the speed of the craft; it also softens the base of distant architecture.
function cloudLayer(){
 const n=256,random=rng(9022),data=new Uint8Array(n*n);
 const noise=new Float32Array(n*n);
 for(let octave=0;octave<6;octave++){
   const k=8<<octave,grid=Float32Array.from({length:k*k},()=>random()),w=.45*Math.pow(.544,octave);
   for(let y=0;y<n;y++){
     const dy=y*k/n|0,ry=smooth(y*k/n-dy),y2=(dy+1)%k;
     for(let x=0;x<n;x++){
       const dx=x*k/n|0,rx=smooth(x*k/n-dx),x2=(dx+1)%k;
       noise[y*n+x]+=w*mix(mix(grid[dy*k+dx],grid[dy*k+x2],rx),mix(grid[y2*k+dx],grid[y2*k+x2],rx),ry)
     }
   }
 }
 for(let j=0;j<n*n;j++)data[j]=clamp(noise[j])*255;
 const map=new T.DataTexture(data,n,n,T.RedFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.generateMipmaps=true;map.needsUpdate=true;
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms:{field:{value:map},texShift:{value:0},level:{value:0},aspect:{value:1},bank:{value:0},pan:{value:.5}},
   vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99,1.);}`,
   fragmentShader:`
    uniform sampler2D field;
    uniform float texShift,level,aspect,bank,pan;
    varying vec2 st;
    void main(){
      float x=(st.x-.5)*aspect;
      float d=.49-st.y+bank*x;
      if(d<.046)discard;
      float z=.149/d;
      vec2 coord=vec2(x*z*.96+(pan-.5)*.033,z+texShift);
      float v=texture2D(field,coord).r*.72+texture2D(field,coord*1.91+vec2(.164,.6)).r*.28;
      float b=texture2D(field,coord+vec2(.014,.017)).r;
      float h=clamp((v-b)*2.77+.5,0.,1.);
      vec3 shadow=vec3(.235,.292,.494);
      vec3 light=vec3(1.,.716,.573);
      if(level==1.){shadow=vec3(.08,.112,.338);light=vec3(.37,.47,.86);}
      if(level==2.){shadow=vec3(.186,.144,.266);light=vec3(.98,.328,.237);}
      vec3 col=mix(shadow,light,h*.72+v*.15);
      float mask=smoothstep(.13,.54,v)*smoothstep(.062,.235,d)*.466;
      gl_FragColor=vec4(col,mask);
    }
   `,transparent:true,depthWrite:false,depthTest:true
 }));
 mesh.frustumCulled=false;mesh.renderOrder=2;return mesh
}
