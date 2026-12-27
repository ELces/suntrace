import {View} from './scene.js';
import {AirSpace} from './air.js';
import {Effects} from './effects.js';
import {Sound} from './sound.js';
import {FlightControls} from './controls.js';
import {authorLinks,bindAuthorLinks} from './author.js';
import {home} from './home.js';
import {bars,mark,ico} from './icons.js';
import {invitation,share} from './share.js';
import * as ui from './screens.js';
import {craft,profile,persist,defaults} from './catalog.js';
import {awards,medals,unlock} from './modules.js';
import {Battle} from './battle.js';
import {clamp,mix,damp,smooth,pad} from './math.js';

if(typeof globalThis.structuredClone!=='function')globalThis.structuredClone=obj=>JSON.parse(JSON.stringify(obj));
const root=document.getElementById('game'), layer=document.getElementById('ui');
const orientation=document.createElement('div');
orientation.className='rotate';
orientation.innerHTML='<div class="portmark">'+mark+'曙光联队 <span>SQUADRON 07</span></div>'+
  '<div class="porttitle"><b>逐日航线</b><div>'+bars+' SUNTRACE</div></div>'+
  '<div class="portfoot"><div class="portHint"><i class="device"></i>横放手机，进入驾驶舱</div>'+
  '<button id="turn" class="action primary">切换横屏'+ico('next')+'</button><p>已锁定竖屏时可直接点击切换</p>'+authorLinks()+'</div>';
document.body.append(orientation);
bindAuthorLinks();
const status=document.createElement('div');status.className='status';root.append(status);
const temp=document.getElementById('boot');
const orbitStart=()=>({yaw:-1.294,pitch:.325,roll:-.36});

class Simulator{
 constructor(){
    this.p=profile();this.sound=new Sound(this.p.options);
    this.screen='home';this.stack=[];this.b=null;this.awarded=[];this.record=false;
    this.view=new View(document.getElementById('gl'));
    this.fx=new Effects(document.getElementById('fx'),this.view);
    this.air=new AirSpace(this.view);
    this.controls=new FlightControls(this,root);
    this.accum=0;this.last=0;this.frames=0;this.ratio=1;
    this.timer=0;this.startTime=0;this.swap=0;this.zoom=0;this.orbit=orbitStart();this.mx=0;this.my=0;
    this.helpTab=this.controls.touch?2:0;this.quiet=false;this.navigation=0;this.disabled=false;
    this.setCraft();this.resize();this.show('home');
    this.checkLink();
    this.bind();this.onFrame=now=>this.refresh(now);requestAnimationFrame(this.onFrame);
    const fonts=Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3200))]);
    Promise.all([this.view.ready,fonts]).then(()=>{
      requestAnimationFrame(()=>{temp.classList.add('gone');setTimeout(()=>temp.remove(),360)});
      // Later skies are requested when a route is opened or a sortie starts.
    }).catch(()=>{
      this.disabled=true;temp.remove();
      layer.innerHTML='<div class="modal error"><h2>未能载入云海</h2><p>请检查网络连接后重试，飞行档案会保留。</p><button class="action primary">重新载入</button></div>';
      layer.querySelector('button').onclick=()=>location.reload()
    })
 }
 get flying(){return this.screen==='play'&&!!this.b}
 get stopped(){return !!this.b&&this.screen!=='play'}
 persist(){
   if(!persist(this.p)&&!this.storageWarned){this.storageWarned=true;this.tip('浏览器存储不可用，本次进度仅在窗口中保留。')}
 }
 tip(text){status.innerHTML=ui.toast(text);clearTimeout(this.tipT);this.tipT=setTimeout(()=>status.innerHTML='',2600)}
 setCraft(){
    const i=this.p.craft;this.view.setCraft(i,this.p.paints[i]);this.view.hero.visible=true
 }
 changeCraft(d){
   this.p.craft=(this.p.craft+d+3)%3;this.setCraft();this.orbit=orbitStart();this.swap=.42;this.persist();this.render(true);
 }
 resize(){
   if(innerWidth<1||innerHeight<1)return;
   if(innerWidth/innerHeight>1.13)this.sideways=false;
   this.portrait=innerWidth/innerHeight<=1.13&&!this.sideways;
   document.documentElement.classList.toggle('sideways',!!this.sideways);
   document.documentElement.classList.toggle('portrait',!!this.portrait);
   const w=this.sideways?innerHeight:innerWidth,h=this.sideways?innerWidth:innerHeight;
   if(this.portrait)this.controls.reset();
   root.inert=this.portrait;
   orientation.inert=!this.portrait;
   orientation.classList.toggle('returning',!!this.b&&this.b.state!=='victory');
   const q=this.p.options.quality;
   const max=[.97,2.19,4.15][q]*1e6;
   const dpr=window.devicePixelRatio||1;
   this.ratio=Math.min(Math.sqrt(max/(w*h)),q===0?.9:q===1?Math.min(dpr,1.5):Math.min(2,Math.max(1.32,dpr)));
   this.view.resize(w,h,this.ratio);
   this.fx.resize(w,h,clamp(dpr,1,2));
   if(this.b)this.b.setAspect(w/h);
   this.still=true;
   if(this.portrait&&this.flying)this.pause()
 }
 checkLink(){
   const request=invitation(location.hash);
   if(!request||this.screen!=='home')return;
   this.rival=request;
   this.view.setCraft(request.craft,this.p.paints[request.craft]);
   this.show('duel',true)
 }
 closeLink(){
   try{history.replaceState(null,'',location.pathname+location.search)}catch{}
   this.rival=null;this.setCraft()
 }
 bind(){
   document.getElementById('turn').addEventListener('click',()=>{
     this.sideways=true;this.sound.unlock();this.sound.play('switch');this.resize()
   });
   window.addEventListener('hashchange',()=>this.checkLink());
   window.addEventListener('resize',()=>this.resize());
   window.addEventListener('pagehide',()=>{if(this.flying)this.save()});
   document.addEventListener('fullscreenchange',()=>{if(!this.flying)this.render(true);this.resize()});
   root.addEventListener('dblclick',e=>{if(this.screen==='hangar'&&e.target.id==='inspect')this.orbit=orbitStart()});
   layer.addEventListener('pointerover',e=>{
     const button=e.target.closest('button');
     if(button&&!button.contains(e.relatedTarget)&&!button.disabled&&e.pointerType==='mouse')this.sound.play('hover');
   });
   layer.addEventListener('click',e=>{
     const btn=e.target.closest('button[data-act]');if(!btn||btn.disabled||this.disabled)return;
     this.sound.unlock();this.act(btn.dataset.act)
   });
   layer.addEventListener('input',e=>{
     const r=e.target;if(!r.dataset.key)return;
     const value=Number(r.value);
     this.p.options[r.dataset.key]=value/100;
     r.nextElementSibling.textContent=value;r.style.setProperty('--val',value+'%');
     this.sound.mix();this.persist()
   });
   root.querySelector('#gl').addEventListener('webglcontextlost',e=>{
     e.preventDefault();this.disabled=true;this.suspend();this.tip('显卡连接中断，恢复后将重新载入。')
   });
   root.querySelector('#gl').addEventListener('webglcontextrestored',()=>location.reload());
 }
 render(quick=false){
   let s=this.screen,p=this.p,b=this.b;
   let content='';
   if(s==='home')content=home(p);
   if(s==='duel')content=ui.duel(this.rival);
   if(s==='hangar')content=ui.hangar(p);
   if(s==='routes')content=ui.routes(p);
   if(s==='records')content=ui.records(p);
   if(s==='settings')content=ui.settings(p);
   if(s==='help')content=ui.help(this.helpTab);
   if(s==='pause')content=ui.paused(b);
   if(s==='confirm')content=ui.confirmDialog(this.ask);
   if(s==='choice')content=ui.choice(b);
   if(s==='summary')content=ui.summary(b,this.awarded,this.record);
   layer.innerHTML=content;
   root.classList.toggle('playing',s==='play');
   root.classList.toggle('reduced',!!p.options.reduce);
   if(quick)layer.firstElementChild?.classList.remove('enter');
   for(let img of layer.querySelectorAll('[data-img]')){
      const url=RAW[img.dataset.img];
      if(url)img.style.backgroundImage='url("'+url+'")'
   }
 }
 show(next,mem=false){
   if(mem)this.stack.push(this.screen);
   if(next==='home')this.stack=[];
   this.controls?.reset();this.screen=next;this.timer=0;this.render();
   if(this.flying){
     this.sound.switchTo(this.b.s.wave===3?'danger':'flight',1);
     this.startTime=performance.now();this.accum=0
   }else{
     this.sound.throttle(0);
     this.sound.switchTo(this.b&&this.screen!=='summary'?(this.b.s.wave===3?'danger':'flight'):'theme',next==='pause'||next==='settings'||next==='help'?.54:next==='choice'?.714:1)
   }
   this.still=true
 }
 back(){
   if(this.screen==='pause'){this.unpause();return}
   if(this.screen==='choice'){this.pause();return}
   if(this.screen==='summary'){this.home();return}
   if(this.screen==='home')return;
   if(this.screen==='duel')this.closeLink();
   let next=this.stack.pop()||'home';
   if(next==='home'&&this.b){this.home();return}
   this.show(next)
 }
 matches(){
   const s=this.p.save;
   return s&&s.craft===this.p.craft&&s.mode===this.p.mode&&s.difficulty===this.p.difficulty
 }
 start(saved=null,challenge=null){
   let p=this.p;
   if(saved&&!challenge){
     p.craft=saved.craft;p.difficulty=saved.difficulty;p.mode=saved.mode
   }
   if(!saved)p.runCount++;
   this.awarded=[];this.stack=[];this.record=false;
   const cfg=challenge||p;
   this.view.setCraft(cfg.craft,p.paints[cfg.craft]);this.view.hero.visible=true;
   this.air.clear();this.fx.clear();this.disabled=false;
   this.b=new Battle({craft:cfg.craft,mode:cfg.mode,difficulty:cfg.difficulty,settings:p.options,seed:challenge?.seed},saved);
   this.b.challenge=challenge;
   this.b.setAspect(this.view.aspect);this.logged={...this.b.stats};
   if(this.b.level===0)this.view.loadSky(1);
   if(this.b.level===1)this.view.loadSky(2);
   this.view.setLevel(this.b.level);this.boot=0;this.swap=0;
   this.save();this.show('play')
 }
 unlocks(){
   const p=this.p,b=this.b;
   for(let k of awards(b.s)){
     if(!p.badges.includes(k)){p.badges.push(k);this.awarded.push(k)}
   }
 }
 // Lifetime totals include failed attempts. The playable checkpoint stays at the wave start.
 save(){
   const b=this.b,p=this.p,s=b.s;
   const prev=this.logged;this.logged={...s.stats};
   for(const key of ['kill','dodge','time','boss','clear','ring']){
      p.totals[key]+=Math.max(0,s.stats[key]-(prev?.[key]||0))
   }
   p.totals.combo=Math.max(p.totals.combo,b.stats.combo);
   this.unlocks();if(!b.challenge)p.save=structuredClone(b.checkpoint);this.persist()
 }
 finish(){
   const b=this.b,p=this.p,s=b.s,win=b.state==='victory';
   const now=new Date();
   this.save();
   if(win){
     if(!b.challenge)p.save=null;
     this.air.clear();this.fx.clear();this.view.setLevel(0);this.view.hero.visible=true;root.style.transform='';
   }
   this.record=s.score>p.best[s.mode];p.best[s.mode]=Math.max(p.best[s.mode],s.score);
   const row={date:pad(now.getMonth()+1)+' / '+pad(now.getDate()),seed:s.seed,mode:s.mode,craft:s.craft,win,score:s.score,difficulty:s.difficulty,stage:s.stage};
   p.recent=p.recent.filter(a=>a.seed!==s.seed);p.recent.unshift(row);p.recent=p.recent.slice(0,8);
   p.totals.combo=Math.max(p.totals.combo,b.stats.combo);
   this.persist();this.show('summary')
 }
 home(){
   this.b=null;this.air.clear();this.fx.clear();this.view.setLevel(0);this.setCraft();root.style.transform='';
   this.stack=[];this.show('home')
 }
 suspend(){
   if(this.flying&&!this.b.stopped)this.pause();
   this.last=0
 }
 pause(){
   if(!this.b||this.b.state==='fall'||this.screen==='summary')return;
   if(this.flying||this.screen==='choice'){
     this.save();this.sound.play('back');this.show('pause',true);root.style.transform='';
   }
 }
 unpause(){
   const last=this.stack.pop();
   this.show(last==='choice'?'choice':'play')
 }
 choose(i){
   if(this.screen!=='choice'||this.timer<.16)return;
   const b=this.b;
   if(!b.choose(i))return;
   this.fx.clear();this.air.clear();this.boot=b.s.wave===0?0:1;
   this.view.setLevel(b.level);
   if(b.level===1)this.view.loadSky(2);
   this.save();this.show('play')
 }
 act(code){
   let [name,arg]=code.split(':'),n=Number(arg),p=this.p;
   if(!['choose','reroll','back','prev','next','unpause','pause'].includes(name))this.sound.play('click');
   switch(name){
    case 'launch':if(this.matches())this.start(p.save);else this.act('new');break;
    case 'new':
     if(p.save){this.ask='overwrite';this.show('confirm',true)}
     else this.start();break;
    case 'share':share(this,null);break;
    case 'challenge':if(this.b)share(this,this.b.s);break;
    case 'accept':{
      const r=this.rival;this.closeLink();if(r)this.start(null,r);break
    }
    case 'fresh':this.start(null,this.b?.challenge||null);break;
    case 'retry':this.start(this.b.checkpoint,this.b.challenge);break;
    case 'resumeSave':if(p.save)this.start(p.save);break;
    case 'pause':this.pause();break;
    case 'unpause':this.sound.play('select');this.unpause();break;
    case 'retryAsk':this.ask='retry';this.show('confirm',true);break;
    case 'home':this.home();break;
    case 'back':this.sound.play('back');this.back();break;
    case 'prev':case 'next':this.sound.play('switch');this.changeCraft(name==='prev'?-1:1);break;
    case 'hangar':this.orbit=orbitStart();this.show('hangar',true);break;
    case 'skin':
     if(unlock[n]&&!p.badges.includes(unlock[n])){this.tip(medals.find(v=>v[0]===unlock[n])[2]);break}
     p.paints[p.craft]=n;this.setCraft();this.persist();this.render(true);break;
    case 'routes':case 'records':case 'settings':this.show(name,true);break;
    case 'help':
     if(this.screen==='help'){this.helpTab=n;this.render(true)}
     else{this.helpTab=this.controls.touch?2:this.controls.padMode?1:0;this.show('help',true)}
     break;
    case 'mode':case 'diff':p[name==='mode'?'mode':'difficulty']=n;this.persist();this.render(true);break;
    case 'quality':p.options.quality=n;this.persist();this.resize();this.render(true);break;
    case 'resetOptions':Object.assign(p.options,defaults.options);this.sound.mix();this.resize();this.persist();this.render(true);break;
    case 'mute':case 'toggle':{
       let k=name==='mute'?'mute':arg;
       p.options[k]=!p.options[k];this.sound.mix();this.persist();
       if(this.flying&&k==='auto')this.b.log('自动开火'+(p.options.auto?'已开启':'已关闭'));
       this.render(true);break
    }
    case 'fullscreen':this.toggleFull();break;
    case 'choose':this.sound.play('select');this.choose(n);break;
    case 'reroll':if(this.screen==='choice'&&this.b.reroll())this.render(true);break
   }
 }
 async toggleFull(){
   try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}
   catch{this.tip('当前窗口不支持全屏。可在浏览器中按 F11。')}
 }
 nav(k){
   const s=this.screen;
   if(k==='Escape'||k==='Backspace'){this.act('back');return}
   if(k==='KeyP'&&s==='pause'){this.act('unpause');return}
   if(k==='KeyM'){this.act('mute');return}
   if(k==='KeyR'&&s==='choice'){this.act('reroll');return}
   if(k.startsWith('Digit')&&s==='choice'){this.act('choose:'+(Number(k.slice(5))-1));return}
   const dir=k==='ArrowUp'||k==='ArrowLeft'?-1:1;
   const focus=document.activeElement;
   const btns=[...layer.querySelectorAll('button:not(:disabled),input')];
   const idx=btns.indexOf(focus);
   const rootDefault={duel:'accept',home:'launch',hangar:'back',routes:'new',pause:'unpause',help:'back',choice:'choose:0',summary:'home',confirm:'back',settings:'back',records:'back'};
   const base=btns.find(e=>e.dataset.act===rootDefault[s])||btns[0];
   let active=idx<0?base:focus;
   if(!active)return;
   if(k==='Enter'||k==='Space'){if(active.tagName!=='INPUT')active.click();return}
   if(!k.startsWith('Arrow'))return;
   if(['home','hangar'].includes(s)&&(k==='ArrowLeft'||k==='ArrowRight')){
      this.act(dir===1?'next':'prev');return
   }
   let list=btns;
   if(s==='home'&&(idx<0||active.classList.contains('navbtn')))list=btns.filter(e=>e.classList.contains('navbtn'));
   if(s==='choice'&&(k==='ArrowLeft'||k==='ArrowRight'))list=btns.filter(e=>e.classList.contains('chip'));
   let j=list.indexOf(active);
   const to=list[(j+dir+list.length)%list.length];
   if(to){to.focus({preventScroll:true});this.sound.play('hover')}
 }
 drawHome(dt){
   let v=this.view,m=this.controls,orbit=this.orbit;
   const isHangar=this.screen==='hangar'||this.stack.includes('hangar');
   let motion=this.p.options.reduce?0:1;
   this.mx=damp(this.mx,m.x*motion,4.7,dt);this.my=damp(this.my,m.y*motion,4.7,dt);
   this.zoom=damp(this.zoom,isHangar?1:0,7.14,dt);
   this.swap=Math.max(0,this.swap-dt);let swing=smooth(this.swap/.42)*motion;
   let k=this.zoom,t=v.elapsed;
   if(this.portrait){
     v.menu(dt*(motion?1:.06),{x:.516,y:.482+Math.cos(t*.75)*.013,yaw:-1.066+Math.sin(t*.37)*.118,pitch:.31+Math.sin(t*.48)*.017,roll:-.462,scale:v.type===1?1.146:1.29,portrait:true});
     this.fx.menu(dt*(motion?1:.05),0);
     return
   }
   let yaw=-1.184+Math.sin(t*.26)*.057+this.mx*.112;
   let pitch=.217+Math.sin(t*.424)*.019-this.my*.061;
   let roll=-.366+Math.sin(t*.327)*.042-this.mx*.034;
   const complete=this.screen==='summary',plane=v.type;
   let x=complete?.755:v.aspect<1.38?.709:.674;
   if(plane===1)x-=.024;
   const shrink=v.aspect<1.396?.836:v.aspect<1.61?.949:1;
   v.menu(dt*(motion?.99:.065),{mouseX:this.mx,mouseY:this.my,hangar:k,
     x:x+swing*.042+Math.sin(t*.278)*.0041,
     y:mix(.51+this.my*.014,.48,k)+Math.cos(t*.653)*.011,
     yaw:mix(yaw,orbit.yaw,k)+swing*.407,
     pitch:mix(pitch,orbit.pitch,k)+swing*.114,
     roll:mix(roll,orbit.roll,k)-swing*.274,
     scale:(complete?.778:1)*shrink*(plane===1?.914:1)*(1-swing*.248)*(1+k*.055)
   });
   this.fx.menu(dt*(motion?1:.05),k);
 }
 deliver(){
   let b=this.b;
   for(let e of b.events){
     if(e.type==='sound')this.sound.play(e.key,e.x,e.k);
     if(e.type==='tick')this.sound.play('tick',e.x,.597);
   }
   this.fx.events(b.events,b);b.events.length=0
 }
 flight(dt){
   let b=this.b;
   this.boot=Math.min(1,this.boot+dt/(this.p.options.reduce?.18:1.407));
   this.accum+=dt;
   let steps=0;
   while(this.accum>=1/60&&steps<5){
     this.accum-=1/60;steps++;
     b.step(1/60,this.controls.take(b));
     if(b.stopped)break
   }
   if(b.state!=='intro'||this.p.options.reduce)this.boot=1;
   this.air.show(b,dt,this.boot);
   this.deliver();
   this.fx.flight(dt,b,true,this.boot);
   if(this.frames%7===0)this.sound.throttle(.374+Math.hypot(b.p.vx,b.p.vy),b.boost);
   if(b.state==='choice'){this.save();this.show('choice')}
   if(b.dead||b.state==='victory')this.finish()
 }
 refresh(now){
   let dt=clamp(this.last?(now-this.last)/1000:.01666,0,.08);
   if(this.last&&this.view.renderer.software&&dt<.021&&!this.still){requestAnimationFrame(this.onFrame);return}
   this.last=now;this.frames++;this.timer+=dt;
   if(!document.hidden&&!this.disabled){
     if(!this.portrait&&!temp.isConnected)this.controls.poll(dt);
     if(this.flying){this.still=false;this.flight(dt)}
     else if(!this.b||this.b.state==='victory'){this.still=false;this.drawHome(dt)}
     else if(this.still){
       this.air.show(this.b,0,this.boot);this.fx.flight(0,this.b,false,this.boot);this.still=false;root.style.transform=''
     }else if(this.b.events.length)this.deliver()
   }
   requestAnimationFrame(this.onFrame)
 }
}
try{
 const app=new Simulator();
 if(__TEST__)window.__app=app
}catch(error){
 temp.remove();console.error(error);
 layer.innerHTML='<div class="modal error"><h2>无法启动 3D 引擎</h2><p>请在 Chrome 或 Edge 中打开游戏，并启用硬件加速。</p><button class="action primary">重新载入</button></div>';
 layer.querySelector('button').onclick=()=>location.reload()
}
