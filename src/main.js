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
import {craft,profile,persist,defaults,livery} from './catalog.js';
import {matches,loadout,daily,unlock,today} from './arsenal.js';
import {track} from './modules.js';
import {minis} from './minis.js';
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
const notice=document.createElement('div');notice.setAttribute('aria-live','polite');notice.className='awardflash';root.append(notice);
const temp=document.getElementById('boot');
const orbitStart=()=>({yaw:-1.294,pitch:.325,roll:-.36});

class Simulator{
 constructor(){
    this.p=profile();this.sound=new Sound(this.p.options);
    this.pane=0;this.preview=null;this.page=0;this.route=this.p.mode;this.awardQueue=[];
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
    this.preview=null;const i=this.p.craft;this.view.setCraft(i,this.p.paints[i],loadout(this.p));this.view.hero.visible=true
 }
 changeCraft(d){
   this.p.craft=(this.p.craft+d+craft.length)%craft.length;this.setCraft();this.orbit=orbitStart();this.swap=.42;this.persist();this.render(true);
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
   this.view.setCraft(request.craft,this.p.paints[request.craft],loadout(request));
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
   if(s==='hangar')content=ui.hangar(p,this.pane,this.preview);
   if(s==='routes'){this.openDay=today();content=ui.routes(p,this.route)}
   if(s==='records')content=ui.records(p,this.page);
   if(s==='settings')content=ui.settings(p);
   if(s==='help')content=ui.help(this.helpTab);
   if(s==='pause')content=ui.paused(b);
   if(s==='confirm')content=ui.confirmDialog(this.ask);
   if(s==='choice')content=ui.choice(b);
   if(s==='summary')content=ui.summary(b,this.awarded,this.record);
   const focus=quick&&(this.controls.padMode||document.activeElement?.matches(':focus-visible'))&&document.activeElement?.dataset?.act;
   layer.innerHTML=content;
   if(s==='hangar'||s==='routes')minis(layer);
   if(focus)Array.from(layer.querySelectorAll('[data-act]')).find(b=>b.dataset.act===focus)?.focus({preventScroll:true});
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
   if(this.screen==='summary'){if(this.b?.trial)this.act('toHangar');else this.home();return}
   if(this.screen==='home')return;
   if(this.screen==='duel')this.closeLink();
   if(this.screen==='hangar')this.setCraft();
   let next=this.stack.pop()||'home';
   if(next==='home'&&this.b){this.home();return}
   this.show(next)
 }
 matches(){
   return matches(this.p)
 }
 start(saved=null,challenge=null,trial=false){
   let p=this.p;
   if(saved&&!challenge&&saved.mode<2){
     p.craft=saved.craft;p.difficulty=saved.difficulty;p.mode=saved.mode;
     const gear=loadout(saved);
     p.guns[p.craft]=gear.gun;p.payloads[p.craft]=gear.payload
   }
   if(!saved&&!trial)p.runCount++;
   this.awarded=[];this.stack=[];this.record=false;this.awardQueue=[];notice.innerHTML='';this.noteUntil=0;
   const cfg=trial?{...p,mode:0,difficulty:1}:saved||challenge||p;
   const trialPaint=trial?this.preview:null;
   this.view.setCraft(cfg.craft,trialPaint??p.paints[cfg.craft],loadout(cfg));this.view.hero.visible=true;
   this.air.clear();this.fx.clear();this.disabled=false;
   this.b=new Battle({craft:cfg.craft,mode:cfg.mode,difficulty:cfg.difficulty,settings:trial?{...p.options,auto:true,guide:false}:p.options,trial,seed:trial?1947:challenge?.seed,...loadout(cfg)},saved);
   this.b.challenge=challenge?.score?challenge:null;
   if(trial)this.b.comparison=this.lastTrial;
   if(this.b.drill)this.view.loadSky(this.b.level);
   this.b.setAspect(this.view.aspect);this.logged={...this.b.stats};
   if(this.b.level===0&&!trial)this.view.loadSky(1);
   if(this.b.level===1)this.view.loadSky(2);
   this.view.setLevel(this.b.level);this.boot=0;this.swap=0;
   this.save();this.show('play')
 }
 unlocks(show=true){
   const got=track(this.p,this.b.s);
   this.awarded.push(...got);
   if(show)this.awardQueue.push(...got);
   return got.length
 }
 // Count only deltas from the last tick. Replaying a checkpoint cannot count
 // the kills that were already in its saved stats a second time.
 tally(flush=false){
   const b=this.b,p=this.p,s=b.s,prev=this.logged;
   if(b.trial)return;
   this.logged={...s.stats};
   const delta=k=>Math.max(0,s.stats[k]-(prev?.[k]||0));
   for(const key of ['kill','dodge','time','boss','clear','ring'])p.totals[key]+=delta(key);
   p.totals.combo=Math.max(p.totals.combo,b.stats.combo);
   p.usage.craft[s.craft]+=delta('kill');p.usage.gun[s.gun]+=delta('primary');
   p.usage.payload[s.payload]+=delta('secondary');
   if(this.unlocks()&&!flush)this.persist()
 }
 save(){
   const b=this.b;
   if(b.trial)return;
   this.tally(true);
   if(!b.temporary)this.p.save=structuredClone(b.checkpoint);
   this.persist()
 }
 finish(){
   const b=this.b,p=this.p,s=b.s,win=b.state==='victory';
   if(b.trial){
     this.lastTrial={...loadout(s),craft:s.craft,score:s.score};
     this.air.clear();this.fx.clear();this.view.setLevel(0);this.view.hero.visible=true;root.style.transform='';
     this.show('summary');return
   }
   const now=new Date();
   this.save();
   if(win){
     if(!b.temporary)p.save=null;
     this.air.clear();this.fx.clear();this.view.setLevel(0);this.view.hero.visible=true;root.style.transform='';
   }
   notice.innerHTML='';this.awardQueue=[];
   this.record=s.score>p.best[s.mode];p.best[s.mode]=Math.max(p.best[s.mode],s.score);
   if(b.drill&&s.seed===today()){
     const prev=p.dailyBest.seed===s.seed?p.dailyBest.score:0;
     this.record=s.score>prev;p.dailyBest={seed:s.seed,score:Math.max(prev,s.score)};
     if(win&&!p.dates.includes(s.seed)){p.dates.push(s.seed);this.unlocks(false)}
   }
   const row={date:pad(now.getMonth()+1)+' / '+pad(now.getDate()),seed:s.seed,mode:s.mode,craft:s.craft,win,score:s.score,difficulty:s.difficulty,stage:s.stage,...loadout(s)};
   p.recent=p.recent.filter(a=>a.seed!==s.seed||a.mode!==s.mode||b.drill);p.recent.unshift(row);p.recent=p.recent.slice(0,8);
   p.totals.combo=Math.max(p.totals.combo,b.stats.combo);
   this.persist();this.show('summary')
 }
 home(){
   notice.innerHTML='';this.awardQueue=[];this.b=null;this.air.clear();this.fx.clear();this.view.setLevel(0);this.setCraft();root.style.transform='';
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
     if(p.save&&p.mode<2){this.ask='overwrite';this.show('confirm',true)}
     else this.start();break;
    case 'share':share(this,null);break;
    case 'challenge':if(this.b)share(this,this.b.s);break;
    case 'accept':{
      const r=this.rival;this.closeLink();if(r)this.start(null,r);break
    }
    case 'trial':this.start(null,null,true);break;
    case 'toHangar':this.home();this.show('hangar',true);break;
    case 'daily':this.start(null,daily());break;
    case 'fresh':this.start(null,this.b?.challenge||this.b?.drill||null);break;
    case 'retry':if(this.b.drill)this.act('fresh');else this.start(this.b.checkpoint,this.b.challenge);break;
    case 'resumeSave':if(p.save)this.start(p.save);break;
    case 'pause':this.pause();break;
    case 'unpause':this.sound.play('select');this.unpause();break;
    case 'retryAsk':this.ask=this.b.drill?'drill':'retry';this.show('confirm',true);break;
    case 'home':this.home();break;
    case 'back':this.sound.play('back');this.back();break;
    case 'prev':case 'next':this.sound.play('switch');this.changeCraft(name==='prev'?-1:1);break;
    case 'hangar':
     this.orbit=orbitStart();this.pane=0;this.preview=null;
     this.show('hangar',true);break;
    case 'jet':this.sound.play('switch');this.changeCraft(n-p.craft);break;
    case 'pane':this.setCraft();this.pane=n;this.render(true);break;
    case 'gun':case 'payload':
     p[name==='gun'?'guns':'payloads'][p.craft]=n;
     this.setCraft();
     this.sound.play(name==='gun'?'gun'+n:['missile','torpedo','emp'][n],.5,.58);
     this.persist();this.render(true);break;
    case 'kitDefault':{
     const c=craft[p.craft];
     p.guns[p.craft]=c.gun;p.payloads[p.craft]=c.payload;p.paints[p.craft]=c.skin;
     this.setCraft();this.persist();this.render(true);break
    }
    case 'reward':
     this.orbit=orbitStart();this.pane=3;this.preview=n;this.view.setCraft(p.craft,n,loadout(p));
     this.show('hangar',true);break;
    case 'skin':
     if(unlock[n]&&!p.badges.includes(unlock[n])){
       this.preview=n;this.view.setCraft(p.craft,n,loadout(p));this.render(true);break
     }
     p.paints[p.craft]=n;this.setCraft();this.persist();this.render(true);break;
    case 'routes':this.route=p.mode;this.show(name,true);break;
    case 'logpage':this.page=n;this.render(true);break;
    case 'records':case 'settings':this.show(name,true);break;
    case 'help':
     if(this.screen==='help'){this.helpTab=n;this.render(true)}
     else{this.helpTab=this.controls.touch?2:this.controls.padMode?1:0;this.show('help',true)}
     break;
    case 'mode':
      this.route=n;
      if(n!==3){p.mode=n;this.persist()}
      if(n===3)this.view.loadSky(daily().sector);
      this.render(true);break;
    case 'diff':p.difficulty=n;this.persist();this.render(true);break;
    case 'quality':p.options.quality=n;this.persist();this.resize();this.render(true);break;
    case 'resetOptions':Object.assign(p.options,defaults.options);this.sound.mix();this.resize();this.persist();this.render(true);break;
    case 'mute':case 'toggle':{
       let k=name==='mute'?'mute':arg;
       if(this.b?.trial&&this.flying&&k==='auto'){
         this.b.settings.auto=!this.b.settings.auto;this.b.log('自动开火'+(this.b.settings.auto?'已开启':'已关闭'));break
       }
       p.options[k]=!p.options[k];
       if(this.b?.trial)this.b.settings[k]=p.options[k];
       this.sound.mix();this.persist();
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
   if(k.startsWith('Digit')&&s==='hangar'){
     const i=Number(k.slice(5))-1;
     if(i>=0&&i<4)this.act('pane:'+i);
     return
   }
   if(s==='hangar'&&(k==='KeyQ'||k==='KeyE')){this.act(k==='KeyQ'?'prev':'next');return}
   if(k.startsWith('Digit')&&s==='choice'){this.act('choose:'+(Number(k.slice(5))-1));return}
   const dir=k==='ArrowUp'||k==='ArrowLeft'?-1:1;
   const focus=document.activeElement;
   const btns=[...layer.querySelectorAll('button:not(:disabled),input')];
   const idx=btns.indexOf(focus);
   const rootDefault={duel:'accept',home:'launch',hangar:'back',routes:this.route===3?'daily':'new',pause:'unpause',help:'back',choice:'choose:0',summary:this.b?.trial?'toHangar':'home',confirm:'back',settings:'back',records:'back'};
   const base=btns.find(e=>e.dataset.act===rootDefault[s])||btns[0];
   let active=idx<0?base:focus;
   if(!active)return;
   if(k==='Enter'||k==='Space'){if(active.tagName!=='INPUT')active.click();return}
   if(!k.startsWith('Arrow'))return;
   if(s==='hangar'&&idx>=0&&(k==='ArrowLeft'||k==='ArrowRight')){
     const group=active.closest('.tabs,.gearRack,.swatches,.quickKit,.row');
     if(group){
       const choices=[...group.querySelectorAll('button')];
       choices[(choices.indexOf(active)+dir+choices.length)%choices.length]?.focus({preventScroll:true});
       this.sound.play('hover');return
     }
   }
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
     x:mix(x,.689,k)+swing*.042+Math.sin(t*.278)*.0041,
     y:mix(.51+this.my*.014,.418,k)+Math.cos(t*.653)*.011,
     yaw:mix(yaw,orbit.yaw,k)+swing*.407,
     pitch:mix(pitch,orbit.pitch,k)+swing*.114,
     roll:mix(roll,orbit.roll,k)-swing*.274,
     scale:(complete?.778:1)*shrink*([1,.914,.979,1.03,.957,.954][plane])*(1-swing*.248)*(1-k*.038)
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
   if(this.frames%18===0&&b.state==='fight')this.tally();
   if(this.noteUntil<b.t){
     const ids=this.awardQueue.splice(0,2);
     if(ids.length){
       notice.innerHTML=ids.map(id=>ui.achievement(id)).join('');
       this.noteUntil=b.t+2.86;this.sound.play('select',.5,.66)
     }else if(notice.firstChild)notice.innerHTML=''
   }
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
     if(this.screen==='routes'&&this.route===3&&this.frames%30===0&&this.openDay!==today())this.render(true);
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
