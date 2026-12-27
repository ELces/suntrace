import {craft,missions,diffs} from './catalog.js';
import {rules} from './arsenal.js';
import {clamp,mix,pad,TAU,smooth,timefmt} from './math.js';
const cyan='#62edff',gold='#ffc064',hot='#ff5931',red='#ff4962',white='#ffffff',grey='#b8cde2',navy='#0a1d33da';
const body='"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif';
function label(c,text,x,y,f,col=white,pos='left'){
 c.font=f;c.fillStyle=col;c.textAlign=pos;c.textBaseline='middle';c.fillText(text,x,y)
}
function txt(c,s,x,y,size=16,col=white,pos='left',bold=true){label(c,s,x,y,(bold?'bold ':'')+size+'px '+body,col,pos)}
function num(c,s,x,y,size=20,col=white,pos='left'){label(c,s,x,y,size+'px num',col,pos)}
function big(c,s,x,y,size=27,col=white,pos='left'){label(c,s,x,y,size+'px display',col,pos)}
function amount(c,s,x,y,size,col=white,pos='left'){label(c,s,x,y,size+'px cond',col,pos)}
function rect(c,x,y,w,h,col){
 c.fillStyle=col;c.fillRect(x,y,w,h)
}
function disk(c,x,y,r,col,stroke=0,start=0,end=TAU){
 c.beginPath();c.arc(x,y,r,start,end);
 if(stroke){c.strokeStyle=col;c.lineWidth=stroke;c.stroke()}else{c.fillStyle=col;c.fill()}
}
function prism(c,x,y,w,h,tint,d=5){
 c.fillStyle=tint;c.beginPath();c.moveTo(x+d,y);c.lineTo(x+w+d,y);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.fill()
}
function path(c,path,col,size=0){
 c.beginPath();c.moveTo(path[0],path[1]);for(let j=2;j<path.length;j+=2)c.lineTo(path[j],path[j+1]);
 if(size){c.strokeStyle=col;c.lineWidth=size;c.stroke()}else{c.fillStyle=col;c.fill()}
}
function key(c,s,x,y,size=14){
 c.font='bold '+size+'px '+body;let w=Math.max(24,c.measureText(s).width+14);
 c.fillStyle='#08182f9c';c.strokeStyle='#dae9fe91';c.lineWidth=1.14;
 c.beginPath();if(c.roundRect)c.roundRect(x-w/2,y-11,w,22,4);else c.rect(x-w/2,y-11,w,22);c.fill();c.stroke();
 txt(c,s,x,y,size,white,'center')
}
function strip(c,mid,y,w,h,alpha=.8){
  let g=c.createLinearGradient(mid-w/2,0,mid+w/2,0);
  g.addColorStop(0,'#06142700');g.addColorStop(.22,'#051328d7');g.addColorStop(.78,'#051328d7');g.addColorStop(1,'#06142700');
  c.save();c.globalAlpha*=alpha;rect(c,mid-w/2,y-h/2,w,h,g);c.restore()
}
function shade(c,x,y,blur=9,alpha='#011224e6'){
 c.shadowColor=alpha;c.shadowOffsetX=x;c.shadowOffsetY=y;c.shadowBlur=blur
}
function shadeOff(c){c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0}
function status(c,b,w,compact){
 let p=b.p,s=b.s,jet=craft[s.craft];
 let x=compact?26:42,y=774;
 let width=compact?236:291;
 c.save();c.translate(x,y);
 const status=p.frenzy>0?'火力强化 '+p.frenzy.toFixed(1)+'s':p.ambush>0?'影袭 '+p.ambush.toFixed(1)+'s':b.staticTime>0?'静电干扰 '+b.staticTime.toFixed(1)+'s':s.gun===5?'聚能 '+Math.round(p.focus*100)+'%':b.active.fury&&b.combo>=5?'弹幕引擎':'';
 shade(c,0,1,6);
 txt(c,b.gun.name,0,-20,16,b.gun.color);
 if(status)txt(c,status,width,-20,16,gold,'right');
 else if(s.gun===0)for(let i=0;i<5;i++)prism(c,width-62+i*13,-23,9,5,i<p.hits%5?cyan:'#cfecfa88',1.1);
 // Vehicle status
 shade(c,0,2);
 path(c,[3,21,14,-2,25,21,14,16],white);
 path(c,[9,22,14,20,19,22,14,26],hot);
 big(c,jet.name,37,12,25);
 num(c,jet.id,104,14,15,grey);
 amount(c,Math.ceil(s.armor),width-48,15,36,s.armor/b.hpMax<.27?red:white,'right');
 num(c,'/ '+b.hpMax,width+5,18,14,grey,'right');
 shadeOff(c);
 let f=clamp(s.armor/b.hpMax);
 prism(c,-2,36,width+6,16,'#061c32ca',4.6);
 if(f>0)prism(c,0,38,width*f,12,f<.28?red:white,3.7);
 for(let j=1;j<10;j++)prism(c,j*width/10,38,2.25,12,'#06162dba',3.7);
 prism(c,-2,55,width+3,10,'#061c32ef',3);
 if(p.shield>0)prism(c,0,57,width*clamp(p.shield/b.maxShield),6,cyan,2);
 shade(c,0,1,6);txt(c,'装甲',0,81,14);rect(c,46,74,1,13,'#ffffff6e');txt(c,'护盾',61,81,14,cyan);
 num(c,Math.ceil(p.shield)+' / '+b.maxShield,105,82,15,cyan);
 if(p.noHeal<=0&&p.shield<b.maxShield)txt(c,'充能中',width,81,13,cyan,'right');
 else if(p.noHeal>0)num(c,p.noHeal.toFixed(1)+'s',width,82,14,grey,'right');
 c.restore()
}
function symbol(c,type,tint){
 if(type===0){
   path(c,[-2,-16,-9,-3,-9,7,-4,3,1,7,6,3,6,-4],tint);
   path(c,[8,-10,12,-3,12,6,9,4],tint);path(c,[-13,-7,-11,-3,-11,6,-15,9],tint);
   rect(c,-5,8,2.6,6.9,tint);rect(c,1,8,2.66,6.9,tint)
 }else if(type===1){
   for(let j=0;j<2;j++){
     disk(c,0,0,12.4,tint,3,-2.964,-.368);path(c,[6,-4,15,0,16,-10],tint);c.rotate(Math.PI)
   }
   path(c,[0,-7,5,5,0,3,-5,5],tint)
 }else{
   path(c,[4,-19,-11,3,-2,3,-5,18,12,-5,3,-5],tint)
 }
}
function arcSignal(c,color){
 disk(c,0,0,3.6,color);
 for(const r of [9,15])for(let a of [0,Math.PI])disk(c,0,0,r,color,2.45,a-.986,a+.986)
}
function powers(c,b,w,compact){
 let p=b.p,s=b.s;
 let distance=compact?103:121,cx=w-(compact?68:88);
 const defs=[[b.payload.name,'右键',clamp(1-p.reload/b.reloadTime),p.reload,b.payload.color],['翻滚','空格',1-p.rollCD/b.rollTime,p.rollCD,white],
   ['日冕超载','E',b.boost?p.boost/b.burstTime:s.energy/100,b.boost?p.boost:0,gold]];
 for(let i=0;i<3;i++){
   const [title,k,value,cd,color]=defs[i],ready=value>=.999;
   c.save();c.translate(cx-i*distance,796);
   let rad=i===2?33:28;
   if(ready&&i===2){c.shadowBlur=17;c.shadowColor=gold}
   c.lineCap='butt';disk(c,0,0,rad+5,'#071629cc');
   shadeOff(c);
   disk(c,0,0,rad,'#c7d9e13f',3.2);
   disk(c,0,0,rad,color,3.5,-Math.PI*.5,clamp(value)*TAU-Math.PI*.5);
   if(i===2&&!ready&&!b.boost)num(c,Math.floor(s.energy)+'%',0,2,18,gold,'center');
   else if(cd>.016)amount(c,cd.toFixed(1),0,0,27,i===2?gold:white,'center');
   else if(i===0&&s.payload===2){arcSignal(c,color)}
   else if(i===0&&s.payload===1){path(c,[0,-16,7,-4,7,11,0,6,-7,11,-7,-4],color);rect(c,-1.67,9,3.34,7,color)}
   else symbol(c,i,color);
   if(!b.touch)key(c,b.pad?['RB','A','Y'][i]:b.keysOnly?['K','空格','E'][i]:k,0,-rad-17,13);
   shade(c,0,1,7);
   txt(c,i===2&&b.boost?'超载中':title,0,53,16,i===2?gold:white,'center');
   if(i===0){
     let n=b.rack;
     for(let j=0;j<n;j++)prism(c,-n*3+j*6,33,3.7,5,ready?color:'#8aabbd74',1.6)
   }
   c.restore()
 }
}
function info(c,b,w,compact){
 const s=b.s,m=missions[b.level];
 let x=compact?25:41;
 c.save();
 shade(c,0,2,8);
 prism(c,x-1,40,6,32,hot,8);
 if(b.trial){
   big(c,'靶场试飞',x+28,56,33);
   num(c,(30-b.elapsed).toFixed(1)+'s',x+182,57,24,gold);
   txt(c,b.trialPhase?'重装靶机 · 持续集火':'移动编队 · 多目标测试',x,97,17,white);
   prism(c,x,118,233,4,'#ccddee55',1);
   prism(c,x,118,233*(1-b.elapsed/30),4,cyan,1)
 }else{
 big(c,m.name,x+28,56,33);
 num(c,' /  '+pad(b.drill?b.level+1:s.stage+1),x+159,59,20,grey);
 txt(c,b.drill?'特训':b.rush?'连战':s.mode?'无尽':diffs[s.difficulty].name,x+222,56,16,gold);
 if(s.wave!==3){
   txt(c,'第 '+(s.wave+(b.drill?0:1))+' 波',x,95,17,white);
   for(let i=b.drill?1:0;i<3;i++)prism(c,x+77+39*(i-(b.drill?1:0)),91,32,6,i<=s.wave?i===s.wave?hot:white:'#cedcea50',3)
 }else txt(c,b.rush?'首领连战   '+(s.stage+1)+' / 3':'首领拦截',x,95,17,'#ffcf99');
 num(c,timefmt(s.stats.time),x+216,96,17,grey);
 if(b.challenge?.score){
   const reached=s.score>b.challenge.score;
   txt(c,reached?'已超越好友':'挑战目标',x,132,16,reached?cyan:gold);
   num(c,b.challenge.score.toLocaleString('en-US'),x+104,133,19,reached?cyan:white)
 }
 }
 // Score, combo
 let tx=w-x-63;
 num(c,b.trial?'DAMAGE':'SCORE',tx-181,65,14,'#c4d9ed','right');
 amount(c,pad(b.trial?Math.round(b.totalDamage):s.score,8),tx,64,41,white,'right');
 if(b.trial){
   num(c,'DPS   '+Math.round(b.totalDamage/Math.max(.5,b.elapsed)),tx,107,21,cyan,'right')
 }else if(b.combo>=2){
   big(c,'连击',tx-48,113,18,gold,'right');amount(c,'×'+b.combo,tx+3,111,31,gold,'right');
   prism(c,tx-116,135,114,4,'#ffffff42',1.4);
   prism(c,tx-116,135,114*clamp(b.streak/4.72),4,gold,1.4)
 }
 disk(c,w-x-12,59,23,'#091d39a8');disk(c,w-x-12,59,23,'#ffffff6e',1.23);
 rect(c,w-x-18,51,4,16,white);rect(c,w-x-10,51,4,16,white);
 c.restore();
}
function bossFrame(c,b,w){
 let e=b.boss;
 if(!e||e.dead||b.state!=='fight')return;
 let len=Math.min(575,w*.384),y=53;
 c.save();c.translate(w/2,y);
 strip(c,0,8,len*1.48,76);
 let col=e.phase2?'#ff692e':'#ff3557';
 shade(c,0,1,6);
 big(c,missions[b.level].boss,0,-7,26,white,'center');
 num(c,'BOSS   /   '+pad(b.level+1),-len*.5,-4,15,'#ff9982');
 num(c,Math.ceil(e.hp/e.max*100)+'%',len*.5,-4,18,white,'right');
 shadeOff(c);
 prism(c,-len*.5-4,16,len+8,14,'#020c1dcf',4);
 prism(c,-len*.5-1,19,len*clamp(e.hp/e.max),8,col,2.3);
 for(let j=1;j<10;j++)prism(c,-len*.5+len/10*j,19,2.2,8,'#49172a99',2.3);
 if(b.protected()){
   for(let [j,node] of e.nodes.entries())if(!node.dead)prism(c,(j?4:-len*.5),33,(len*.5-4)*clamp(node.hp/node.max),3.2,gold,1.3)
 }
 c.restore()
}
function caption(c,b,fx,w,compact){
 const t=b.ft,state=b.state,m=missions[b.level],s=b.s;
 c.save();
 const initial=s.wave===0&&s.stage===0&&b.settings.guide;
 if(state==='intro'||state==='bossin'){
   const boss=state==='bossin';
   let k=clamp(Math.min(t/.38,(b.introTime-t)/.32));
   c.globalAlpha=k;
   let startY=boss?516:(s.wave===0?298:306),y=startY-22*smooth(t/b.introTime);
   strip(c,w*.5,y,835,boss?126:149,.772);
   if(b.trial){
      num(c,'T E S T   /   3 0 s',w*.5,y-44,17,gold,'center');
      big(c,b.gun.name,w*.5,y+4,51,white,'center');
      txt(c,'自动开火 · 先打编队，再集中攻击重装靶机',w*.5,y+55,18,white,'center')
   }else if(boss){
      num(c,'W  A  R  N  I  N  G',w*.5,y-29,19,'#ff886a','center');
      big(c,m.boss,w*.5,y+24,55,white,'center')
   }else{
      num(c,'S E C T O R    '+pad(s.stage+1)+'    /    '+m.en,w*.5,y-44,17,gold,'center');
      big(c,b.drill&&s.wave===1?rules[b.rule].name:s.wave===0?m.name:'第 '+(s.wave+(b.drill?0:1))+' 波',w*.5,y+4,56,white,'center');
      txt(c,b.drill&&s.wave===1?rules[b.rule].desc:s.wave===0?m.objective:(s.wave===1?'突破第二道拦截线，准备穿环补给。':'击退守卫编队，逼近首领。'),w*.5,y+55,17,white,'center');
   }
 }else if(state==='clear'){
    c.globalAlpha=clamp(Math.min(t/.17,(1.25-t)/.24));
    strip(c,w*.5,328,709,94,.833);
    num(c,'W A V E   '+pad(s.wave+(b.drill?0:1))+'   C L E A R',w*.5,304,16,cyan,'center');
    big(c,'空域肃清',w*.5,347,45,white,'center')
 }else if(state==='gates'){
    strip(c,w/2,164,653,58);
    txt(c,'穿过金色光环，修复装甲并补充能量',w/2,164,21,'#ffdb8c','center')
 }else if(state==='explode'&&t>1.85){
    c.globalAlpha=clamp((t-1.85)*3);strip(c,w/2,351,832,147);
    num(c,'S E C T O R    '+pad(s.stage+1)+'    C L E A R',w*.5,314,17,gold,'center');
    big(c,'日镜重启',w*.5,363,59,white,'center');
    txt(c,m.boss+'已被击毁',w*.5,405,18,white,'center')
 }
 c.restore();
 let message=fx.message;
 if(message&&message.left>0&&state==='fight'){
   c.save();c.globalAlpha=clamp(Math.min(message.left*3.6,(message.duration-message.left)*6));
   strip(c,w*.5,149,552,46,.91);txt(c,message.text,w*.5,149,18,message.color,'center');c.restore()
 }
 let tip='';
 let time=state==='fight'?b.waveTime:0;
 if(state==='intro'&&s.wave===0&&!initial&&!b.trial)tip=m.brief;
 if(b.trial&&state==='fight'&&time<6)tip=b.touch?'右下角可试用副武器和超载':b.pad?'RB 副武器 · Y 超载 · 菜单暂停':'K 副武器 · E 超载 · Esc 暂停';
 if(initial&&(state==='intro'||state==='fight'&&time<14.3)){
   tip=b.touch?(time<5?'左手滑动控制战机  ·  右手拖动瞄准':'轻触右下角的技能按钮'):b.pad?'左摇杆移动   右摇杆瞄准   RT 开火   A 翻滚':b.keysOnly?
      (time<6?'方向键移动   ·   按住 J 自动瞄准并射击':'K 副武器   ·   空格翻滚   ·   E 超载'):
      (time<5.7?'WASD 移动   ·   鼠标瞄准   ·   按住左键射击':time<10?'右键使用副武器   ·   空格翻滚躲避':'擦弹积攒能量   ·   充满后按 E 超载')
 }
 if(b.settings.guide&&s.wave===1&&b.level===0&&state==='fight'&&time<4.3)tip='贴近敌弹翻滚，触发完美闪避';
 if(b.settings.guide&&s.wave===2&&b.level===0&&state==='fight'&&time<5.3)tip='锁定圈收紧时立即离开，避开狙击光束';
 if(b.settings.guide&&!s.wave&&state==='fight'&&time<4.234&&s.stage>0)tip=m.brief;
 if(b.settings.guide&&state==='fight'&&b.pickups.length&&s.stage===0&&s.stats.pickups===0)tip='飞近补给舱，拾取修复、弹药或火力强化';
 if(!tip&&state==='fight'&&s.energy>=100&&!b.boost)tip=b.touch?'点击日冕超载，释放持续光束':b.pad?'Y   /   日冕超载已就绪':'E   /   日冕超载已就绪';
 if(tip){
   let f=compact?16:18;
   c.font='bold '+f+'px '+body;
   let width=c.measureText(tip).width+128;
   c.save();
   const y=compact?708:831;
   strip(c,w/2,y,width,47,.941);
   shade(c,0,1,6);txt(c,tip,w/2,y,f,s.energy===100?gold:white,'center');
   c.restore()
 }else if(state==='fight'&&b.settings.auto&&!b.touch){
   c.save();shade(c,0,1);txt(c,'自动开火  ·  F',w/2,855,15,cyan,'center');c.restore()
 }
}
export function drawHUD(c,b,fx,boot){
 const w=fx.w;
 if(b.stopped||b.state==='fall')return;
 c.save();c.globalAlpha=clamp(boot*1.34);
 const compact=w<1280;
 c.lineJoin='round';c.lineCap='butt';
 const gr=c.createLinearGradient(0,0,0,900);
 gr.addColorStop(0,'#031329bd');gr.addColorStop(.2,'#0b1c3100');gr.addColorStop(.777,'#071b2f00');gr.addColorStop(1,'#00102bd3');
 rect(c,0,0,w,900,gr);
 status(c,b,w,compact);powers(c,b,w,compact);
 info(c,b,w,compact);bossFrame(c,b,w);caption(c,b,fx,w,compact);
 if(b.touch&&b.stick){
    const j=b.stick;
    disk(c,j.x*w,j.y*900,65,'#0a182e61');disk(c,j.x*w,j.y*900,65,'#ffffff77',2);
    disk(c,j.x*w+j.dx*55,j.y*900+j.dy*55,26,'#dfeeffa5')
 }
 c.restore()
}
