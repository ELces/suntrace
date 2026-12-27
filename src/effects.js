import * as T from 'three';
import { clamp,damp,TAU,smooth,ease,rng,mix } from './math.js';
import { fighterDims,schemes,mounts } from './fighter.js';
import {drawHUD} from './hud.js';
const white='#ffffff',gold='#ffbc51',cyan='#68faff',red='#ff2854',blue='#1186ff',ink='#091426',rose='#ff4167';
const point=new T.Vector3();
const screenGlow=new Map();
function getBloom(color){
 if(screenGlow.has(color))return screenGlow.get(color);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const c=canvas.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);
 for(let [f,a] of [[0,'ff'],[.074,'ee'],[.196,'ad'],[.36,'5b'],[.634,'18'],[1,'00']])g.addColorStop(f,color+a);
 c.fillStyle=g;c.fillRect(0,0,128,128);screenGlow.set(color,canvas);return canvas
}
export function glow(c,x,y,r,color,alpha=1,stretch=1){
 c.globalAlpha=clamp(alpha);
 c.drawImage(getBloom(color),x-r*stretch,y-r,2*r*stretch,2*r);
 c.globalAlpha=1;
}
export function line(c,x,y,tx,ty,w,col){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke()
}
export function circ(c,x,y,r,color,width=0,start=0,end=TAU){
 c.beginPath();c.arc(x,y,Math.max(0,r),start,end);
 if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 else{c.fillStyle=color;c.fill()}
}
function label(c,s,x,y,size,col,out=false){
 c.font='bold '+size+'px "Microsoft YaHei","PingFang SC",sans-serif';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';
 if(out){c.lineWidth=3;c.strokeStyle='#10243e98';c.strokeText(s,x,y)}
 c.fillText(s,x,y)
}
function arc4(c,x,y,r,gap,ang,color,width=2.4){
 for(let j=0;j<4;j++){
   const turn=j*TAU/4+ang;
   circ(c,x,y,r,color,width,turn+gap,turn+TAU/4-gap)
 }
}
function ray(c,x,y,tx,ty,color,power=1){
 c.save();c.globalCompositeOperation='lighter';
 line(c,x,y,tx,ty,13*power,color+'36');line(c,x,y,tx,ty,6*power,color+'89');line(c,x,y,tx,ty,2.3*power,'#fff');
 c.restore()
}
function bracket(c,x,y,r,col,w=2.25,len=10){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();
 for(let sx of [-1,1])for(let sy of [-1,1]){
   c.moveTo(x+sx*(r-len),y+sy*r);c.lineTo(x+sx*r,y+sy*r);c.lineTo(x+sx*r,y+sy*(r-len))
 }
 c.stroke()
}
export class Effects{
 constructor(canvas,view){
   this.el=canvas;this.c=canvas.getContext('2d',{alpha:true});
   this.view=view;
   this.random=rng(64217);
   this.wind=Array.from({length:92},(_,i)=>[this.random()*TAU,.36+this.random()*1.47,this.random(),this.random(),i%8===1]);
   this.embers=Array.from({length:62},()=>[this.random(),this.random(),this.random()]);
   this.clear()
 }
 clear(){
   this.sparks=[];this.rings=[];this.pops=[];this.shots=[];this.tails=[];this.shake=0;this.white=0;this.red=0;this.cold=0;
   this.message=null;this.confirm=0;this.solar=0;this.clock=0;this.last=0;this.lastPower=false;
 }
 resize(w,h,dpr){
   this.el.width=Math.round(w*dpr);this.el.height=Math.round(h*dpr);
   this.w=900*w/h;this.h=900;this.rx=(this.el.width/this.w);this.ry=(this.el.height/900);
   this.c.setTransform(this.rx,0,0,this.ry,0,0);
 }
 map(x,y,z){
   let v=this.view;
   point.set(x,y,z).applyMatrix4(v.hero.matrixWorld).project(v.camera);
   return [(point.x+.9999999)*.5*this.w,(1-point.y)*.5*900]
 }
 add(ps,life,v){ps.push({...v,left:life,life})}
 burst(x,y,p,color,count,smoke=false){
   const r=this.random;
   for(let i=0;i<count;i++){
     let a=r()*TAU,d=(.21+r()*.928)*p,m=i%5===0&&smoke;
     this.add(this.sparks,(.211+r()*.573)*Math.min(1.24,p+.5),{x,y,vx:d*Math.cos(a)*(m?.2:.48),
       vy:d*Math.sin(a)*(m?.21:.396),color:m?ink:(i%4===0?white:color),size:(.783+r()*2.422)*Math.min(1.4,p),smoke:m,hot:smoke&&i%3===1})
   }
   if(this.sparks.length>780)this.sparks.splice(0,this.sparks.length-780)
 }
 wave(x,y,size,color,life=.45,fire=false){this.add(this.rings,life,{x,y,size,color,fire})}
 events(events,b){
   for(let e of events){
     const {x,y,scale:k=1}=e;
     switch(e.type){
      case 'shot':{
        const top=this.view;
        const [x0,y0,z0]=mounts[top.type],custom=top.gun!==top.type||top.type>2;
        let a=e.drone?[e.x*this.w,e.y*900]:custom?this.map(e.side*x0,y0+.101,z0-[1.89,2.51,1.97,1.53,1.9,2.19][e.gun]):this.map(e.side*[1.481,2.03,2.741][top.type],.061,-2.38);
        this.add(this.shots,e.hit?.122:.179,{...e,x:a[0]/this.w,y:a[1]/900});
        if(e.hit)this.confirm=.105;
        break
      }
      case 'link':this.add(this.shots,.137,{...e,link:true});break;
      case 'emp':
        this.wave(x,y,1.15,cyan,.597);this.wave(x,y,.798,'#4aa1ff',.47);
        this.cold=.317;this.burst(x,y,1.31,cyan,38);break;
      case 'supply':
        this.wave(x,y,.162,e.color,.46);this.burst(x,y,1.12,e.color,21);break;
      case 'spark':
        this.burst(x,y,e.power*.592,e.color,5);this.wave(x,y,.037*e.power,e.color,.145);break;
      case 'boom':
        this.burst(x,y,k,'#ff8627',Math.floor((17+k*28)*(b.settings.quality===0?.59:1)),true);
        this.wave(x,y,.171*k,'#ff8a2d',.48+.118*k,true);
        this.shake=Math.max(this.shake,1.4+k*4.68);
        if(k>1.31)this.white=Math.max(this.white,.185);break;
      case 'shock':this.wave(x,y,k*1.3,e.gold?gold:red,.271);this.shake=Math.max(this.shake,2.96);break;
      case 'hurt':
        this.shake=Math.max(this.shake,e.shield?9:14);
        this.wave(x,y,.154,e.shield?cyan:red,.45);this.burst(x,y,.72,e.shield?cyan:'#ff774d',23);
        if(e.shield)this.cold=.239;else this.red=.442;break;
      case 'gate':this.wave(x,y,.337,gold);this.burst(x,y,1.45,gold,42);break;
      case 'roll':this.wave(x,y,.171,cyan,.328);break;
      case 'perfect':this.wave(x,y,.413,cyan);this.burst(x,y,1.769,cyan,37);this.cold=.273;break;
      case 'charge':
        if(!e.enemy&&this.message?.text.startsWith('日冕超载就绪'))this.message=null;
        this.wave(x,y,.868,e.enemy?red:gold,.711);this.burst(x,y,1.7,e.enemy?rose:gold,67);this.white=.322;this.shake=13;break;
      case 'popup':this.add(this.pops,e.big?1.037:.706,e);break;
      case 'log':this.message={...e,left:e.duration};break;
     }
   }
 }
 update(dt,b){
   if(this.message)this.message.left-=dt;
   this.red=Math.max(0,this.red-dt);this.white=Math.max(0,this.white-dt);this.cold=Math.max(0,this.cold-dt);
   this.shake=damp(this.shake,0,12.4,dt);this.confirm-=dt;
   let scale=b?.settings.reduce?0:b?.settings.shake??0;
   const game=this.el.parentElement;
   if(this.shake>.3&&scale){
     let k=this.shake*scale;
     game.style.transform='translate('+((Math.random()-.5)*k*1.3)+'px,'+((Math.random()-.5)*k*1.3)+'px) scale('+(1+k*.00251)+')'
   }else if(game.style.transform)game.style.transform='';
   this.clock+=dt;
   for(let group of [this.pops,this.sparks,this.shots,this.rings,this.tails]){
     for(let i=group.length-1;i>=0;i--){
       const t=group[i];t.left-=dt;
       if(t.left<=0){group.splice(i,1);continue}
       if(group===this.sparks){
         t.vx*=Math.exp(-dt*2.7);t.vy=t.vy*Math.exp(-dt*2.7)+(t.smoke?-.061:.22)*dt;
         t.x+=t.vx*dt*900/this.w;t.y+=t.vy*dt;
       }
     }
   }
 }
 drawWind(c,b){
   let w=this.w,t=this.clock;
   let reduced=b.settings.reduce;
   let speed=b.boost?2.18:b.state==='gates'?2.51:b.p.roll>0?1.74:1;
   this.solar+=(t-(this.last||t))*speed;this.last=t;
   const cx=w*(.5+b.p.vx*.092),cy=393-b.p.vy*47;
   c.save();c.globalCompositeOperation='lighter';
   for(let [a,rate,d,f,ember] of this.wind){
     let u=(this.solar*rate*.548+d)%1;
     let k=.111+.963*u*u,dx=Math.cos(a)*w*.768,dy=Math.sin(a)*649;
     let x=cx+dx*k,y=cy+dy*k;
     if(x<0||y<0||x>w||y>900)continue;
     let len=(.011+.071*f)*speed*k;
     c.globalAlpha=clamp(u*.436*(reduced?.19:1)*speed);
     line(c,x,y,x+dx*len,y+dy*len,ember?2.1:.46+f*.763,ember?'#ffd056':white);
   }
   c.restore()
 }
 menu(dt,hangar=0){
   const c=this.c,w=this.w,s=this.view;
   this.clock+=dt;
   c.clearRect(0,0,w,900);
   let t=this.clock;
   const [tx,ty,tz]=fighterDims[s.type].tips;
   c.save();c.globalCompositeOperation='lighter';
   for(let k of [-1,1]){
     const start=this.map(k*tx,ty,tz),end=this.map(k*tx,ty,tz+4.018);
     let dx=end[0]-start[0],dy=end[1]-start[1],d=Math.hypot(dx,dy);
     if(!d||d>1e5)continue;
     const x=start[0],y=start[1],fx=x+dx/d*594,fy=y+dy/d*594;
     let g=c.createLinearGradient(x,y,fx,fy);
     g.addColorStop(0,'#faffffb7');g.addColorStop(.5,'#b2ddff42');g.addColorStop(1,'#b2d7ff00');
     c.globalAlpha=(1-hangar)*.51;
     line(c,x,y,fx,fy,1.29,g);
     c.globalAlpha=(1-hangar)*.118;line(c,x,y,fx,fy,5.1,g);
     if(Math.sin(t*2.376+k)>.72){glow(c,x,y,18,k>0?'#ff4135':cyan,.324);glow(c,x,y,4,white,.437,3.08)}
   }
   for(let [u,v,d] of this.embers){
      let f=(u-t*(.02+.065*d)+100)%1,x=f*w,y=((v+(.486-f)*.573)%1)*900;
      if(y<0)y+=900;
      if(y<177||x<w*.322)continue;
      c.globalAlpha=(.16+d*.38)*Math.min(1,(x-w*.322)/240);
      line(c,x,y,x+1.84+d*d*15,y-.7-d*d*4.9,.77+d,d>.7?'#ffda8f':'#d2eaff')
   }
   c.globalAlpha=1;
   let sunX=w*.5+900*.49,sunY=377;
   if(this.view.level===0){
     glow(c,sunX,sunY,151,'#ff9748',.189);
     glow(c,sunX,sunY,1.64,'#ffcc80',.142,91);
   }
   c.restore()
 }
}
function target(c,b,fx){
 const w=fx.w,t=b.t;
 const e=b.target&&!b.target.dead?b.target:null;
 let x=b.aim.x*w,y=b.aim.y*900;
 if(e){
   const u=e.x*w,v=e.y*900;
   const r=clamp(e.r*900*1.21,35,75)*(1+.055*Math.cos(t*8.166));
   c.save();c.shadowBlur=5;c.shadowColor='#041425bb';
   bracket(c,u,v,r,'#ffdb76',2,12);
   if(e.type!=='boss'&&e.type!=='shield'){
     c.fillStyle='#ffc151';c.beginPath();c.moveTo(u-5,v-r-6);c.lineTo(u+5,v-r-6);c.lineTo(u,v-r-1);c.fill()
   }
   c.restore()
 }
 let color=e?'#ffe599':white;
 c.save();
 c.translate(x,y);c.shadowBlur=4;c.shadowColor='#102238c7';
 let r=b.boost?29:19;
 arc4(c,0,0,r,.24,0,'#0414269e',4.6);arc4(c,0,0,r,.24,0,color,2.25);
 for(let j=0;j<4;j++){
   line(c,r+6,0,r-6,0,4,'#061222b0');line(c,r+7,0,r-6,0,1.9,color);
   if(fx.confirm>0)line(c,5,5,12,12,2.34,white);
   c.rotate(Math.PI/2)
 }
 circ(c,0,0,3.11,ink);circ(c,0,0,2.12,color);c.restore()
}
function hazards(c,b,w){
 const t=b.t;
 for(let h of b.hazards){
   let x=h.x*w,y=h.y*900,r=h.r*900,k=clamp(h.age/h.warm),q=h.fired;
   c.save();
   if(h.type==='beam'||h.type==='bomb'){
     let x0=h.ex*w,y0=h.ey*900;
     if(h.type==='beam'){
       if(q){
         line(c,x0,y0,x,y,r*.86,'#ff0c43ab');ray(c,x0,y0,x,y,red,4.86)
       }else{
         c.setLineDash([11,6]);c.lineDashOffset=-t*133;line(c,x0,y0,x,y,2.72,'#ff174bb8');c.setLineDash([])
       }
     }
     circ(c,x,y,r,q?'#ff4465a8':'#da002f34');
     circ(c,x,y,r,'#ff244c',2.7);
     if(q){glow(c,x,y,r*2.4,red,.97);glow(c,x,y,r*1.1,white,.78)}
     else{
       circ(c,x,y,r+5,'#ffede7',2.3,-Math.PI*.5,TAU*k-Math.PI*.5);
       arc4(c,x,y,r*(1.48-.48*k),.588,t*1.7,'#fff3bb',3.88);
       c.font='bold 29px num';c.textAlign='center';c.textBaseline='middle';
       c.strokeStyle='#68192e';c.lineWidth=4;c.strokeText('!',x,y-3);c.fillStyle=white;c.fillText('!',x,y-3)
     }
   }else if(h.type==='sweep'){
     const dir=h.end>h.start?1:-1;
     if(!q){
       c.fillStyle='#e7244b26';c.fillRect(0,0,w,y-r);c.fillRect(0,y+r,w,900-y-r);
       label(c,'横扫预警   /   进入青色通道',w*.5,y-5,18,cyan,true)
     }
     c.setLineDash([18,12]);line(c,0,y-r,w,y-r,2,cyan);line(c,0,y+r,w,y+r,2,cyan);c.setLineDash([]);
     for(let [a,d] of [[0,y-r],[y+r,900]]){
       line(c,x,a,x,d,79,'#ff134352');line(c,x,a,x,d,62,'#ff194891');ray(c,x,a,x,d,red,q?4.6:1.33)
     }
     for(let j of [y-r,y+r]){glow(c,x,j,63,'#ff4059');circ(c,x,j,5,white)}
   }else if(h.type==='cross'){
     for(let [x1,y1,x2,y2] of [[0,y,w,y],[x,0,x,900]]){
        line(c,x1,y1,x2,y2,2*r,q?'#ff003bb8':'#e701413b');
        if(q)ray(c,x1,y1,x2,y2,red,8);else{
          c.setLineDash([12,9]);line(c,x1,y1,x2,y2,2+4*k,'#ff3b47');c.setLineDash([])
        }
     }
     circ(c,x,y,48,white,2,-1.571,k*TAU-1.571)
   }
   c.restore()
 }
}
function badGuys(c,b,fx){
 const w=fx.w,t=fx.clock,blink=1+.16*Math.sin(t*16.1);
 for(let e of b.enemies){
   if(e.dead||!e.active)continue;
   let x=e.x*w,y=e.y*900,k=e.scale,r=e.r*k*900;
   const boss=e.type==='boss',node=e.type==='shield';
   let tint=e.type==='sniper'||(boss||node)&&b.level===1?'#ed43ff':e.type==='bomber'||e.type==='talon'||node?'#ff5c18':'#ff2255';
   c.save();c.globalCompositeOperation='lighter';
   const pulse=clamp(1-e.attack/.733)*.51;
   glow(c,x,y,(boss?.516:node?.7:.534)*r*blink,tint,.6+pulse);
   if(e.recoil>0||pulse>.06||boss||node){
     glow(c,x,y,Math.max(3,r*.123)*blink,tint,.59+pulse,6.6);
     glow(c,x,y,Math.max(6,r*.231)*blink,white,.338+pulse);
   }
   c.restore();
   if(node){
     c.save();c.shadowBlur=6;c.shadowColor=ink;
     arc4(c,x,y,r+5,.429,t*.824,'#ffe381',2.4);
     circ(c,x,y,r-5,'#4c1d2caa',4);
     circ(c,x,y,r-5,'#ffe391',3,-Math.PI*.5,TAU*clamp(e.hp/e.max)-Math.PI*.5);
     c.restore()
   }else if(!boss&&e.type!=='mine'&&(b.target===e||e.hp<e.max)){
     let wide=e.type==='relay'||e.type==='bomber'?71:49,y2=y-r*.91;
     c.fillStyle='#071424ce';c.fillRect(x-wide*.5-1,y2-1,wide+2,6);
     c.fillStyle='#ff5c4c';c.fillRect(x-wide*.5,y2,wide*clamp(e.hp/e.max),3.55)
   }
   if(e.strike){
     let tx=e.strike.x*w,ty=e.strike.y*900;
     c.save();c.setLineDash([12,7]);line(c,x,y,tx,ty,1.31,'#ff573585');c.setLineDash([]);
     arc4(c,tx,ty,64,.33,-t*1.6,'#ff4a26',2.56);
     circ(c,tx,ty,65,'#ff451f2d');
     circ(c,tx,ty,68,'#fff7cd',2.4,-Math.PI*.5,e.dive*TAU-Math.PI*.5);c.restore()
   }
 }
 for(let o of b.bullets){
   let v=o.u,x=o.x*w,y=o.y*900,r=(o.size*900)*(.343+.55*v**1.7),danger=v>.68;
   const tint=o.kind?'#ff4912':red;
   if(v>.066){
     const sx=mix(x,o.ox,.135),sy=mix(y,o.oy,.135);
     line(c,sx,sy,x,y,r*1.051,'#ff0b4833');line(c,sx,sy,x,y,r*.494,tint+'b4');
     line(c,sx,sy,x,y,r*.196,'#ffe3b7')
   }
   glow(c,x,y,r*3.382,tint,danger?.942:.647);
   circ(c,x,y,r,'#ac0a38');
   circ(c,x,y,r*.868,tint);circ(c,x,y,r*.55,'#ffecb5');circ(c,x,y,r*.35,white);
   if(danger)circ(c,x,y,r*1.269,'#ffd5c8',1.63)
 }
}
function gates(c,b,fx){
 const w=fx.w;
 let first=b.gates.find(a=>!a.entered);
 for(let i=b.gates.length-1;i>=0;i--){
   let a=b.gates[i],x=a.x*w,y=a.y*900,r=a.r*900;
   if(a.t<0||a.t>1.21)continue;
   let alpha=clamp(a.t*3.3)*clamp((1.21-a.t)*5);
   let color=a.win?cyan:gold;
   c.save();c.globalAlpha=alpha;
   circ(c,x,y,r,'#885322a4',15);circ(c,x,y,r,'#ffb638',9.3);
   circ(c,x,y,r+2.5,white,3);circ(c,x,y,r*.98,'#fff6b0',1.1);
   arc4(c,x,y,r+9,.273,b.t*1.54,color,4.39);
   for(let j=0;j<12;j++){
     let ang=j*TAU/12+b.t;
     let u=x+Math.cos(ang)*r,v=y+Math.sin(ang)*r;
     glow(c,u,v,r*.351,color,.434*alpha);circ(c,u,v,3,white)
   }
   if(first===a&&a.t<.92){
     label(c,'+'+350,x,y-r-23,21,'#ffe899',true);
     arc4(c,a.target*w,a.alt*900,16,.28,0,'#fff6b2',2.5)
   }
   c.restore()
 }
}
function supplies(c,b,fx){
 for(const o of b.pickups){
   const x=o.x*fx.w,y=o.y*900,a=b.t*2.4,col=['#78ffbb',cyan,'#ffb14d'][o.kind];
   c.save();c.translate(x,y);
   glow(c,0,0,64,col,.583);circ(c,0,0,24,'#081d31ed');
   arc4(c,0,0,27,.126,a,col,2.7);circ(c,0,0,21,col,1.23);
   c.strokeStyle=col;c.lineWidth=3.81;
   if(o.kind===0){
     line(c,0,-10,0,10,5,col);line(c,-10,0,10,0,5,col)
   }else if(o.kind===1){
     circ(c,0,0,10,col,3.26,-1.39,3.63);
     line(c,-5,-11,0,-9,3.65,col);line(c,-4,-4,0,-9,3.65,col)
   }else{
     for(let dy of [-8,1]){
       line(c,-9,dy+6,0,dy-1,3.35,col);line(c,0,dy-1,9,dy+6,3.35,col)
     }
   }
   c.restore()
 }
}
function shots(c,b,fx,dt){
 const w=fx.w,p=b.p,t=b.t;
 if(b.beam){
  let ax=p.x*w,ay=p.y*900-10,x=b.beam.tx*w,y=b.beam.ty*900;
  c.save();
  line(c,ax,ay,x,y,64,'#ff582738');line(c,ax,ay,x,y,31,'#ff8825de');ray(c,ax,ay,x,y,'#ffb021',6.22+1.418*Math.cos(t*35));
  c.globalCompositeOperation='lighter';
  for(let i=0;i<6;i++){
    let k=(t*1.93+i*.167)%1;
    circ(c,mix(ax,x,k),mix(ay,y,k),32-16*k,white,1.9)
  }
  glow(c,x,y,157,'#ff7318',.86);glow(c,x,y,60,white);
  glow(c,x,y,8.5,'#ffdc8e',.82,19);
  glow(c,ax,ay,92,gold,.93);c.restore()
 }
 if(b.lance&&b.lance.until>=b.t&&b.state==='fight'){
   const {tx,ty,power}=b.lance;
   const x=tx*w,y=ty*900;
   c.save();c.globalCompositeOperation='lighter';
   for(let s of [-1,1]){
     const [xx,yy,zz]=mounts[fx.view.type];
     const [fromX,fromY]=fx.map(s*xx,yy+.113,zz-2.19);
     ray(c,fromX,fromY,x,y,'#ffb736',.44+power*.92);
     glow(c,fromX,fromY,19+power*11,'#ffdd78',.68)
   }
   glow(c,x,y,25+power*39,'#ffcb82',.797);
   arc4(c,x,y,14+power*13,.35,t*4,'#ffdc90',1.1+power);
   c.restore()
 }
 for(let m of b.missiles){
   if(m.age<0)continue;
   let prev=null;
   for(let i=0;i<m.track.length;i++){
      let [x,y]=m.track[i],px=x*w,py=y*900;
      if(prev){
        c.globalAlpha=i/m.track.length;
        line(c,...prev,px,py,m.siege?6+i*.61:2.77+i*.361,m.siege?'#ff6034c2':'#fee2bfa1');line(c,...prev,px,py,m.siege?4.17:1.57,white)
      }
      prev=[px,py]
   }
   c.globalAlpha=1;
   let x=m.x*w,y=m.y*900;
   if(prev)line(c,...prev,x,y,4.21,white);
   glow(c,x,y,m.siege?65:34,'#ff870c',.957);circ(c,x,y,m.siege?8.52:4.44,white);
   if(m.siege)arc4(c,x,y,16,.314,b.t*6.5,'#ffb077',2.7)
 }
 c.save();c.globalCompositeOperation='lighter';
 for(let o of fx.shots){
   let u=1-o.left/o.life,tx=o.tx*w,ty=o.ty*900,x=o.x*w,y=o.y*900;
   if(o.link){
     const steps=8;
     let sx=x,sy=y;
     for(let j=1;j<=steps;j++){
       let px=mix(x,tx,j/steps)+(j===steps?0:Math.random()*13-6),py=mix(y,ty,j/steps)+(j===steps?0:Math.random()*23-11);
       ray(c,sx,sy,px,py,o.arc?'#b57aff':'#84c8ff',(1-u+.38)*(o.arc?1.4:1));sx=px;sy=py
     }
     continue
   }
   let end=o.hit?Math.min(1,u*1.56+.11):u*1.41+.11;
   let start=Math.max(0,end-(o.gun===2?.357:.261)*(1.19-u*.77));
   if(o.hit)start=Math.max(start,u);
   let a=mix(x,tx,start),d=mix(y,ty,start),f=mix(x,tx,end),g=mix(y,ty,end);
   let tint=o.gun===3?'#ff6ea7':o.gun===2||o.crit?'#ff9732':o.gun===0?'#1fb8ff':'#4bfde8';
   let power=o.gun===2||o.empowered?1.657:o.gun===1?.719:o.gun===3?.88:1;
   if(u<.48)glow(c,x,y,32*power,tint,1-u);
   line(c,a,d,f,g,14*power,tint+'3d');line(c,a,d,f,g,6*power,tint+'a1');
   line(c,a,d,f,g,2.45*power,white);
   glow(c,f,g,22*power,tint,.976)
 }
 c.restore()
}
function explosions(c,fx){
  const w=fx.w;
  for(let o of fx.sparks)if(o.smoke){
    let rem=o.left/o.life;
    glow(c,o.x*w,o.y*900,o.size*(11+12*(1-rem)),'#31192d',rem*.768)
  }
  c.save();c.globalCompositeOperation='lighter';
  for(let o of fx.rings){
    let k=o.left/o.life,fire=o.fire,x=o.x*w,y=o.y*900,r=o.size*900*(1-k*k),color=o.color;
    c.globalAlpha=clamp(k*(fire?.861:1.183));
    circ(c,x,y,r,color,Math.max(1,k*3.416));
    if(fire){
       circ(c,x,y,r*.881,'#ffd17b',1.33);
       glow(c,x,y,r*1.394+15,'#ff4f18',.99*k);
       glow(c,x,y,r*.673+9,'#ffad39',1.65*k*k);
       glow(c,x,y,clamp(r*.294,7,75),white,2.37*k*k);
       glow(c,x,y,3+o.size*76*k,'#ffae3e',k*.88,13)
    }else glow(c,x,y,33*k+11,color,k*.8)
  }
  for(let o of fx.sparks){
    if(o.smoke)continue;
    let x=o.x*w,y=o.y*900,k=o.left/o.life;
    c.globalAlpha=clamp(k*1.43);
    line(c,x,y,x-o.vx*64*k,y-o.vy*64*k,o.size*k+.47,o.color);
    if(o.hot)glow(c,x,y,(6+o.size*8)*k,'#ff681d',k)
  }
  c.restore()
}
function aircraft(c,b,fx,dt){
  let p=b.p,w=fx.w, x=p.x*w,y=p.y*900,t=b.t;
  if(b.dead||b.state==='fall')return;
  const view=fx.view,[tx,ty,tz]=fighterDims[view.type].tips;
  const trail='#'+schemes[view.paint][4].toString(16).padStart(6,'0');
  c.save();c.globalCompositeOperation='lighter';
  for(let s of [-1,1]){
    let [ax,ay]=fx.map(tx*s,ty,tz);
    let end=fx.map(tx*s,ty,tz+3);
    if(dt>0&&b.t>.43)fx.add(fx.tails,p.roll>0||b.boost?.394:.207,{x:ax/w,y:ay/900,v:(end[0]-ax)*1.12,s});
    let prev=[ax,ay];
    for(let i=fx.tails.length-1;i>=0;i--){
      let l=fx.tails[i];if(l.s!==s)continue;
      let age=l.life-l.left,k=l.left/l.life;
      let u=l.x*w+l.v*age*2.67,v=l.y*900+age*382;
      c.globalAlpha=k*.493;
      line(c,...prev,u,v,p.roll>0?3.61:1.482,p.roll>0||view.paint>=6?trail:'#d5eaff');
      c.globalAlpha=k*.084;line(c,...prev,u,v,p.roll>0?17.25:7.25,trail);
      prev=[u,v]
    }
    c.globalAlpha=1;
  }
  c.restore();
  if(p.inv>0||b.boost||p.roll>0){
    let col=b.boost?gold:p.roll>0?cyan:p.shield>0?cyan:rose;
    c.save();c.globalCompositeOperation='lighter';
    c.globalAlpha=.46+.14*Math.cos(24*t);
    arc4(c,x,y,89,.415,2*t,col,2.4);circ(c,x,y,86,col,1.05);glow(c,x,y,143,col,.27);
    c.restore()
  }
  if(b.state==='fight'&&b.bullets.length+b.hazards.length>0){
    circ(c,x,y,6,'#082e50eb');
    circ(c,x,y,3.4,white);
    circ(c,x,y,7.75,cyan,1.21)
  }
  for(let i=0;i<b.wingCount;i++){
    const o=b.wingman(i);
    c.save();c.translate(o.x*w,o.y*900);c.rotate(-p.lean*.61);
    c.globalCompositeOperation='lighter';
    for(let dx of [-8,8]){
      glow(c,dx,9,14,cyan);
      c.save();c.translate(dx,13);c.scale(.36,1.81);glow(c,0,0,9,'#35ceff');c.restore();
    }
    c.restore()
  }
}
function statusFX(c,b,fx){
 const w=fx.w;
 if(fx.white>0&&!b.settings.reduce){
   c.fillStyle='#ffefdb';c.globalAlpha=fx.white;c.fillRect(0,0,w,900);c.globalAlpha=1
 }
 if(fx.red>0||fx.cold>0||b.boost||b.s.armor/b.hpMax<.26){
    let glowStyle=fx.red>0?'#ff1637':fx.cold>0?'#13caff':b.boost?'#ffad36':'#ff1637';
    let strength=(fx.red||fx.cold||0)*2.16+(b.boost?.384:.162+.101*Math.sin(b.t*6));
    let g=c.createRadialGradient(w/2,450,w*.123,w/2,450,Math.hypot(w/2,450));
    g.addColorStop(0,glowStyle+'00');g.addColorStop(.66,glowStyle+'16');g.addColorStop(1,glowStyle);
    c.fillStyle=g;c.globalAlpha=clamp(strength);c.fillRect(0,0,w,900);c.globalAlpha=1
 }
 for(let p of fx.pops){
   const u=p.left/p.life,x=p.x*w,y=p.y*900-clamp((1-u)*1.2)*51;
   c.globalAlpha=clamp(u*2.49);
   c.font=(p.big?'28':'21')+'px cond,display';c.textAlign='center';c.textBaseline='middle';
   c.fillStyle=p.color;c.strokeStyle='#051224ba';c.lineWidth=3.16;
   c.strokeText(p.text,x,y);c.fillText(p.text,x,y);
 }
 c.globalAlpha=1
}
Effects.prototype.flight=function(dt,b,showHUD=true,boot=1){
 const c=this.c,w=this.w;
 this.update(dt,b);
 c.clearRect(0,0,w,900);
 c.save();c.lineJoin='round';c.lineCap='round';
 this.drawWind(c,b);
 if(b.state==='gates')gates(c,b,this);
 hazards(c,b,w);
 badGuys(c,b,this);
 supplies(c,b,this);
 shots(c,b,this,dt);
 explosions(c,this);
 if(boot>=.99)aircraft(c,b,this,dt);
 statusFX(c,b,this);
 if(showHUD){
   if(b.state==='fight')target(c,b,this);
   drawHUD(c,b,this,boot)
 }
 c.restore()
}
