import * as T from 'three';
import {Software} from './software.js';
import {metal,uniforms} from './metal.js';
import {fighter,fighterDims,schemes} from './fighter.js';
import {clamp,damp,rng,mix,TAU,smooth} from './math.js';
const vertex=`
  varying vec2 u;
  void main(){u=uv;gl_Position=vec4(position.xy,.999,1.);}
`;
const skyFrag=`
 uniform sampler2D sky;
 uniform vec2 scale, offset;
 uniform float bank,aspect,phase,boost,night,combat,flare;
 uniform vec2 star;
 varying vec2 u;
 void main(){
   vec2 p=u-.5;
   p.x*=aspect;
   p=mat2(cos(bank),-sin(bank),sin(bank),cos(bank))*p;
   p.x/=aspect;
   vec2 uv=.5+p*scale+offset;
   vec3 c=texture2D(sky,uv).rgb;
   vec2 delta=(uv-star)*vec2(1.777,1.);
   float dist=length(delta);
   float flicker=.92+.08*sin(phase*1.72);
   vec3 sun=mix(vec3(1.,.68,.33),vec3(.52,.58,1.),night);
   c+=sun*(.023/(dist+.042)+.08*exp(-abs(delta.y)*260.))*flicker*flare;
   vec2 q=(uv-.5)*vec2(1.777,1.);
   float d=length(q);
   vec2 neg=(star-.5)*vec2(1.777,1.);
   c+=vec3(.22,.7,.94)*(.07*(1.-smoothstep(.11,.13,length(q+neg*.65)))+.04*(1.-smoothstep(.046,.054,length(q+neg*.8))))*flare;
   c+=vec3(.40,.28,.22)*.06*(1.-smoothstep(.08,.32,length(q+neg*1.3)))*flare;
   c*=1.-.31*smoothstep(.47,1.13,d);
   c=mix(c,c*vec3(.83,.87,.94)+vec3(.004,.027,.047),combat*.97);
   c=mix(c,c*vec3(.59,.72,1.)+vec3(.0,.054,.12),boost);
   gl_FragColor=vec4(c,1.);
 }`;
const SKY=[
 {sun:[1,.77,.55],ambient:[.744,.83,.99],fog:[.96,.724,.533],dir:[.74,.81,-.47],star:[.765,.582],flare:.41},
 {sun:[.99,.572,.69],ambient:[.517,.67,.98],fog:[.456,.375,.772],dir:[-.91,.64,-.21],star:[.489,.523],flare:.18},
 {sun:[1,.53,.31],ambient:[.689,.682,.817],fog:[.989,.415,.25],dir:[.14,1.1,-.47],star:[.5,.765],flare:0},
];
const V=new T.Vector3();
export const planePoint=(x,y,z,aspect,target=new T.Vector3())=>target.set((x-.5)*aspect*z,(.5-y)*z,-z);
const shaderBasic=`
  varying vec2 shUV;
  void main(){
    shUV=uv;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;
const fireFrag=`
  varying vec2 shUV;
  uniform vec3 tint, whitecore;
  uniform float tick, power;
  void main(){
    float d=abs(shUV.x-.5)*2.;
    float y=shUV.y;
    float fade=1.-y;
    float heat=1.-smoothstep(.0,.85,y);
    float spark=sin(y*44.-tick*22.)*.075*heat;
    float w=.37+.22*heat+spark;
    float core=exp(-d*d/(w*w*.3));
    float light=exp(-d*d/(w*w*.95));
    vec3 c=tint*(.34+light*.49)+whitecore*(core*.86+heat*.59);
    gl_FragColor=vec4(c,min(1.,(light*1.4+core*.4+exp(-d*d*3.)*.31)*fade*fade*power));
  }`;
function plumeMesh(c){
 let g=new T.PlaneGeometry(1,1);
 let mat=new T.ShaderMaterial({vertexShader:shaderBasic,fragmentShader:fireFrag,uniforms:{tint:{value:new T.Color(c[5]).convertLinearToSRGB()},whitecore:{value:new T.Color(c[4]).convertLinearToSRGB()},tick:{value:0},power:{value:1}},side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 return new T.Mesh(g,mat)
}
const glowTex=()=>{
 const c=document.createElement('canvas');c.width=c.height=128;
 const cx=c.getContext('2d'),gr=cx.createRadialGradient(64,64,0,64,64,64);
 for(let [t,a] of [[0,1],[.085,.92],[.21,.439],[.42,.136],[.7,.043],[1,0]])gr.addColorStop(t,'rgba(255,255,255,'+a+')');
 cx.fillStyle=gr;cx.fillRect(0,0,128,128);return new T.CanvasTexture(c)
};
function addSprite(group,texture,color,size,x,y,z){
 const mat=new T.SpriteMaterial({map:texture,color,blending:T.AdditiveBlending,depthWrite:false,transparent:true});
 const sprite=new T.Sprite(mat);sprite.position.set(x,y,z);sprite.scale.set(size,size,1);group.add(sprite);
 return sprite;
}
export class View {
 constructor(canvas){
  const opts={antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false};
  let context;
  try{
    context=canvas.getContext('webgl2',opts);
    if(context)this.renderer=new T.WebGLRenderer({canvas,context,...opts});
  }catch{}
  if(!this.renderer){
    if(context){const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement}
    this.renderer=new Software(canvas,this)
  }
  this.renderer.setClearColor(0x071425);
  this.scene=new T.Scene();
  this.camera=new T.PerspectiveCamera(2*Math.atan(.5)*180/Math.PI,1,.03,180);
  this.env=uniforms();this.elapsed=0;this.models=new Map();this.nebula=glowTex();
  this.textures=[];this.waiting=[];
  this.ready=this.loadSky(0);
  this.sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   vertexShader:vertex,fragmentShader:skyFrag,depthTest:false,depthWrite:false,
   uniforms:{sky:{value:this.textures[0]},scale:{value:new T.Vector2()},offset:{value:new T.Vector2()},bank:{value:0},aspect:{value:1},phase:this.env.phase,boost:{value:0},combat:{value:0},night:{value:0},star:{value:new T.Vector2()},flare:{value:.4}}
  }));this.sky.renderOrder=-999;this.sky.frustumCulled=false;this.scene.add(this.sky);
  this.setLevel(0);
  this.setCraft(0,0);
 }
 loadSky(i,retry=0){
  if(this.waiting[i]&&!retry)return this.waiting[i];
  const url=RAW['sky'+i];
  const task=new Promise((ok,fail)=>{
    new T.TextureLoader().load(url,t=>{
      this.textures[i]=t;
      if(this.level===i&&this.sky)this.sky.material.uniforms.sky.value=t;
      ok(t)
    },undefined,()=>{
      if(retry<1){setTimeout(()=>this.loadSky(i,1).then(ok,fail),720);return}
      this.waiting[i]=null;
      if(i===0)fail(new Error('Missing first sky'));else ok(null)
    });
  });
  this.waiting[i]=task;
  return task
 }
 setLevel(index){
  this.level=index;
  if(!this.textures[index])this.loadSky(index);
  const l=SKY[index],s=this.sky.material.uniforms;
  this.env.skyLight.value.set(...l.ambient);this.env.sunlight.value.set(...l.sun);
  this.env.sunDir.value.set(...l.dir);this.env.fogColor.value.set(...l.fog);
  s.sky.value=this.textures[index]||this.textures[0]||null;s.star.value.set(...l.star);s.night.value=Number(index===1);s.flare.value=l.flare;
 }
 setCraft(type,paint,kit={}){
  const {gun=type,payload=[0,0,0,1,2,1][type]}=kit;
  if(this.type===type&&this.paint===paint&&this.gun===gun&&this.payload===payload)return;
  this.type=type;this.paint=paint;this.gun=gun;this.payload=payload;
  if(this.hero)this.scene.remove(this.hero);
  const key=[type,paint,gun,payload].join('-');
  if(!this.models.has(key)){
   // Avoid retaining all 90 possible meshes on memory-limited phones.
   if(this.models.size>=9){
     const oldest=this.models.keys().next().value;
     this.models.get(oldest).model.traverse(o=>{
       if(o.isMesh)o.geometry.dispose();
       o.material?.dispose()
     });
     this.models.delete(oldest)
   }
   const model=metal(fighter(type,paint,gun,payload),this.env);
   model.material.uniforms.livery.value=paint;
   model.material.uniforms.enamel.value.setHex(schemes[paint][0]).convertLinearToSRGB();
   const thrusters=[];
   for(let [x,y,z,r] of fighterDims[type].thrusters){
    const sprite=addSprite(model,this.nebula,schemes[paint][4],r*6.6,x,y,z+.055);
    const streak=addSprite(model,this.nebula,schemes[paint][5],r*12,x,y,z+.14);streak.scale.y=r*2.1;
    const jet=plumeMesh(schemes[paint]);model.add(jet);
    const jet2=plumeMesh(schemes[paint]);model.add(jet2);
    thrusters.push({jet,jet2,x,y,z,r,sprite,streak});
   }
   const [tx,ty,tz]=fighterDims[type].tips;
   for(let s of [-1,1])addSprite(model,this.nebula,s>0?0xff4321:0x4adfff,.635,s*tx,ty+.059,tz-.124);
   this.models.set(key,{model,thrusters})
  }
  const m=this.models.get(key);
  this.hero=m.model;this.thrusters=m.thrusters;this.scene.add(this.hero);
 }
 resize(w,h,ratio){
  this.width=w;this.height=h;this.aspect=w/h;
  this.renderer.setPixelRatio(ratio);this.renderer.setSize(w,h,false);
  this.camera.aspect=this.aspect;this.camera.updateProjectionMatrix();
 }
 showSky(bank=0,dx=0,dy=0,boost=0,combat=0){
  let s=this.sky.material.uniforms,a=this.aspect/(16/9);
  const pad=1-.039-.087*combat-.044*boost;
  s.aspect.value=this.aspect;s.bank.value=bank;
  s.scale.value.set(Math.min(1,a)*pad,Math.min(1,1/a)*pad);
  s.offset.value.set(dx,dy);
  s.boost.value=boost;s.combat.value=combat;
 }
 soot(time,power=1,style=0){
  for(let {jet,jet2,r,x,y,z,sprite,streak} of this.thrusters){
   let len=r*power*(style===1?5.3:style===2?24:18)*(1+.048*Math.sin(52*time+x)+.026*Math.cos(71*time));
   for(let j of [jet,jet2]){
    j.rotation.set(Math.PI*.5,j===jet?.0:Math.PI*.5,0,'XYZ');
    j.position.set(x,y,z+.012+len*.5);j.scale.set(r*3.95,len,1);
    j.material.uniforms.tick.value=time;
    j.material.uniforms.power.value=Math.min(2,power*(style===1?.66:.71));
   }
   streak.material.opacity=.44*power;sprite.material.opacity=.62*power+.18*Math.sin(time*48+x);
  }
 }
 menu(dt,v={}){
  let time=this.elapsed+=dt, u=v.mouseX||0,f=v.mouseY||0;
  let z=1.8, h=this.hero;
  let hangar=v.hangar||0,a=this.aspect;
  let sz=(v.scale||1)*Math.min(1,a/1.68)*(1-.114*hangar);
  let x=v.x??(.676+Math.cos(time*.291)*.005+u*.012);
  let y=v.y??(.519+Math.sin(time*.741)*.011+f*.014);
  let yaw=v.yaw??(-1.21+Math.sin(time*.23)*.065+u*.091);
  let pitch=v.pitch??(.227+Math.cos(time*.45)*.021-f*.062);
  let roll=v.roll??(-.33+Math.sin(time*.312)*.039-u*.03);
  planePoint(x,y,z,a,h.position);
  h.rotation.set(pitch,yaw,roll,'YXZ');h.scale.setScalar(.077*z*sz);
  h.material.uniforms.hit.value=0;
  this.soot(time,1-.52*hangar,hangar>.65?1:0);
  this.showSky(Math.sin(time*.163)*.004,(v.portrait?.177:0)+.006*u+Math.sin(time*.083)*.004,-.008*f+Math.cos(time*.091)*.004);
  this.env.phase.value=time;
  this.renderer.render(this.scene,this.camera);
 }
}
