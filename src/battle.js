import {mix,clamp,smooth,ease,damp,rng,dist,shuffle,TAU} from './math.js';
import {craft,diffs,missions} from './catalog.js';
import {enemies,chips,awards,pairs} from './modules.js';
import {guns,payloads,daily,loadout} from './arsenal.js';
import {spawnPlan} from './waves.js';

const extraStats={primary:0,secondary:0,assist:0,pairs:0,clean:0,cores:0,pickups:0};
const fresh=(c)=>({
 ...loadout(c),
 stage:0,wave:c.mode===2?3:c.mode===3?1:0,score:0,modules:{},rerolls:2,usedLife:false,energy:c.mode===2?85:30,armor:craft[c.craft].hp,
 stats:{...extraStats,kill:0,dodge:0,graze:0,time:0,boss:0,clear:0,combo:0,ring:0,shots:0,hits:0,ult:0,damage:0},
 difficulty:c.difficulty,mode:c.mode,craft:c.craft,seed:c.seed??(Math.random()*0x7fffffff)|0
});
const pink='#ff436f',cyan='#67ebff',amber='#ffb748',green='#7dffcd';
export class Battle {
 constructor(config,saved=null){
   this.trial=!!config.trial;
   this.elapsed=0;this.totalDamage=0;this.trialPhase=0;
   const incoming=saved||config;
   this.drill=incoming.mode===3?daily(incoming.seed):null;
   this.s=saved?structuredClone(saved):fresh(this.drill||config);
   const s=this.s;
   Object.assign(s,loadout(s));
   s.stats={...extraStats,...s.stats};
   this.rule=this.drill?.rule??-1;
   if(!saved){
     if(this.rush)Object.assign(s.modules,{barrel:1,cycle:1});
     if(this.drill){
       s.modules.barrel=1;
       if(this.rule===3)s.modules.prism=2;
       if(this.rule===4)s.modules.wing=2;
     }
   }
   this.rebuild();
   this.gun=guns[s.gun];this.payload=payloads[s.payload];
   this.settings=config.settings||{};
   this.aspect=16/9;this.seq=0;this.t=0;this.events=[];this.toasts=[];
   this.combo=0;this.streak=0;this.hitslow=0;this.alerts=0;
   this.jet=craft[this.s.craft];this.diff=diffs[this.s.difficulty];
   this.p={x:.5,y:.733,vx:0,vy:0,lean:0,tilt:0,inv:0,cannon:0,reload:0,roll:0,rollCD:0,deflect:false,boost:0,shield:0,noHeal:0,heat:0,flash:0,pulse:0,
     wingTime:0,blink:0,lastDir:1,engine:1};
   this.aim={x:.5,y:.35};this.manual=false;this.target=null;this._lastTarget=0;this.latch=0;
   this.initWave(true);
 }
 get level(){return this.drill?.sector??this.s.stage%3}
 get rush(){return this.s.mode===2}
 get temporary(){return !!(this.trial||this.challenge||this.s.mode>=2)}
 get wingCount(){return this.mod('wing')+(this.s.craft===4?1:0)}
 get rack(){return this.jet.rack+this.mod('split')*2}
 rebuild(){
   this.links=pairs.filter(pair=>this.mod(pair.a)&&this.mod(pair.b));
   this.active=Object.fromEntries(this.links.map(x=>[x.id,true]));
   this.stats.pairs=this.links.length
 }
 get loop(){return Math.floor(this.s.stage/3)}
 get hpMax(){return this.jet.hp+35*this.mod('armor')}
 get maxShield(){return Math.ceil((this.jet.shield+22*this.mod('shield'))*(this.rule===4?.5:1))}
 get rollTime(){return this.jet.roll*(1-.17*this.mod('blink'))*(this.rule===2?.5:1)}
 get reloadTime(){return this.jet.reload*this.payload.mult*(1-.16*this.mod('recycle'))*(this.active.bombard?.75:1)*(this.rule===1?.5:1)}
 get burstTime(){return 4.15+.6*this.mod('cell')}
 get multiplier(){return (this.diff.mult*(1+Math.min(this.combo,40)*.05))*(1+.15*this.loop)}
 get boost(){return this.p.boost>0}
 get dead(){return this.state==='loss'}
 get stopped(){return ['choice','victory','loss'].includes(this.state)}
 get damageScale(){return (1+this.mod('focus')*.08)*(this.rush?1+this.level*.265:this.drill?1+.22*this.level:1)}
 get power(){
   return this.gun.damage*this.jet.power*(1+.25*this.mod('barrel'))*(this.p.blink>0?1.45:1)*
     (this.p.ambush>0?1.35:1)*(this.p.frenzy>0?1.42:1)*(this.active.fury&&this.combo>=5?1.25:1)*
     (this.rule===5?1.6:1)*this.damageScale
 }
 get stats(){return this.s.stats}
 get pace(){return this.diff.pace*(1+Math.min(.35,this.loop*.095))*(this.rule===0?1.15:this.rule===3?1.2:1)}
 get strength(){return this.diff.hp*(this.rule===1?1.2:1)}
 mod(id){return this.s.modules[id]||0}
 uid(){return ++this.seq}
 emit(type,o={}){this.events.push({type,...o})}
 sound(key,x=.5,k=1){this.emit('sound',{key,x,k})}
 log(text,color='#fff',duration=2){this.emit('log',{text,color,duration})}
 popup(x,y,text,color='#fff',big=false){this.emit('popup',{x,y,text,color,big})}
 enter(state){this.state=state;this.ft=0}
 get introTime(){return this.trial?1.64:this.s.wave===0?3.65:this.s.wave===3?3.1:1.67}
 initWave(initial=false){
   const s=this.s,p=this.p;
   this.checkpoint=structuredClone(s);
   this.random=rng(s.seed+s.stage*7613+s.wave*323);
   // Separate draws keep upgrade offers independent of firing rate and crit rolls.
   this.supply=rng(s.seed+s.stage*5371+s.wave*1681+17903);
   this.enemies=[];this.bullets=[];this.hazards=[];this.missiles=[];this.gates=[];
   this.pickups=[];this.scatter=null;this.staticTime=0;this.incursion=6.25;this.salvage=0;
   this.lance=null;this.boss=null;this.target=null;this.targetId=null;this.waveTime=0;this.waveGate=0;
   this.beam=null;this.quiet=0;this.eventCD=0;this.p.heat=0;this.latch=0;
   this.s.armor=Math.min(this.hpMax,this.s.armor);
   Object.assign(p,{shield:this.maxShield,reload:0,rollCD:0,roll:0,cannon:0,inv:0,flash:0,deflect:false,boost:0,noHeal:0,blink:0,pulse:0,wingTime:0,ambush:0,frenzy:0,focusId:0,focus:0,hits:0});
   if(this.trial){
     this.plan=[];this.s.energy=0;this.formationClock=0
   }else if(s.wave<3)this.plan=spawnPlan(this.level,s.wave,this.loop,this.random);
   else{this.plan=[];this.spawnBoss()}
   this.enter(s.wave===3?'bossin':'intro');
   if(initial&&s.wave!==0&&s.wave!==3)this.ft=.13;
   this.emit('wave',{level:this.level,wave:s.wave});
   this.sound(s.wave===3?'alarm':'launch');
 }
 setAspect(a){this.aspect=clamp(a,.55,3.8)}
 distance(a,b){return dist(a,b,this.aspect)}
 addEnergy(v){
   if(!this.boost){
     const prev=this.s.energy;
     this.s.energy=Math.min(100,prev+v*(1+.35*this.mod('cell'))*(this.rule===0?2:1));
     if(this.s.energy===100&&prev<100){this.sound('ready');this.log('日冕超载就绪'+(this.touch?'':this.pad?'   ·   Y':'   ·   E'),amber,2.3)}
   }
 }
 heal(n){
   let heal=Math.min(this.hpMax-this.s.armor,n);
   if(heal>0){this.s.armor+=heal;this.popup(this.p.x,this.p.y-.057,'装甲 +'+Math.round(heal),green)}
 }
 score(n){let m=Math.ceil(n*this.multiplier);this.s.score+=m;return m}
 spawn(type,x,y,side=0,phase=null,settings={}){
   const def=enemies[type],id=this.uid(),rx=this.random(),heavy=type==='bomber'||type==='relay';
   const strength=this.strength*(1.12+.331*this.level+.93*this.loop+this.loop*this.loop*.16);
   const hp=def.hp*strength;
   let e={id,type,hp,max:hp,x:.5+.19*side,y:.41,z:13,sx:.5+.19*side,sy:heavy?.27:.399,
    tx:x,ty:y,side,age:0,phase:phase??rx*TAU,depth:heavy?4.7:3.83+.75*rx,
    attack:(1.03+rx*.84+(type==='relay'?.5:0))/this.pace,flash:0,bank:0,turn:0,wide:def.wide,r:def.r,scale:.19,active:false,
    dead:false,recoil:0,points:def.points,count:0,damageTaken:0,...settings};
   this.enemies.push(e);return e
 }
 spawnBoss(){
   const k=this.level;
   let hp=[3020,5140,7620][k]*this.strength*(1+this.loop*1.05+this.loop**2*.22);
   const w=Math.min(this.aspect*1.05,[.983,.694,1.062][k]);
   const boss=this.boss=this.spawn('boss',.5,.307,0,0,{x:.5,y:.26,z:15,wide:w,hp,max:hp,r:k===1?.151:.139,phase2:false,stage:k,attack:1.82,cycle:-1,nodes:[],move:0});
   for(let side of [-1,1]){
    let v=[221,344,511][k]*this.strength*(1+.74*this.loop);
    const node=this.spawn('shield',.5,.31,side,0,{hp:v,max:v,wide:.118,r:.061});
    boss.nodes.push(node)
   }
   this.moveBoss(0,0)
 }
 moveBoss(dt,arrival=1){
   const b=this.boss;if(!b||b.dead)return;
   const t=b.move+=dt,k=this.level,entry=smooth(arrival);
   const a=b.phase2?1.36:1;
   let amp=Math.min(.164,Math.max(.024,.457-b.wide*.468/this.aspect));
   b.x=.5+Math.sin(t*.575*a)*amp*entry;
   b.y=(k===0?.303:.389)+.036*Math.sin(t*.87+.2)-.144*(1-entry);
   b.z=4.2+Math.sin(t*.685)*.34+(1-entry)*9.3;
   b.bank=-.096*Math.sin(t*.89)-.068*Math.sin(t*.45);
   b.turn=.147*Math.cos(t*.58);
   b.scale=(.226+.774*entry)*(1+.035*Math.sin(t*1.14));
   b.active=arrival>=.99;
   for(let node of b.nodes){
    if(node.dead)continue;
    const angle=k===1?t*.926+b.bank:b.bank;
    let r=(k===1?.493:k===0?.326:.345)*b.wide*b.scale*node.side;
    node.x=b.x+Math.cos(angle)*r/this.aspect;
    node.y=b.y-Math.sin(angle)*r*(k===1?.676:1)+(k===1?0:.018);
    node.z=b.z-.917;node.bank=t*1.1*node.side;node.scale=b.scale;node.active=b.active;
   }
 }
 moveEnemy(e,dt){
   if(e.type==='boss'||e.type==='shield')return;
   const time=e.age,fast=e.type==='talon',mine=e.type==='mine',heavy=e.type==='bomber'||e.type==='relay';
   const reach=fast?.98:heavy?1.8:1.51;
   const t=clamp(time/reach),k=1-(1-t)**2.35;
   const phi=time*(heavy?.68:1.05)+e.phase;
   const prev=e.x;
   if(mine){
     let a=clamp(time/.676),speed=.223*this.pace;
     e.active=true;e.scale=.25+.75*a;
     e.x=mix(e.sx,e.tx,smooth(a))+Math.sin(time*2.72+e.phase)*.018;
     e.y=mix(e.sy,e.ty,smooth(a))+Math.max(time-.63,0)*speed;
     e.z=mix(3.4,1,clamp(time/2.34));e.bank=time*1.5;
     if(e.y>.91||time>3.8){e.dead=true;return}
     if(this.distance(e,this.p)<.076&&time>.64){this.contact(e,17);e.dead=true}
     return;
   }
   let px=e.tx+Math.sin(phi)*(.04+.014*this.level)*Math.min(1,1.6/this.aspect);
   let py=e.ty+Math.cos(phi*1.24)*(heavy?.037:.06);
   if(Math.abs(e.side)>1)px+=Math.sin(time*.73)*e.side*.045;
   e.x=mix(e.sx,clamp(px,.075,.925),k);
   e.y=mix(e.sy,clamp(py,.16,.52),k)-Math.sin(t*Math.PI)*(fast?.028:heavy?.038:.086);
   e.z=mix(13,e.depth+Math.sin(phi)*.452,k);
   e.scale=(.16+.84*smooth(t))*(1+Math.sin(phi*.69)*.07);
   e.active=time>(fast?.335:.517);
   if(fast&&time>1.16){
     if(!e.strike){
        e.strike={x:this.p.x,y:this.p.y,fx:e.x,fy:e.y,z:e.z};
        if(this.alerts<=0){this.alerts=.59;this.sound('danger',e.x)}
     }
     const r=e.strike,u=(time-1.16)/1.63;
     const q=u**2.33;
     e.x=mix(r.fx,r.x,q);e.y=mix(r.fy,r.y,q);e.z=mix(r.z,1,q);
     e.scale=.98+q*1.03;e.dive=u;
     if(u>.842&&this.distance(e,this.p)<.074){this.contact(e,18);e.dead=true}
     if(u>=1.097)e.dead=true;
   }
   e.bank=clamp(-((e.x-prev)/(dt||1))*.91+Math.sin(phi)*.142,-.863,.863);e.turn=e.bank*-.52;
 }
 contact(e,n){
   if(this.p.roll>0){this.perfect(e);this.kill(e);return}
   this.hit(n,e);this.emit('boom',{x:e.x,y:e.y,scale:.54})
 }
 // Bullets are aimed at a snapshot of the pilot's position. Only the bright
 // final approach can do damage, so passing behind a shot is safe.
 orb(e,target=this.p,dx=0,dy=0,duration=1.43,dmg=13,size=.021,kind=0){
   const a=this.aspect;
   let b={id:this.uid(),ox:e.x,oy:e.y,x:e.x,y:e.y,px:e.x,py:e.y,
     tx:target.x+dx/a,ty:target.y+dy,age:0,u:0,duration:duration/this.pace,dmg,size,kind,passed:false};
   this.bullets.push(b);
 }
 fan(e,n,spacing=.112,duration=1.43,dir=0){
   const vx=(this.p.x-e.x)*this.aspect,vy=this.p.y-e.y;
   const an=Math.atan2(vy,vx)+dir;
   for(let i=0;i<n;i++){
     const d=(i-(n-1)*.5)*spacing;
     this.orb(e,this.p,Math.sin(an)*d,-Math.cos(an)*d,duration+Math.abs(d)*.24,13,.02)
   }
 }
 hazard(e,k,x,y,r,warm,duration,damage){
   const h={id:this.uid(),type:k,ex:e.x,ey:e.y,source:e.id,x,y,r,warm:warm/this.pace,duration,age:0,damage,hit:false,fired:false};
   this.hazards.push(h);if(this.alerts<=0){this.sound(k==='beam'?'lock':'danger',e.x);this.alerts=.6}return h
 }
 hostile(e){
   if(!e.active||e.dead||e.attack>0)return;
   const r=this.random(),lv=this.level,t=e.type;
   e.recoil=.43;e.count++;
   if(t==='scout'){
     const n=(lv===2&&r<.5||this.s.difficulty>=2&&r<.44)?3:1;
     this.fan(e,n,.117,1.605-lv*.127);
     e.attack=(3.21+r*.964)/this.pace
   }
   if(t==='bomber'){
     this.fan(e,5+2*(lv===2),.134,1.75);
     e.attack=(3.24+r*.678)/this.pace
   }
   if(t==='sniper'){
     this.hazard(e,'beam',this.p.x,this.p.y,.088,1.51,.246,23);
     e.attack=(4.13+.2*r)/this.pace
   }
   if(t==='relay'){
     for(let side of [-1,1])this.spawn('mine',clamp(this.p.x+side*(.094+.08*r),.06,.94),.474,0,null,{sx:e.x,sy:e.y,x:e.x,y:e.y});
     this.orb(e,this.p,0,0,1.73,16,.028,1);
     e.attack=3.33/this.pace
   }
   if(t==='boss')this.bossAttack(e);
 }
 bossAttack(e){
   const k=this.level,second=e.phase2;
   let n=(++e.cycle)%6;
   let pattern=[[0,1,3,0,2,4],[3,2,5,1,2,6],[4,5,1,6,2,7]][k][n];
   if(second&&k===0&&n===3)pattern=6;
   if(second&&k===1&&n===1)pattern=7;
   let cd=second?1.545:1.96;
   this.sound('bossfire',e.x);
   const gun=(s)=>({x:e.x+s*e.wide*.31/this.aspect,y:e.y+.013});
   if(pattern===0){
     for(let s of [-1,1])this.fan(gun(s),3+2*(+second),.113,1.64)
   }else if(pattern===1){
     for(let i=-1;i<2;i++){
       const x=this.p.x+i*.191/this.aspect,y=this.p.y+(i?.07:0);
       this.hazard(e,'bomb',x,y,.109,1.41+Math.abs(i)*.28,.38,21)
     }
     if(second)this.fan(e,3,.22,1.856)
   }else if(pattern===2){
     const h=this.hazard(e,'beam',this.p.x,this.p.y,.109,1.385,.458,26);
     h.boss=true;
     for(let side of [-1,1]){
       const x=this.p.x+side*(second?.19:.222)/this.aspect;
       if(x>.02&&x<.98)this.hazard(gun(side),'beam',x,this.p.y,.087,1.42,.48,20)
     }
     cd+=.39
   }else if(pattern===3){
     for(let i=0;i<11;i++){
       const angle=i/11*TAU;
       this.orb(e,this.p,.245*Math.cos(angle),.245*Math.sin(angle),1.72+.36*Math.cos(angle),15,.021,1)
     }
     this.orb(e,this.p,0,0,1.61,17,.027)
   }else if(pattern===4){
     for(let side of [-1,1]){
       this.spawn(second?'sniper':'scout',.5+side*.338,.361,side*.836);
       this.orb(gun(side),this.p,0,0,1.51,13,.019)
     }
     cd+=.58
   }else if(pattern===5){
     let side=this.random()>.5?-1:1;
     let gap=clamp(this.p.y+(this.p.y<.61?.085:-.115),.437,.779);
     let h=this.hazard(e,'sweep',side<0?.96:.04,gap,.095,1.04,1.984,24);
     h.start=h.x;h.end=1-h.start;
     if(second)this.fan(e,5,.145,1.56);
     cd+=.78
   }else if(pattern===6){
     for(let i=-2;i<=2;i++)this.hazard(gun(i*.43),'bomb',clamp(this.p.x+.131*i,.038,.962),this.p.y+Math.sin(i*1.235)*.083,.116,1.225+(i+2)*.204,.32,22);
     if(second)this.orb(e,this.p,0,0,1.825,17,.029,1)
   }else if(pattern===7){
     let h=this.hazard(e,'cross',this.p.x,this.p.y,.063,1.537,.398,26);
     for(let s of [-1,1])this.fan(gun(s),3,.215,1.677);
     cd+=.295
   }
   if(this.s.difficulty===3&&n%3===0){
     // A second telegraphed strike closes the old line after the salvo.
     this.hazard(e,'cross',this.p.x,this.p.y,.042,second?1.55:1.93,.29,19);
     cd+=.35
   }
   e.attack=cd/this.pace
 }
 processThreats(dt){
   let p=this.p;
   for(let b of this.bullets){
     b.age+=dt;
     b.u=b.age/b.duration;
     let a=.63*b.u+.37*b.u**2;
     b.px=b.x;b.py=b.y;
     b.x=mix(b.ox,b.tx,a);b.y=mix(b.oy,b.ty,a);
     if(b.u>.72&&b.u<1.175){
       let d=this.distance(b,p);
       if(d<b.size+.023){
         if(p.roll>0)this.perfect(b);else this.hit(b.dmg,b);
         b.dead=true;
       }else if(d<.105){
         b.near=true;
         if(p.roll>0){this.perfect(b);b.dead=true}
       }
     }
     if(b.u>=1.175&&!b.dead){
        b.dead=true;
        if(b.near&&p.inv<=0&&!this.boost){
         this.stats.graze++;this.addEnergy(5*this.jet.gain);this.score(31);
         if(this.eventCD<=0){this.sound('graze');this.popup(p.x,p.y-.06,'擦弹  +'+Math.round(5*this.jet.gain*(1+.35*this.mod('cell'))),cyan);this.eventCD=.37}
        }
     }
   }
   this.bullets=this.bullets.filter(b=>!b.dead);
   for(let h of this.hazards){
     h.age+=dt;
     let e=this.enemies.find(e=>e.id===h.source);
     if(h.type==='beam'){
       if(e&&!e.dead){h.ex=e.x;h.ey=e.y}
       else if(h.source&&!h.fired){h.dead=true;continue}
       if(h.source&&h.age<h.warm*.439){h.x=mix(h.x,p.x,dt*10);h.y=mix(h.y,p.y,dt*10)}
     }
     if(h.age<h.warm)continue;
     if(!h.fired){h.fired=true;this.sound(h.type==='bomb'?'boom':'lance',h.x,.55);this.emit('shock',{x:h.x,y:h.y,scale:h.r})}
     const t=(h.age-h.warm)/h.duration;
     let inside=this.distance(h,p)<h.r+.014;
     if(h.type==='sweep'){
       h.x=mix(h.start,h.end,t);
       inside=Math.abs(h.x-p.x)*this.aspect<.046&&Math.abs(h.y-p.y)>h.r-.017;
     }
     if(h.type==='cross')inside=Math.min(Math.abs(h.x-p.x)*this.aspect,Math.abs(h.y-p.y))<h.r+.011;
     if(inside&&!h.hit){
       if(p.roll>0)this.perfect(h);else this.hit(h.damage,h);
       h.hit=true
     }
     if(t>1)h.dead=true;
   }
   this.hazards=this.hazards.filter(h=>!h.dead)
 }
 hit(amount,from){
   const p=this.p;
   if(p.inv>0||this.boost||this.state!=='fight'||this.trial)return;
   let v=Math.floor(amount*this.diff.atk*(1+this.loop*.095)*(this.rule===5?1.4:1)*
     (this.s.craft===2&&p.shield<=0?.8:1)+.5);
   let s=Math.min(p.shield,v);p.shield-=s;
   this.s.armor=Math.max(0,this.s.armor-(v-s));
   p.noHeal=(this.s.difficulty===0?3.8:5.4)-(this.active.bastion?2.5:0);p.inv=.729;p.flash=.42;
   this.combo=0;this.streak=0;this.stats.damage+=v;
   this.emit('hurt',{x:p.x,y:p.y,shield:v<=s});this.sound(s>=v?'shield':'hurt',p.x);
   this.popup(p.x,p.y-.061,'−'+v,s>=v?cyan:'#ff8067',true);
   if(this.s.armor<=0){
     if(this.mod('reactor')&&!this.s.usedLife){
        this.s.usedLife=true;this.s.armor=Math.ceil(this.hpMax*.55);p.inv=2.8;
        this.purge();this.log('不熄之火   ·   装甲重构',amber,2.4);this.sound('ready')
     }else{
        this.enter('fall');this.emit('boom',{x:p.x,y:p.y,scale:1.45});this.sound('crash');this.beam=null;
     }
   }
 }
 perfect(from){
   if(this.p.deflect)return;
   this.p.deflect=true;
   this.stats.dodge++;this.addEnergy(17*this.jet.gain+(this.active.flux?20:0));
   if(this.s.craft===3)this.p.reload=0;
   this.score(this.rule===2?675:175);this.hitslow=.21;
   this.popup(this.p.x,this.p.y-.082,'完美闪避',cyan,true);this.sound('perfect');
   this.emit('perfect',{x:this.p.x,y:this.p.y});
   if(this.mod('ghost')){
      this.p.shield=Math.min(this.maxShield,this.p.shield+8*this.mod('ghost'));
      this.volley(4*this.mod('ghost'),true);
   }
 }
 purge(){
   for(let b of this.bullets)this.emit('spark',{x:b.x,y:b.y,color:amber,power:.48});
   this.bullets=[];this.hazards=[]
 }
 // Pilot control and weapons
 move(dt,input){
   const p=this.p;
   let dx=input.dx||0,dy=input.dy||0,n=Math.max(Math.hypot(dx,dy),1);
   dx/=n;dy/=n;
   if(input.goal){
     let a=(input.goal.x-p.x)*this.aspect,b=input.goal.y-p.y;
     let d=Math.max(.065,Math.hypot(a,b));dx=a/d;dy=b/d
   }
   if(input.roll&&p.rollCD<=0&&!this.boost){
     let d=dx||dy?Math.hypot(dx,dy):0;
     p.ux=d>.1?dx/d:(p.x>=.76?-1:p.x<=.24?1:p.lastDir);
     p.uy=d>.1?dy/d:0;
     if(Math.abs(p.ux)>.75&&((p.x<.118&&p.ux<0)||(p.x>.882&&p.ux>0)))p.ux=-p.ux;
     p.lastDir=p.ux>.05?1:p.ux<-.05?-1:p.lastDir;
     p.roll=.436;p.rollCD=this.rollTime;p.deflect=false;p.inv=Math.max(.46,p.inv);
     if(this.mod('blink'))p.blink=1.42;
     if(this.s.craft===3)p.ambush=1.2;
     this.sound('roll',p.x);
     this.emit('roll',{x:p.x,y:p.y})
   }
   const speed=this.jet.velocity;
   p.vx=damp(p.vx,dx*speed,13.8,dt);p.vy=damp(p.vy,dy*speed*.858,13.8,dt);
   if(Math.abs(dx)>.21&&p.roll<=0)p.lastDir=Math.sign(dx);
   let kick=p.roll>0?.99*Math.sin((1-p.roll/.436)*Math.PI):0;
   p.x=clamp(p.x+(p.vx+(p.ux||0)*kick)*dt/this.aspect,Math.min(.164,.183/this.aspect),1-Math.min(.164,.183/this.aspect));
   p.y=clamp(p.y+(p.vy+(p.uy||0)*kick)*dt,.334,.813);
   p.lean=damp(p.lean,clamp(-p.vx*1.01,-.713,.713),10.7,dt);
   p.tilt=damp(p.tilt,clamp(-p.vy*.45,-.326,.326),11,dt);
   if(p.noHeal<=0)p.shield=Math.min(this.maxShield,p.shield+dt*5.25*this.diff.regen*(1+.5*this.mod('shield')));
 }
 candidates(){
   return this.enemies.filter(e=>e.active&&!e.dead);
 }
 priority(e){
   // A locked dive, then exposed shield cores are preferable to armored hulls.
   return (e.type==='mine'?-.23:e.type==='talon'&&e.strike?-.42:e.type==='shield'?-.3:e.type==='boss'&&this.protected()?1.1:0)+
    this.distance(e,this.p)*.72+(e.hp/e.max)*.138-(this._lastTarget===e.id?.163:0)
 }
 protected(){return !!this.boss?.nodes.some(e=>!e.dead)}
 acquire(input){
   const all=this.candidates(),point=input.aim;
   this.manual=!!point;
   let target=null,best=Infinity;
   for(let e of all){
     let d=this.distance(e,point||this.p);
     let assisted=this.settings.assist!==false;
     const snap=e.r*clamp(e.scale,.76,1.4)+(assisted?.065:.008);
     const f=point?(d/snap+(e.type==='boss'&&this.protected()?.11:0)):this.priority(e);
     if(f<best&&(!point||d<snap)){best=f;target=e}
   }
   this.target=target;this._lastTarget=target?.id||0;
   if(point){this.aim.x=point.x;this.aim.y=point.y}
   else if(target){this.aim.x=target.x;this.aim.y=target.y}
   else {this.aim.x=this.p.x;this.aim.y=clamp(this.p.y-.352,.15,.44)}
 }
 hurtEnemy(e,amount,crit=false,source='gun'){
   if(!e||e.dead||this.state!=='fight')return;
   const tough=e.type==='boss'&&this.protected();
   if(tough&&source!=='torpedo')amount*=.48;
   const applied=Math.min(e.hp,amount);
   if(this.trial)this.totalDamage+=applied;
   e.hp-=amount;e.flash=Math.max(e.flash,crit?.132:.078);e.damageTaken+=applied;
   if(source==='gun'){
     this.stats.hits++;this.addEnergy(applied*.019);
     this.emit('spark',{x:e.x,y:e.y,color:crit?amber:'#e9fbff',power:crit?1.2:.67});
     if(crit)this.popup(e.x+.036,e.y-.055,Math.round(applied)+'!',amber);
     else this.emit('tick',{x:e.x,y:e.y});
   }
   if(e.hp<=0){this.kill(e,source);return}
   if(e.type==='boss'&&!e.phase2&&e.hp/e.max<.52){
     e.phase2=true;e.attack=Math.max(e.attack,.94);this.purge();
     this.log('警告   /   首领进入超频状态',pink,2.3);this.sound('alarm');
     this.emit('charge',{x:e.x,y:e.y,enemy:true})
   }
 }
 kill(e,source='contact'){
   if(e.dead||this.state!=='fight')return;
   e.dead=true;e.hp=0;this.stats.kill++;this.combo++;this.streak=4.72;
   this.stats.combo=Math.max(this.stats.combo,this.combo);
   let pts=this.score(e.points),boss=e.type==='boss',node=e.type==='shield';
   if(['gun','chain','aoe'].includes(source)){
     this.stats.primary++;
     if(this.s.gun===1)this.p.reload=Math.max(0,this.p.reload-.3)
   }else if(['missile','torpedo','emp'].includes(source))this.stats.secondary++;
   else if(source==='assist')this.stats.assist++;
   if(node){
     this.stats.cores++;
     if(this.s.craft===5)this.p.shield=Math.min(this.maxShield,this.p.shield+20)
   }
   if(!this.trial&&!boss&&(node&&!this.salvage||!this.boss&&this.stats.kill%7===0))this.drop(e);
   this.s.energy=Math.min(100,this.s.energy);
   this.addEnergy(e.type==='mine'?2:node?13:4.2);
   this.p.reload=Math.max(0,this.p.reload-.2*this.mod('recycle'));
   if(this.stats.kill%5===0&&this.mod('repair'))this.heal(5*this.mod('repair'));
   this.emit('boom',{x:e.x,y:e.y,scale:boss?1.86:node?1:e.wide*4.26});
   this.sound(boss?'crash':'boom',e.x,boss?1.67:node?1.2:.81);
   this.popup(e.x,e.y-.035,'+'+pts,this.combo>=8?amber:'#fff',boss||node);
   if(this.combo%10===0)this.sound('combo');
   if(node&&!this.protected()&&this.boss&&!this.boss.dead){this.log('护盾瓦解   /   集火中央核心',cyan);this.sound('break')}
   if(boss){
     this.stats.boss++;this.purge();
     if(this.stats.damage===this.checkpoint.stats.damage)this.stats.clean++;
     if(this.rush){
        const bonus=this.score(Math.max(0,Math.ceil(65-(this.stats.time-this.checkpoint.stats.time))*58));
        if(bonus)this.log('速破奖励  +'+bonus,amber,2.45)
     }
     this.lance=null;this.pickups=[];
     for(let alien of this.enemies)if(!alien.dead){this.emit('boom',{x:alien.x,y:alien.y,scale:.51});alien.dead=true}
     this.missiles=[];this.beam=null;this.p.boost=0;
     this.enter('explode');this.hitslow=.52;this.lastBurst=-1
   }
 }
 splash(center,amt,radius,source='aoe'){
   for(let e of this.candidates())if(e!==center&&this.distance(e,center)<radius+e.r)this.hurtEnemy(e,amt,false,source)
 }
 // Supply capsules descend into the flight corridor. They reward moving out
 // of a safe corner, but can be ignored without halting the next wave.
 drop(e){
   const kind=this.s.armor<this.hpMax*.46?0:((this.s.seed+this.stats.kill+this.s.stage+this.s.wave)%3);
   this.salvage++;
   let x=clamp(e.x,.16,.84);
   this.pickups.push({id:this.uid(),x,y:e.y,sx:x,age:0,kind})
 }
 supplies(dt){
   for(let o of this.pickups){
     o.age+=dt;o.x=o.sx+.035*Math.sin(o.age*2.7);o.y+=dt*.161;
     if(o.age>.16&&this.distance(o,this.p)<.109){
       const p=this.p;
       o.dead=true;this.stats.pickups++;
       let msg='装甲修复',color=green;
       if(o.kind===0){
         this.s.armor=Math.min(this.hpMax,this.s.armor+18);
         p.shield=Math.min(this.maxShield,p.shield+20)
       }else if(o.kind===1){
         p.reload=0;this.addEnergy(22);color=cyan;msg='装填完成'
       }else{
         p.frenzy=6;color=amber;msg='火力强化 6s'
       }
       this.score(160);this.sound('gate',o.x);this.popup(o.x,o.y-.07,msg,color,true);
       this.emit('supply',{x:o.x,y:o.y,color})
     }
   }
   this.pickups=this.pickups.filter(o=>!o.dead&&o.y<.919)
 }
 crossfire(dt){
   if(this.s.difficulty!==3||!this.candidates().length)return;
   this.incursion-=dt;if(this.incursion>0)return;
   this.incursion=this.boss?8.5:7.2;
   const side=this.p.x>.5?1:-1,x=this.p.x,y=this.p.y;
   let source={x:side===1?.975:.025,y:.274};
   for(let i=-1;i<=1;i++)this.hazard(source,'bomb',clamp(x+i*.226/this.aspect,.058,.942),y,.086,1.6+.3*i*side,.3,17);
   this.log('侧翼轰炸   /   上下机动',pink,1.41)
 }
 shoot(){
   const p=this.p,e=this.target&&!this.target.dead?this.target:null,k=this.s.gun;
   this.stats.shots++;
   let tx=e?.x??this.aim.x,ty=e?.y??this.aim.y;
   const side=this.stats.shots%2?1:-1;
   const perfect=e&&(!this.manual||this.distance(e,this.aim)<e.r*.61);
   const crit=e&&this.random()<.07+this.mod('crit')*.17+(perfect&&this.s.craft===1?.17:0);
   if(p.focusId!==e?.id){p.focus=0;p.hits=0;p.focusId=e?.id||0}
   if(e)p.hits++;
   const empowered=k===0&&e&&p.hits%5===0;
   let damage=this.power*(crit?2:1)*(empowered?2:1);
   if(e&&this.s.craft===5&&['boss','shield'].includes(e.type))damage*=1.25;
   if(k===5){
     damage*=1+p.focus;
     this.lance={x:p.x,y:p.y,tx,ty,power:p.focus,until:this.t+.109}
   }else if(k===4)this.emit('link',{x:p.x,y:p.y,tx,ty,arc:true});
   else this.emit('shot',{x:p.x,y:p.y,side,tx,ty,hit:!!e,gun:k,crit,empowered});
   this.sound('gun'+k,p.x);
   p.heat=.065;
   if(k===3){
     // The central cone has a guaranteed hit under lock. Outer pellets take
     // separate targets, so the spread matters when aiming manually as well.
     if(e)damage*=1+.75*clamp((.79-this.distance(p,e))/.59);
     const a=Math.atan2(ty-p.y,(tx-p.x)*this.aspect),range=Math.max(.49,Math.hypot((tx-p.x)*this.aspect,ty-p.y));
     const nearby=new Set([e]);
     for(let j of [-1,1,-2,2]){
       const an=a+j*.142;
       const hit=this.candidates().find(t=>{
         if(nearby.has(t))return false;
         const dx=(t.x-p.x)*this.aspect,dy=t.y-p.y;
         const along=dx*Math.cos(an)+dy*Math.sin(an);
         return along>.05&&along<range+.195&&Math.abs(dy*Math.cos(an)-dx*Math.sin(an))<t.r+.034
       });
       this.emit('shot',{x:p.x,y:p.y,side,tx:hit?.x??tx+range*(Math.cos(an)-Math.cos(a))/this.aspect,ty:hit?.y??ty+range*(Math.sin(an)-Math.sin(a)),hit:!!hit,gun:k});
       if(hit){nearby.add(hit);this.hurtEnemy(hit,damage*.47,false,'aoe')}
     }
   }
   if(!e)return;
   this.hurtEnemy(e,damage,crit||empowered);
   if(k===2){
     this.splash(e,damage*.55,.203);
     this.emit('shock',{x:e.x,y:e.y,scale:.096,gold:true})
   }else if(k===4){
     const used=new Set([e]);
     let last=e;
     for(const ratio of [.75,.5,.35]){
       let adj=this.candidates().filter(a=>!used.has(a)&&this.distance(a,last)<.565)
          .sort((a,b)=>this.distance(a,last)-this.distance(b,last))[0];
       if(!adj)break;
       this.emit('link',{x:last.x,y:last.y,tx:adj.x,ty:adj.y,arc:true});
       this.hurtEnemy(adj,damage*ratio,false,'chain');last=adj;used.add(adj)
     }
   }
   if(this.mod('prism')){
     const adj=this.candidates().filter(a=>a!==e).sort((a,b)=>this.distance(a,e)-this.distance(b,e))[0];
     if(adj){
       this.emit('link',{x:e.x,y:e.y,tx:adj.x,ty:adj.y});this.hurtEnemy(adj,damage*.38*this.mod('prism'),false,'chain')
     }
   }
 }
 wingman(i){
   if(i===2)return {x:this.p.x+.052*Math.sin(this.t*2)/this.aspect,y:this.p.y-.112+.009*Math.cos(this.t*3.3)};
   const side=i===0?-1:1;
   return {x:this.p.x+side*(.139+Math.sin(this.t*2.8)*.009)/this.aspect,y:this.p.y+.009+.025*Math.cos(this.t*3.25+side)}
 }
 volley(n,free=false){
   let targets=this.candidates().sort((a,b)=>(a===this.target?-2:this.priority(a))-(b===this.target?-2:this.priority(b)));
   if(!free&&this.s.payload===2){
     if(!targets.length&&!this.bullets.length&&!this.hazards.length)return false;
     this.p.reload=this.reloadTime;this.staticTime=1.8;
     this.purge();this.sound('emp',this.p.x);this.emit('emp',{x:this.p.x,y:this.p.y});
     for(const e of targets){
       const power=n*19*(1+this.mod('heat')*.4)*this.damageScale;
       this.emit('link',{x:this.p.x,y:this.p.y,tx:e.x,ty:e.y});
       this.hurtEnemy(e,power,false,'emp')
     }
     return true
   }
   if(!targets.length)return false;
   const siege=!free&&this.s.payload===1;
   for(let i=0;i<(siege?1:n);i++){
     const p=this.p;
     const side=i%2?1:-1;
     const target=targets[i%targets.length];
     let x=p.x+.033*side/this.aspect,y=p.y+.001;
     this.missiles.push({id:this.uid(),x,y,sx:x,sy:y,tx:target.x,ty:target.y,to:target.id,
       side,i,siege,units:siege?n:1,bend:siege?.076:(.128+this.random()*.188)*side,hump:siege?-.102:this.random()*.276-.125,
       age:-.058*i,duration:siege?.694:.51+.043*(i%4),track:[]})
   }
   this.sound(siege?'torpedo':'missile',this.p.x);
   if(!free)this.p.reload=this.reloadTime;
   return true
 }
 updateMissiles(dt){
   for(let m of this.missiles){
     m.age+=dt;if(m.age<0)continue;
     let e=this.enemies.find(e=>e.id===m.to&&!e.dead);
     if(!e){
       let live=this.candidates();
       if(live.length){e=live[m.i%live.length];m.to=e.id}
     }
     if(e){m.tx=e.x;m.ty=e.y}
     let u=clamp(m.age/m.duration),a=u*u*(2-u);
     m.track.push([m.x,m.y]);if(m.track.length>14)m.track.shift();
     m.x=mix(m.sx,m.tx,a)+Math.sin(Math.PI*u)*m.bend*(1-u*.49)/this.aspect;
     m.y=mix(m.sy,m.ty,a)+Math.sin(Math.PI*u)*m.hump;
     if(u>=1){
       m.dead=true;
       const power=(m.siege?46:38)*m.units*(1+this.mod('heat')*.4)*this.damageScale;
       this.emit('boom',{x:m.x,y:m.y,scale:m.siege?.92:.36});this.sound('boom',m.x,m.siege?1.2:.398);
       this.hurtEnemy(e,power,false,m.siege?'torpedo':'missile');
       if(m.siege){
         this.emit('shock',{x:m.x,y:m.y,scale:.261,gold:true});
         if(e)this.splash(e,power*.43,.273,'torpedo')
       }else if(e&&this.mod('heat'))this.splash(e,power*.42,.163,'missile')
     }
   }
   this.missiles=this.missiles.filter(m=>!m.dead)
 }
 weapons(dt,input){
   let p=this.p;
   if(input.burst&&this.s.energy>=100&&!this.boost){
     if(this.active.nova)this.heal(18);
     this.s.energy=0;p.boost=this.burstTime;this.stats.ult++;p.pulse=0;
     this.purge();this.emit('charge',{x:p.x,y:p.y});this.sound('burst');
   }
   if(input.missile&&p.reload<=0)this.volley(this.rack);
   this.updateMissiles(dt);
   if(this.state!=='fight')return;
   const firing=(input.fire||this.settings.auto)&&(!this.settings.auto||input.fire||this.target);
   if(!firing||this.boost||this.target?.id!==p.focusId){p.focus=p.hits=p.focusId=0;this.lance=null}
   if(this.boost){
     let e=this.target&&!this.target.dead?this.target:this.candidates().sort((a,b)=>this.priority(a)-this.priority(b))[0];
     this.beam={x:p.x,y:p.y,tx:e?.x??this.aim.x,ty:e?.y??this.aim.y,t:this.burstTime-p.boost};
     if(e){
       let dmg=261*dt*(1+.45*this.mod('blaze'))*this.damageScale;
       this.hurtEnemy(e,dmg,false,'sun');
       if(this.mod('blaze'))this.splash(e,dmg*.41,.336);
       if(p.pulse<=0){p.pulse=.06;this.emit('spark',{x:e.x,y:e.y,color:'#ffb13f',power:1.4})}
     }
   }else{
     this.beam=null;
     if(firing&&this.s.gun===5&&this.target&&this.target.id===p.focusId)p.focus=clamp(p.focus+dt/1.5);
     if(firing&&p.cannon<=0){
       this.shoot();p.cannon+=1/(this.gun.rate*(1+.2*this.mod('cycle')))
     }else if(!input.fire&&!this.settings.auto)p.cannon=Math.max(0,p.cannon)
   }
   if(p.wingTime<=0&&this.wingCount){
     for(let i=0;i<this.wingCount;i++){
       const from=this.wingman(i),target=this.candidates().sort((a,b)=>this.priority(a)-this.priority(b))[0];
       if(target){
         this.emit('shot',{...from,side:0,gun:1,tx:target.x,ty:target.y,hit:true,drone:true});
         this.hurtEnemy(target,7.6*this.damageScale*(this.active.echo?1.6:1),false,'assist');
       }
     }
     p.wingTime=.305
   }
 }
 beginClear(){
   if(this.state!=='fight')return;
   this.enter('clear');this.sound('wave');this.purge();this.p.boost=0;this.beam=null;
   this.missiles=[];this.target=null;this.pickups=[];this.lance=null;
 }
 beginFlight(){
   this.enter('gates');this.sound('launch');
   const dir=this.supply()<.5?-1:1;
   const path=[
     [[-.17,.61],[.028,.466],[.204,.624],[-.035,.762],[-.22,.502]],
     [[.21,.65],[.047,.779],[-.174,.527],[-.059,.413],[.197,.684]],
     [[-.205,.467],[.091,.706],[.232,.465],[-.085,.652],[-.238,.439]]
   ][this.level];
   this.gates=path.map(([x,y],i)=>({id:this.uid(),target:.5+x*dir,alt:y,pass:2.26+1.58*i,age:0,x:.5,y:.45,r:.1,t:0,entered:false,win:false}));
 }
 gatesTick(dt){
   let all=true;
   for(let g of this.gates){
     let time=this.ft-g.pass;
     g.t=1+time/2.34;g.age+=dt;
     g.x=mix(.5,g.target,clamp(g.t));g.y=mix(.435,g.alt,clamp(g.t));
     g.r=.035+.137*clamp(g.t)**1.67+Math.max(time,0)*.89;
     if(time>=-.102&&!g.entered&&time<=.169&&this.distance(g,this.p)<=.171){
       g.entered=g.win=true;this.stats.ring++;
       let pts=this.score(350);this.addEnergy(8);this.s.armor=Math.min(this.hpMax,this.s.armor+5);
       this.popup(g.target,g.alt-.11,'穿环  +'+pts,amber,true);this.sound('gate',g.x);
       this.emit('gate',{x:g.x,y:g.y})
     }
     if(time<.169)all=false;
     if(time>.169&&!g.entered)g.entered=true;
   }
   if(all&&this.ft>this.gates[this.gates.length-1].pass+.73){this.gates=[];this.toChoice()}
 }
 offer(exclude=[]){
    let valid=Object.keys(chips).filter(id=>chips[id].cap!==999&&this.mod(id)<chips[id].cap);
    let pool=valid.filter(id=>!exclude.includes(id));
    if(pool.length<3)pool=valid;
    let set=shuffle(pool,this.supply);
    if(this.s.armor<this.hpMax*.387){
      let safety=set.find(id=>['repair','armor','reactor'].includes(id));if(safety)set=[safety,...set.filter(id=>id!==safety)]
    }else if(this.s.wave===3){
      let rare=set.find(id=>chips[id].rare);if(rare)set=[rare,...set.filter(id=>id!==rare)]
    }
    let first=[],rest=[];
    for(let id of set){
      if(!first.some(a=>chips[a].cat===chips[id].cat))first.push(id);else rest.push(id)
    }
    this.choices=[...first,...rest,'cache','focus','over'].slice(0,3)
 }
 reroll(){
    if(this.state!=='choice'||!this.s.rerolls)return false;
    this.s.rerolls--;this.offer(this.choices);this.sound('select');return true
 }
 toChoice(){
    this.enter('choice');this.sound('reward');this.offer();this.purge()
 }
 choose(index){
    const key=this.choices?.[index];
    if(this.state!=='choice'||!key)return false;
    this.s.modules[key]=this.mod(key)+1;
    this.rebuild();
    if(key==='repair')this.s.armor+=30;
    if(key==='armor')this.s.armor+=35;
    if(key==='cache'){this.s.armor=this.hpMax;this.s.score+=3000}
    if(key==='over'){this.s.energy=100;this.s.score+=2000}
    if(this.s.wave===3){
      this.s.wave=this.rush?3:0;this.s.stage++;
      this.s.armor+=27;this.s.rerolls=Math.min(4,this.s.rerolls+2);this.s.energy=Math.min(this.s.energy+18,100);
    }else{
      this.s.wave++;this.s.armor+=6;
    }
    this.combo=0;this.streak=0;
    this.s.armor=Math.min(this.s.armor,this.hpMax);
    this.choices=null;this.initWave();
    return true
 }
 end(ok){
    if(ok)this.stats.clear=1;
    this.enter(ok?'victory':'loss');this.sound(ok?'victory':'loss');
    this.emit('finished',{won:ok,medals:awards(this.s)});
 }
 // A reproducible range flight tests crowd damage first, then sustained fire.
 // It never reads or writes the mission checkpoint or lifetime statistics.
 range(dt){
   this.elapsed=Math.min(30,this.elapsed+dt);
   if(this.elapsed>29.9999){
     this.elapsed=30;this.s.score=Math.round(this.totalDamage);
     this.end(true);return
   }
   if(this.elapsed<18){
     this.formationClock-=dt;
     if(this.formationClock<=0){
       const slots=[.5,.34,.66,.192,.808];
       for(let i=0;i<slots.length;i++){
         if(this.enemies.some(e=>!e.dead&&e.slot===i))continue;
         this.spawn(i===0?'bomber':'scout',slots[i],i===0?.26:i<3?.334:.394,i%2?-1:1,i*1.62,{slot:i,attack:Infinity})
       }
       this.formationClock=1.32
     }
   }else if(this.trialPhase===0){
     this.trialPhase=1;
     this.enemies=[];this.missiles=[];this.purge();this.target=null;
     this.spawn('bomber',.5,.288,0,0,{hp:1e6,max:1e6,wide:.342,r:.119,attack:Infinity});
     this.log('重装靶机   /   持续集火测试',cyan,2.8);
     this.p.reload=0;this.sound('ready')
   }
 }
 step(dt,input={}){
   if(this.stopped)return;
   dt=Math.min(.05,Math.max(.00001,dt));
   let p=this.p;
   this.t+=dt;this.ft+=dt;this.stats.time+=dt;
   this.hitslow=Math.max(0,this.hitslow-dt);this.alerts-=dt;this.eventCD-=dt;
   this.staticTime=Math.max(0,this.staticTime-dt);
   const world=dt*(this.hitslow>0?.32:this.boost?.516:1)*(this.staticTime>0?.45:1);
   for(let key of ['noHeal','inv','roll','rollCD','blink','reload','boost','flash','pulse','wingTime','heat','ambush','frenzy'])p[key]=Math.max(0,p[key]-dt);
   p.cannon=Math.max(-dt,p.cannon-dt);
   if(this.state==='fall'){
     if(this.ft>1.44)this.end(false);
     return
   }
   if(this.state==='intro'||this.state==='bossin'){
     this.move(dt,input);
     if(this.boss)this.moveBoss(dt,clamp(this.ft/this.introTime));
     if(this.ft>=this.introTime||input.skip){
       if(this.boss){this.moveBoss(0,1);this.log('先摧毁两侧的护盾核心',amber,2.8)}
       this.enter('fight');this.sound('engage')
     }
     this.acquire(input);return
   }
   if(this.state==='clear'){
     if(this.ft>1.26){
       if(this.s.wave===1)this.beginFlight();
       else this.toChoice()
     }
     return
   }
   if(this.state==='gates'){this.move(dt,input);this.gatesTick(dt);return}
   if(this.state==='explode'){
     let i=Math.floor(this.ft*5.42),b=this.boss;
     if(i!==this.lastBurst&&this.ft<1.8){
       this.lastBurst=i;
       this.emit('boom',{x:b.x+(this.random()-.5)*b.wide*.81/this.aspect,y:b.y+(this.random()-.5)*.18,scale:.54+this.random()*.66});
       this.sound('boom',b.x,.69)
     }
     if(this.ft>1.8&&this.lastBurst!==-2){
       this.lastBurst=-2;this.emit('boom',{x:b.x,y:b.y,scale:2.23});this.sound('crash')
     }
     if(this.ft>3.37){
       if(this.drill||(this.level===2&&this.s.mode!==1))this.end(true);
       else this.toChoice()
     }
     return
   }
   if(this.trial){
     this.range(dt);if(this.stopped)return
   }
   this.waveTime+=world;
   this.streak-=world;if(this.streak<0)this.combo=0;
   while(this.plan.length&&this.plan[0].time<=this.waveTime&&this.enemies.length<12){
     let a=this.plan.shift();this.spawn(a.type,a.x,a.y,a.side,a.phase)
   }
   this.move(dt,input);
   if(this.boss)this.moveBoss(world);
   for(let e of this.enemies){
     if(e.dead)continue;
     e.age+=world;e.attack-=world;e.recoil=Math.max(0,e.recoil-dt);e.flash=Math.max(0,e.flash-dt);
     this.moveEnemy(e,world);
     if(this.state!=='fight')return;
     if(e.type!=='mine'&&e.type!=='talon'&&e.type!=='shield')this.hostile(e)
   }
   this.acquire(input);
   this.weapons(dt,input);
   if(this.state!=='fight')return;
   this.supplies(dt);this.crossfire(world);
   this.processThreats(world);
   this.enemies=this.enemies.filter(e=>!e.dead);
   if(this.state!=='fight')return;
   if(this.trial)return;
   if(!this.enemies.length){
     this.quiet+=dt;
     if(this.plan.length){
       if(this.plan[0].time-this.waveTime>.74)this.waveTime=this.plan[0].time-.74
     }else if(this.quiet>.54)this.beginClear()
   }else this.quiet=0
 }
}
