import {clamp} from './math.js';

// Buffer discrete inputs until the next simulation tick.
export class FlightControls{
 constructor(app,el){
   this.app=app;this.root=el;
   this.x=0;this.y=0;this.aim=null;this.pad=null;this.btns=[];this.time=0;this.touch=matchMedia('(pointer:coarse)').matches;
   this.reset();
   const opts={passive:false};
   window.addEventListener('keydown',e=>this.key(e,true),opts);
   window.addEventListener('keyup',e=>this.key(e,false),opts);
   el.addEventListener('pointerdown',e=>this.down(e),opts);
   el.addEventListener('pointermove',e=>this.move(e),opts);
   for(let k of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(k,e=>this.up(e),opts);
   window.addEventListener('pointerup',e=>this.up(e),opts);
   el.addEventListener('contextmenu',e=>e.preventDefault());
   window.addEventListener('blur',()=>{this.reset();this.app.suspend()});
   document.addEventListener('visibilitychange',()=>{if(document.hidden){this.reset();this.app.suspend();this.app.sound.hide()}else if(this.app.sound.ctx)this.app.sound.unlock()});
 }
 reset(){
   this.buttons=new Set();this.shot=false;this.oneShot=false;this.taps={};this.aim=null;this.stick=null;this.padMode=false;
   this.finger=null;this.drag=null;this.shortcut=false;this.lockedKeys=false;
 }
 key(e,down){
   if(e.target.closest?.("dialog")||this.app.portrait||document.getElementById('boot'))return;
   const k=e.code;
   if(!down){this.buttons.delete(k);return}
   if(e.altKey||e.metaKey||e.ctrlKey||k==='F5'||k==='F11'||k==='F12')return;
   const app=this.app;
   if(!app.flying){
     if(e.target.tagName==='INPUT'&&k.startsWith('Arrow'))return;
     if(['Enter','Space','ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Escape','KeyP','Backspace','KeyR','KeyM','KeyQ','KeyE','Digit1','Digit2','Digit3','Digit4'].includes(k)){
       e.preventDefault();if(!e.repeat){app.sound.unlock();app.nav(k)}
     }
     return
   }
   if(['KeyW','KeyS','KeyA','KeyD','KeyK','KeyJ','KeyF','KeyL','KeyE','KeyM','KeyP','Space','Escape','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','Enter','KeyH'].includes(k))e.preventDefault();
   if(this.buttons.has(k))return;
   if(e.repeat){
     if(['KeyW','KeyS','KeyA','KeyD','KeyJ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))this.buttons.add(k);
     return
   }
   app.sound.unlock();this.padMode=false;this.touch=false;
   this.buttons.add(k);
   if(['KeyP','Escape'].includes(k))app.pause();
   if(k==='KeyM')app.act('mute');
   if(k==='KeyF'){app.act('toggle:auto')}
   if(k==='KeyJ'){this.aim=null;this.lockedKeys=true;this.oneShot=true}
   if(k==='Space'||k==='ShiftLeft'||k==='ShiftRight')this.taps.roll=true;
   if(k==='KeyK')this.taps.missile=true;
   if(k==='KeyE'||k==='KeyL')this.taps.burst=true;
   if(k==='Enter')this.taps.skip=true;
 }
 pos(e){
   let x=clamp(e.clientX/innerWidth),y=clamp(e.clientY/innerHeight);
   return this.app.sideways?{x:y,y:1-x}:{x,y}
 }
 down(e){
   let app=this.app,p=this.pos(e);
   app.sound.unlock();
   if(app.screen==='hangar'&&e.target.id==='inspect'){
      e.preventDefault();this.drag={id:e.pointerId,x:p.x,y:p.y,yaw:app.orbit.yaw,pitch:app.orbit.pitch};
      e.target.setPointerCapture(e.pointerId);return
   }
   if(!app.flying)return;
   if(e.target.closest('button'))return;
   e.preventDefault();
   this.touch=e.pointerType==='touch'||e.pointerType==='pen';
   this.padMode=false;this.lockedKeys=false;
   let w=app.fx.w;if(p.x*w>w-96&&p.y*900<103){app.pause();return}
   if(this.touch){
      let gap=w<1280?103:121,sx=w-(w<1280?68:88),i=Math.round((sx-p.x*w)/gap);
      if(i>=0&&i<=2&&p.y*900>721&&Math.abs(sx-p.x*w-i*gap)<gap*.54){
        this.taps[['missile','roll','burst'][i]]=true;return
      }
      if(p.x<.48&&!this.stick){
        this.stick={...p,dx:0,dy:0,id:e.pointerId}
      }else{
        this.finger=e.pointerId;this.aim={x:p.x,y:Math.max(0,p.y-.062)};this.oneShot=true;
      }
   }else{
      this.aim=p;
      if(e.button===0){this.shot=true;this.oneShot=true}
      if(e.button===2)this.taps.missile=true;
      if(e.button===1)this.taps.roll=true
   }
   try{this.root.setPointerCapture(e.pointerId)}catch{}
 }
 move(e){
   const p=this.pos(e),app=this.app;
   if(e.pointerType==='mouse'){this.x=p.x-.5;this.y=p.y-.5}
   if(this.drag?.id===e.pointerId){
     const d=this.drag;
     app.orbit.yaw=d.yaw+(p.x-d.x)*6.28;
     app.orbit.pitch=clamp(d.pitch-(p.y-d.y)*3.762,-1.07,1.22);
     return
   }
   if(!app.flying)return;
   if(this.stick?.id===e.pointerId){
     let s=this.stick;
     let px=(p.x-s.x)*app.fx.w,py=(p.y-s.y)*900,n=Math.max(65,Math.hypot(px,py));
     s.dx=px/n;s.dy=py/n
   }else if(this.finger===e.pointerId)this.aim={x:p.x,y:clamp(p.y-.062)};
   else if(e.pointerType==='mouse'&&(Math.abs(e.movementX)+Math.abs(e.movementY)>0)){
      this.padMode=false;this.touch=false;this.aim=p;this.lockedKeys=false;
      if((e.buttons&1)===0)this.shot=false;
   }
 }
 up(e){
   if(e.pointerType==='mouse'&&(e.buttons&1)===0)this.shot=false;
   if(this.stick?.id===e.pointerId)this.stick=null;
   if(this.finger===e.pointerId){this.finger=null;this.aim=null}
   if(this.drag?.id===e.pointerId)this.drag=null
 }
 poll(dt){
   if(document.querySelector("dialog[open]"))return;
   let pad;
   try{pad=navigator.getGamepads?.().find(p=>p&&p.connected)}catch{}
   if(!pad){this.pad=null;this.btns=[];this.padMode=false;return}
   const keys=pad.buttons.map(b=>b.pressed||b.value>.45);
   const tap=n=>keys[n]&&!this.btns[n],axis=n=>Math.abs(pad.axes[n]||0)>.196?pad.axes[n]:0;
   let dx=axis(0),dy=axis(1),ax=axis(2),ay=axis(3);
   if(dx||dy||ax||ay||keys.some(Boolean)){this.padMode=true;this.touch=false}
   this.pad={dx,dy,fire:keys[7]||keys[2]};
   const app=this.app;
   if(app.flying){
     if(this.padMode){
       if(ax||ay){
         this.aim??={x:.5,y:.36};
         this.aim.x=clamp(this.aim.x+ax*dt*.802,.01,.99);this.aim.y=clamp(this.aim.y+ay*dt*1.175,.036,.959);
         this.time=.52;
       }else if((this.time-=dt)<=0)this.aim=null;
       if(tap(0)||tap(4))this.taps.roll=true;
       if(tap(3))this.taps.burst=true;
       if(tap(5))this.taps.missile=true;
       if(tap(9))app.pause()
     }
   }else if(this.padMode){
     if(app.screen==='hangar'&&(tap(4)||tap(5)))app.act(tap(4)?'prev':'next');
     for(let [idx,k] of [[0,'Enter'],[1,'Escape'],[12,'ArrowUp'],[13,'ArrowDown'],[14,'ArrowLeft'],[15,'ArrowRight'],[2,'KeyR'],[9,'KeyP']]){
       if(tap(idx)){app.sound.unlock();app.nav(k);break}
     }
   }
   this.btns=keys
 }
 take(b){
   const held=(...codes)=>codes.some(s=>this.buttons.has(s))?1:0;
   let dx=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),dy=held('KeyS','ArrowDown')-held('KeyW','ArrowUp');
   if(this.stick){dx=this.stick.dx;dy=this.stick.dy}
   if(this.padMode&&this.pad){dx=this.pad.dx;dy=this.pad.dy}
   b.keysOnly=this.lockedKeys||!!held('KeyJ');b.touch=this.touch;b.stick=this.stick;b.pad=this.padMode;
   let out={...this.taps,dx,dy,aim:b.keysOnly?null:this.aim,fire:this.oneShot||this.shot||this.touch||!!held('KeyJ')||!!(this.padMode&&this.pad?.fire)};
   this.taps={};this.oneShot=false;return out
 }
}
