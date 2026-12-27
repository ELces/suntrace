import * as T from 'three';
import { TAU } from './math.js';

// Flat, painted aluminium, carbon, glass and emissive surfaces in a single batch.
export const jetVertex = `
  attribute vec4 paint;
  varying vec4 coat;
  varying vec3 N, P, model;
  void main(){
    vec4 p = modelViewMatrix * vec4(position,1.);
    model=position;
    P=p.xyz;
    N=normalize(normalMatrix * normal);
    coat=paint;
    gl_Position = projectionMatrix * p;
  }`;
export const jetFragment = `
  varying vec4 coat;
  varying vec3 N,P,model;
  uniform vec3 sunlight, skyLight, fogColor, sunDir;
  uniform float hit, mist, phase, fade,ground, livery;
  uniform vec3 enamel;
  float hash(vec2 p){
    vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  void main(){
    vec3 V=normalize(-P);
    vec3 n=normalize(N);
    if(dot(n,V)<0.)n=-n;
    float m=coat.a;
    vec3 L=normalize(sunDir);
    vec3 R=reflect(-V,n);
    float facing=max(0.,dot(n,V));
    float rim=pow(1.-facing,3.);
    float ndl=dot(n,L);
    float nl=max(ndl,0.);
    float sky=n.y*.5+.5;
    vec3 shade=mix(vec3(.31,.33,.42),skyLight,sky);
    vec3 surface=coat.rgb;
    vec3 base=surface*(shade+sunlight*nl*.55);
    float polished=step(.7,m);
    float light=max(dot(R,L),0.);
    float spec=pow(light,mix(24.,75.,polished));
    float skyReflection=smoothstep(-.09,.04,R.y);
    float glint=pow(1.-abs(clamp(R.y-.14,-1.,1.)),14.);
    base+=sunlight*(spec*(.24+polished*.4)+pow(light,280.)*.95);
    base+=sunlight*pow(max(0.,dot(n,normalize(L+vec3(.35,.15,.42)))),4.)*.08;
    base+=skyLight*skyReflection*(.02+.04*polished);
    base+=rim*(skyLight*.13+sunlight*max(0.,ndl+.08)*.72);
    base+=sunlight*glint*(.025+.16*polished);
    if(m>=1.5&&m<2.5) {
      // Thick iridescent canopy with a bright reflected horizon
      vec3 env=mix(vec3(.064,.093,.17),vec3(.12,.4,.63),skyReflection);
      env=mix(env,vec3(.05,.095,.19),smoothstep(.1,.85,R.y));
      env+=vec3(.96,.65,.38)*glint*.78;
      env+=vec3(.3,.67,.94)*pow(1.-abs(clamp(R.y+.32,-1.,1.)),6.)*.32;
      base=surface*.25+env+sunlight*(spec*1.15+rim*.32)+skyLight*rim*.43;
    }else if(m>=2.5){
      base=surface*(1.+.18*sin(phase*21.+model.x*6.))+.055;
    }
    // Cast shadows at panel junctions and a warm grazing reflection.
    float shadow = 1.-.215*exp(-pow(abs(model.x)*1.26,2.))*smoothstep(.06,.17,model.z)*(1.-smoothstep(.29,.52,model.y));
    float wing=clamp((model.z+.94)*.87,0.,1.)*clamp((2.25-model.z)*1.23,0.,1.);
    shadow-=.23*wing*(1.-smoothstep(1.41,2.12,abs(model.x)))*(1.-smoothstep(.15,.41,model.y));
    if(m<2.5){
      base*=shadow;
      base*=.955;
      base+=vec3(.18,.092,.022)*smoothstep(-.3,.94,dot(n,L))*smoothstep(.06,.8,-model.z*.24+.5);
      base=mix(base,vec3(.067,.101,.177),.051);
      base=base-.70*max(vec3(0.),base-vec3(.849,.864,.918));
      base+=sunlight*rim*.064;
    }
    // Six earned finishes use model-space markings. A paint mask keeps
    // cockpit glass, machinery, running lights and the undersides untouched.
    if(livery>8.5&&m<.5&&distance(enamel,surface)<.035){
      vec2 q=vec2(abs(model.x),model.z);
      float streak=q.x*.81-q.y*.52;
      float lines=fract(streak*1.41);
      float edge=smoothstep(.55,1.37,q.x);
      if(livery<9.5){
        vec2 band=floor(vec2(q.y,streak)*5.8);
        float check=mod(band.x+band.y,2.)*step(1.82,streak)*step(streak,2.72);
        base=mix(base,vec3(.97,.94,.826),edge*check*.78);
        base=mix(base,vec3(.11,.043,.03),edge*step(.84,lines)*.45);
      }else if(livery<10.5){
        vec2 tile=fract(q*vec2(3.4,1.71));
        float stripe=step(.81,tile.x)*step(.62,tile.y);
        float pulse=sin(phase*2.4+q.y*3.8)*.21+.46;
        base+=vec3(.57,1.,.19)*edge*pulse*(stripe+step(.963,lines));
      }else if(livery<11.5){
        vec2 xy=q*3.05;
        vec2 petal=fract(xy)-.5;
        float mark=step(.36,hash(floor(xy)))*step(length(petal),.208+.102*cos(5.*atan(petal.y,petal.x+.0001)));
        base=mix(base,vec3(.98,.205,.369),.67*edge*mark);
      }else if(livery<12.5){
        float zig=abs(fract(1.71*q.x)-.5);
        float stripe=step(.81,fract(q.y*.91-zig+q.x*.33));
        base=mix(base,vec3(1.,.86,.25),stripe*edge*.84);
      }else if(livery<13.5){
        float aurora=pow(.5+.5*cos(q.y*1.97+sin(q.x*2.12+phase*.49)),3.);
        vec2 cell=q*8.;
        float spark=step(.764,hash(floor(cell)))*(1.-smoothstep(.01,.133,length(fract(cell)-.5)));
        base+=vec3(.24,.045,.53)*aurora+vec3(.92,.81,.96)*spark;
      }else{
        float ring=length(q-vec2(.1,-.89));
        float band=step(.89,fract(ring*2.27));
        float fire=pow(.5+.5*sin(ring*4.7-phase*2.),4.);
        base=mix(base,vec3(1.,.44,.04),.65*edge*band)+vec3(.435,.24,.024)*fire;
      }
    }
    float grain=hash(floor((model.xz+model.y*vec2(.709,.61))*175.))-.5;
    base+=.029*grain;
    base=mix(base,fogColor,mist);
    base+=vec3(.96,.79,.56)*hit;
    float fall=ground*smoothstep(2.,8.,-P.y);
    base=mix(base,fogColor,fall*.45);
    gl_FragColor=vec4(base,fade*(1.-fall));
  }`;
export function uniforms(){
 return {sunlight:{value:new T.Vector3(1,.8,.57)},skyLight:{value:new T.Vector3(.78,.87,1)},fogColor:{value:new T.Vector3(.77,.74,.78)},sunDir:{value:new T.Vector3(.56,.8,-.43)},phase:{value:0}};
}
export function metal(geometry,env,transparent=false) {
 const mat=new T.ShaderMaterial({vertexShader:jetVertex,fragmentShader:jetFragment,
 uniforms:{...env,livery:{value:0},enamel:{value:new T.Color()},ground:{value:0},hit:{value:0},mist:{value:0},fade:{value:1}},side:T.DoubleSide,transparent,depthWrite:!transparent});
 const mesh=new T.Mesh(geometry,mat);
 mesh.frustumCulled=false;
 return mesh;
}
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
export const color=(hex,m=0)=>[(hex>>16&255)/255,(hex>>8&255)/255,(hex&255)/255,m];
export const glow=hex=>color(hex,3);
export const metalPaint=hex=>color(hex,1);
const tmp1=new T.Vector3(),tmp2=new T.Vector3();
export class Hull {
 constructor(){this.v=[];this.c=[];this.a=new T.Matrix4();this.sign=1;}
 // Local transforms, including reflected port and starboard details.
 both(fn){const old=this.a;for(let s of [1,-1]){this.a=old.clone().scale(new T.Vector3(s,1,1));fn(s)}this.a=old;}
 at(x,y,z,rx,ry,rz,fn){
  let old=this.a;
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
  this.a=old.clone().multiply(matrix);fn();this.a=old;
 }
 tri(a,b,c,p){
  if(typeof p==='number')p=color(p);
  const v=this.v,q=this.c,mat=this.a;
  for(let pt of [a,b,c]){tmp1.set(...pt).applyMatrix4(mat);v.push(tmp1.x,tmp1.y,tmp1.z);q.push(...p)}
 }
 quad(a,b,c,d,p){this.tri(a,b,c,p);this.tri(a,c,d,p)}
 fan(loop,p){for(let i=2;i<loop.length;i++)this.tri(loop[0],loop[i-1],loop[i],p);}
 bridge(a,b,p){for(let j=0;j<a.length;j++){
   const k=(j+1)%a.length;
   this.quad(a[j],a[k],b[k],b[j],typeof p=='function'?p(j):p)
 }}
 // Extruded, chamfered planform. Points are (x,z,optional elevation).
 plate(pts,top,h,paint,edge=paint,bevel=.05){
  const cx=pts.reduce((a,b)=>a+b[0],0)/pts.length,cz=pts.reduce((a,b)=>a+b[1],0)/pts.length;
  const rim=pts.map(([x,z,y=0])=>[x,top+y-h*0.32,z]);
  const upper=pts.map(([x,z,y=0])=>[x+(cx-x)*bevel,top+y,z+(cz-z)*bevel]);
  const lower=rim.map(([x,y,z])=>[x,y-h*.68,z]);
  this.fan(upper,paint);this.fan(lower,edge);
  this.bridge(upper,rim,paint);this.bridge(rim,lower,edge)
 }
 decal(pts,y,c){this.fan(pts.map(([x,z,h=0])=>[x,y+h,z]),c)}
 box(x,y,z,w,h,d,c,edge=c,bevel=.08){
   this.plate([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y+h/2,h,c,edge,bevel);
 }
 // Loft arbitrary cross sections [z, half-width, top, bottom, x center]
 loft(rows,c,bottom=c,side=c,seg=8){
  const rings=rows.map(([z,w,t,b,x=0])=>{
   const mid=(t+b)*.5,r=(t-b)*.5;
   return Array.from({length:seg},(_,i)=>{
     let a=(i+.5)*TAU/seg,s=1/Math.cos(Math.PI/seg);return [x+w*Math.sin(a)*s,mid+r*Math.cos(a)*s,z]
   })
  });
  this.fan(rings[0],c);this.fan(rings[rings.length-1],side);
  for(let i=1;i<rings.length;i++)this.bridge(rings[i-1],rings[i],j=>{
   let cos=Math.cos((j+1)*TAU/seg);return cos<-.25?bottom:cos>.25?c:side
  })
 }
 tube(x,y,z0,z1,r0,r1,c,seg=12,cap=c){
   const ring=(z,r)=>Array.from({length:seg},(_,i)=>[x+r*Math.sin(i*TAU/seg),y+r*Math.cos(i*TAU/seg),z]);
   const a=ring(z0,r0),b=ring(z1,r1);this.bridge(a,b,c);this.fan(a,c);this.fan(b,cap);
 }
 hoop(x,y,z,r,w,d,p,seg=32,start=0,end=TAU) {
   const point=(a,b,h)=>[x+Math.cos(a)*b,y+Math.sin(a)*b,z+h];
   function section(a){return [point(a,r-w,-d),point(a,r,-d),point(a,r,d),point(a,r-w,d)]}
   let loop=section(start);this.fan(loop,p);
   for(let i=1;i<=seg;i++){let next=section(start+(end-start)*i/seg);this.bridge(loop,next,p);loop=next}
   this.fan(loop,p);
 }
 rod(a,b,r,p,seg=6){
   const v=tmp1.set(...b).sub(tmp2.set(...a));
   const len=v.length(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),v.normalize());
   let old=this.a;this.a=old.clone().multiply(new T.Matrix4().makeRotationFromQuaternion(q).setPosition(...a));
   this.tube(0,0,0,len,r,r,p,seg);this.a=old;
 }
 end(){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.v,3));
  g.setAttribute('paint',new T.Float32BufferAttribute(this.c,4));
  g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  return g
 }
}
