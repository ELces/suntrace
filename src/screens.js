import {mark,bars,ico} from './icons.js';
import {canShare} from './share.js';
import {toolsBar,key} from './home.js';
import {craft,missions,diffs,livery} from './catalog.js';
import {medals,unlock,chips,families} from './modules.js';
import {schemes} from './fighter.js';
import {pad,numfmt,timefmt,clamp} from './math.js';

const action=(id,text,icon='next',primary=false)=>'<button class="action '+(primary?'primary':'')+'" data-act="'+id+'">'+text+ico(icon)+'</button>';
const edge=(id,label,icon='back')=>'<button class="quiet" data-act="'+id+'">'+ico(icon)+label+'</button>';
const close='<button class="tool" data-act="back" aria-label="返回">'+ico('close')+'</button>';
const tag=(zh,en)=>'<div class="tag">'+bars+'<h2>'+zh+'</h2><span class="mono">'+en+'</span></div>';
const header=(zh,en,p)=>'<header><div>'+edge('back','返回')+'<i class="barline"></i>'+tag(zh,en)+'</div>'+toolsBar(p)+'</header>';
const panel=(zh,en,body,cls='')=>'<div class="modal enter '+cls+'"><div class="dialog"><div class="dialoghead">'+tag(zh,en)+close+'</div>'+body+'</div></div>';
const linkBtn=(id,label,icon)=>'<button class="linkbtn" data-act="'+id+'">'+ico(icon)+label+'</button>';
const corner=(dir,text)=>'<button class="step" data-act="'+dir+'" aria-label="'+text+'">'+ico(dir==='prev'?'left':'right')+'</button>';
const label=(zh,en)=>'<h3>'+zh+'</h3><span class="mono">'+en+'</span>';
const rgb=n=>'#'+n.toString(16).padStart(6,'0');
const btags=b=>Object.keys(b.s.modules).filter(k=>chips[k]).map(k=>'<span class="mtag" title="'+chips[k].desc+'" style="--tint:'+families[chips[k].cat].color+'">'+ico(chips[k].icon)+chips[k].name+(b.mod(k)>1?' ×'+b.mod(k):'')+'</span>').join('');

export function hangar(p){
 const id=p.craft,c=craft[id],skin=p.paints[id];
 let fins=['火力','机动','防护'].map((n,i)=>'<div class="prow"><span>'+n+'</span><i class="meter"><i style="width:'+c.bars[i]+'%"></i></i><em>'+c.bars[i]+'</em></div>').join('');
 let paint=schemes.map(([a,b,d],j)=>{
    let locked=unlock[j]&&!p.badges.includes(unlock[j]);
    let desc=locked?medals.find(m=>m[0]===unlock[j])[2]:livery[j];
    return '<button data-act="skin:'+j+'" aria-label="'+desc+'" title="'+desc+'" class="paint '+(skin===j?'on':'')+(locked?' locked':'')+'"><i style="--a:'+rgb(a)+';--b:'+rgb(d)+'"></i>'+(locked?ico('lock'):'')+'</button>'
 }).join('');
 return '<div class="screen hangar enter"><div class="menuShading"></div>'+header('机库整备','HANGAR',p)+
  '<div class="airinfo"><div class="fidx">'+corner('prev','上一架')+'<i>0'+(id+1)+'<small> / 03</small></i>'+corner('next','下一架')+'</div>'+
   '<div class="airid"><i class="orangeTag"></i>'+c.id+' &nbsp;'+c.en+'</div><div class="jetname"><h2>'+c.name+'</h2><b>'+c.type+'</b></div>'+
   '<div class="details"><div class="unit">'+ico('aim')+c.weapon+'</div><p>'+c.desc+'</p></div>'+
   '<div class="meters">'+fins+'</div>'+
   '<div class="paintbar"><div><span>机身涂装</span><b>'+livery[skin]+'</b></div><div class="swatches">'+paint+'</div></div></div>'+
  '<div id="inspect" aria-label="拖动旋转战机"></div><div class="inspectHint">'+ico('mouse')+'拖动查看机身 · 双击复位</div>'+
  '<div class="lower"><div class="jstats"><span><i>装甲</i>'+c.hp+'</span><span><i>护盾</i>'+c.shield+'</span><span><i>齐射</i>'+c.rack+' 枚</span></div>'+action('back','确认装配','tick',true)+'</div></div>'
}
export function routes(p){
 let mode=p.mode,save=p.save;
 const cards=missions.map((m,i)=>'<div class="zone"><div class="zoneArt" data-img="sky'+i+'"></div><div class="zNum">0'+(i+1)+'</div>'+
 '<div class="zoneInfo"><div class="mono">'+m.en+'</div><h3>'+m.name+'</h3><p>'+m.objective+'</p><div class="bossTag">'+ico('aim')+'首领 &nbsp; / &nbsp; '+m.boss+'</div></div></div>').join('');
 const modes=['剧情战役','无尽巡猎'].map((m,i)=>'<button class="tab '+(i===mode?'on':'')+'" data-act="mode:'+i+'">'+ico(['route','trophy'][i])+m+'</button>').join('');
 const dd=diffs.map((d,i)=>'<button class="diff '+(i===p.difficulty?'on':'')+'" data-act="diff:'+i+'">'+d.name+'<em>×'+d.mult.toFixed(2)+'</em></button>').join('');
 return '<div class="screen opaque enter">'+header('航线选择','FLIGHT PLAN',p)+
  '<div class="routesWrap"><div class="config"><div class="tabs">'+modes+'</div><p>'+(mode?'连续挑战三片空域。每轮都会增强敌人，保留所有改装。':'依次挑战三片空域，击破三名首领，点亮舰队的归途。')+'</p></div>'+
  '<div class="zones">'+cards+'</div>'+
  '<div class="config diffs"><b>战斗难度</b><div class="tabs">'+dd+'</div><p>'+diffs[p.difficulty].tip+'</p></div></div>'+
  '<div class="lower"><div class="saveInfo">'+(save?'<b>自动存档</b><span>'+craft[save.craft].name+' · '+(save.mode?'无尽':'战役')+' · '+diffs[save.difficulty].name+' · '+missions[save.stage%3].name+' / '+(save.wave===3?'首领':'第 '+(save.wave+1)+' 波')+'</span>':'<span>每波开始时自动保存进度</span>')+'</div>'+
  '<div class="row">'+(save?action('resumeSave','载入存档','retry'):'')+action('new','全新行动','next',true)+'</div></div></div>'
}
export function records(p){
 let tt=p.totals;
 let blocks=[['行动次数',p.runCount],['累计击破',tt.kill],['完美闪避',tt.dodge],['最高连击',tt.combo]].map(([k,v])=>'<div><strong>'+numfmt(v)+'</strong><span>'+k+'</span></div>').join('');
 let honors=medals.map(([k,title,desc,i])=>'<div class="badge '+(p.badges.includes(k)?'won':'')+'"><div class="seam">'+ico(i)+'</div><div><b>'+title+'</b><p>'+desc+'</p></div></div>').join('');
 let rows=p.recent.slice(0,5).map(r=>'<div class="historyline"><span>'+r.date+'</span><b>'+craft[r.craft].name+'</b><span>'+diffs[r.difficulty].name+'</span><span>'+(r.mode?'无尽':r.win?'通关':'战役')+'</span><b class="mono">'+numfmt(r.score)+'</b></div>').join('');
 return '<div class="screen opaque enter">'+header('飞行档案','FLIGHT LOG',p)+
 '<div class="records"><section><div class="label">'+label('个人最佳','PERSONAL BEST')+'</div><div class="bests">'+p.best.map((v,i)=>'<div><span>'+ico(i?'trophy':'route')+(i?'无尽巡猎':'剧情战役')+'</span><b>'+numfmt(v)+'</b></div>').join('')+'</div><div class="blocks">'+blocks+'</div>'+
 '<div class="label">'+label('近期行动','SORTIES')+'</div><div class="hist">'+(rows||'<div class="empty">'+ico('route')+'完成一次行动后，将在这里留下记录。</div>')+'</div></section>'+
 '<section><div class="label">'+label('荣誉勋章','MEDALS')+'<b>'+p.badges.length+' &nbsp;/&nbsp; '+medals.length+'</b></div><div class="badges">'+honors+'</div></section></div>'+
 '<div class="lower"><span class="faint">档案保存在当前浏览器中</span>'+action('back','返回主界面','back',true)+'</div></div>'
}
export function settings(p){
 const o=p.options;
 const range=(id,title)=>'<label class="setting"><b>'+title+'</b><input type="range" data-key="'+id+'" aria-label="'+title+'" min="0" max="100" value="'+Math.round(o[id]*100)+'" style="--val:'+Math.round(o[id]*100)+'%"><output>'+Math.round(o[id]*100)+'</output></label>';
 const toggle=(id,title)=>'<button class="setting" data-act="toggle:'+id+'" aria-pressed="'+o[id]+'"><b>'+title+'</b><i class="switch '+(o[id]?'active':'')+'"><i></i></i></button>';
 const quality='<div class="setting"><b>渲染精度</b><div class="tabs">'+['流畅','均衡','高清'].map((n,i)=>'<button data-act="quality:'+i+'" class="seg '+(o.quality===i?'on':'')+'">'+n+'</button>').join('')+'</div></div>';
 return panel('系统设置','SETTINGS','<div class="setgrid"><div><div class="label">'+label('声音','AUDIO')+'</div>'+range('volume','总音量')+range('music','背景音乐')+range('fx','游戏音效')+toggle('mute','全部静音')+
 '</div><div><div class="label">'+label('画面','VIDEO')+'</div>'+quality+range('shake','镜头震动')+toggle('reduce','减弱动态效果')+'<button class="setting" data-act="fullscreen"><b>全屏显示</b>'+ico(document.fullscreenElement?'exitfull':'full')+'</button></div></div>'+
 '<div class="label">'+label('辅助功能','ASSISTS')+'</div><div class="assistRow">'+toggle('assist','辅助瞄准')+toggle('auto','自动开火')+toggle('guide','飞行提示')+'</div>'+
 '<div class="actions">'+edge('resetOptions','恢复默认','retry')+action('back','完成','tick',true)+'</div>','settings')
}
export function help(tab=0){
 const ctrl=[
  [['战机移动','WASD','方向键'],['瞄准射击','鼠标移动','按住左键'],['追踪导弹','右键','K'],['无敌翻滚','空格'],['日冕超载','E'],['自动开火','F'],['智能锁定并射击','按住 J'],['暂停 / 继续','Esc','P']],
  [['战机移动','左摇杆'],['瞄准','右摇杆'],['射击','RT'],['追踪导弹','RB'],['无敌翻滚','A'],['日冕超载','Y'],['暂停 / 继续','菜单'],['菜单选择','方向键','A']],
  [['战机移动','左半屏滑动'],['瞄准射击','右半屏滑动'],['追踪导弹','点击导弹图标'],['无敌翻滚','点击翻滚图标'],['日冕超载','点击超载图标'],['暂停 / 继续','右上角按钮']]
 ];
 let slots=ctrl[tab].map(([a,...values])=>'<div class="keyline"><span>'+a+'</span><span>'+values.map(key).join('')+'</span></div>').join('');
 let tabs=['键鼠','手柄','触屏'].map((name,i)=>'<button class="seg '+(i===tab?'on':'')+'" data-act="help:'+i+'">'+name+'</button>').join('');
 let knowledge=[['aim','找准目标','准星靠近敌机时会出现橙色锁定框。导弹可自动分配目标，打首领先拆两侧的金色护盾核心。'],['roll','擦弹与翻滚','机身中心的白点是受击判定。贴近亮起的敌弹能蓄能，临近命中时翻滚可触发完美闪避。'],['bolt','日冕超载','能量达到 100% 后释放光束，清除弹幕、减慢敌人并免疫伤害。穿过金色光环能修复装甲并蓄能。'],['shield','存活与成长','停止受击一段时间后护盾会再生。每波结束可选一次改装，效果在本次行动内持续叠加。']];
 let tips=knowledge.map(([icoid,name,desc])=>'<div class="tip">'+ico(icoid)+'<div><b>'+name+'</b><p>'+desc+'</p></div></div>').join('');
 return panel('操作指南','FIELD MANUAL','<div class="manual"><div><div class="tabs">'+tabs+'</div>'+slots+'<p class="hint">'+['按住 J 时会自动选取目标，无需鼠标。','松开右摇杆可自动选取目标。','横屏游玩，松开右手即可自动锁定射击。'][tab]+'</p></div><div>'+tips+'</div></div><div class="actions"><p class="faint">红色预警区即将遭到攻击，青色通道可安全通过。</p>'+action('back','明白','tick',true)+'</div>','help')
}
export function paused(b){
 let t=b.s,loc=missions[b.level];
 return panel('行动暂停','PAUSED','<div class="pauseGrid"><div class="pauseMenu">'+action('unpause','继续飞行','next',true)+
 linkBtn('help','操作指南','book')+linkBtn('settings','系统设置','settings')+linkBtn('retryAsk','重新挑战本波','retry')+linkBtn('home',b.challenge?'退出好友挑战':'保存并返回主界面','home')+'</div>'+
 '<div class="build"><div class="airid"><i class="orangeTag"></i>SECTOR &nbsp; '+pad(t.stage+1)+'</div><h3>'+loc.name+'<span>'+(t.wave===3?'首领战':'第 '+(t.wave+1)+' 波')+'</span></h3>'+
 '<p>'+craft[t.craft].name+' &nbsp; / &nbsp; '+diffs[t.difficulty].name+' &nbsp; / &nbsp; '+numfmt(t.score)+' 分</p>'+
 '<div class="label">'+label('已装配模块','LOADOUT')+'</div><div class="equipped">'+(btags(b)||'<p>突破第一波后可获得改装模块。</p>')+'</div></div></div>'+
 '<div class="saveHint">'+ico('info')+(b.challenge?'好友挑战不存档，退出后保留原有航线的进度。':'返回主界面后，可从本波开始时的存档继续。')+'</div>','pause')
}
export function duel(r){
 const mode=r.mode?'无尽巡猎':'剧情战役';
 return panel('好友挑战','RIVAL FLIGHT',
 '<div class="duelScore"><div>'+ico('trophy')+'目标分数</div><b>'+numfmt(r.score)+'</b></div>'+
 '<div class="matchRules"><b>'+craft[r.craft].name+'</b><span>'+mode+'</span><span>'+diffs[r.difficulty].name+'难度</span></div>'+
 '<p class="askbody">驾驶相同战机，从第一波起飞，试试能否超越好友。此次挑战独立进行，不会覆盖你的航线存档。</p>'+
 '<div class="actions">'+edge('back','返回主界面','back')+action('accept','接受挑战','play',true)+'</div>','duel')
}
export function confirmDialog(kind){
 const retry=kind==='retry';
 return panel(retry?'重新挑战本波':'开始全新行动','CONFIRM','<p class="askbody">'+(retry?'本波击破和得分将重置，已装配的模块保留。':'将用新的出击进度替换当前自动存档。飞行档案、勋章和涂装都会保留。')+'</p>'+
 '<div class="actions">'+edge('back','取消')+action(retry?'retry':'fresh',retry?'确认重试':'确认出击','next',true)+'</div>','confirm')
}
export function choice(b){
 let ks=b.choices,t=b.s,m=missions[b.level],isBoss=t.wave===3;
 const cards=ks.map((id,i)=>{
    const u=chips[id],fam=families[u.cat];
    const spec=Object.keys(chips).indexOf(id)%4;
    let chipslot='<div class="gear" data-img="gear'+u.cat+'" style="background-position:'+(spec%2)*100+'% '+(spec>>1)*100+'%"></div>';
    return '<button class="chip" data-act="choose:'+i+'" style="--tint:'+fam.color+';--delay:'+(i*.065)+'s">'+
    '<div class="chipTop">'+ico(u.icon)+'<span>'+fam.name+(u.rare?' · 稀有':'')+'</span>'+key(i+1)+'</div>'+chipslot+
    '<div class="chipBody"><div class="chipName"><h3>'+u.name+'</h3><span class="mono">LV. '+(b.mod(id)+1)+'</span></div><p>'+u.desc+'</p></div><div class="install">装配模块'+ico('right')+'</div></button>'
 }).join('');
 return '<div class="modal choice enter"><div class="chooseHead"><span class="mono">'+(isBoss?'S E C T O R &nbsp; '+pad(t.stage+1):'W A V E &nbsp; '+pad(t.wave+1))+' &nbsp; / &nbsp; C L E A R</span><h2>战机改装</h2>'+
 '<p>'+(isBoss?m.outro:'选择一项模块，在本次行动中持续生效。')+'</p></div><div class="chips">'+cards+'</div>'+
 '<div class="chooseBottom"><span>'+ico('shield')+'装甲 &nbsp; '+Math.ceil(t.armor)+' / '+b.hpMax+'</span><button class="reroll" data-act="reroll" '+(!t.rerolls?'disabled':'')+'>'+ico('retry')+'重新抽取 &nbsp; × '+t.rerolls+key('R')+'</button><span>'+ico('bolt')+'超载 &nbsp; '+Math.floor(t.energy)+'%</span></div>'+
 '<button class="choicePause tool" data-act="pause" title="暂停" aria-label="暂停">'+ico('pause')+'</button></div>'
}
export function summary(b,badges,record){
 let s=b.s,ok=b.state==='victory',t=s.stats;
 let grade=ok?(s.score>=89000?'S+':s.score>=70500?'S':s.score>=52000?'A':'B'):s.stage>=3?'S':s.stage===2?'A':s.stage===1?'B':'C';
 let stat=[['击破目标',t.kill],['最高连击',t.combo],['完美闪避',t.dodge],['行动用时',timefmt(t.time)]];
 const diff=b.challenge?s.score-b.challenge.score:0;
 const rival=b.challenge?'<div class="delta">'+(diff>0?'已超越好友 '+numfmt(diff)+' 分':!diff?'与好友平分':'距好友还差 '+numfmt(-diff)+' 分')+'</div>':'';
 return '<div class="modal summary enter '+(ok?'wonFlight':'')+'"><div class="result">'+
 '<span class="mono">'+(ok?'M I S S I O N &nbsp; C O M P L E T E':s.mode?'F L I G H T &nbsp; R E P O R T':'S I G N A L &nbsp; L O S T')+'</span>'+
 '<h2>'+(ok?'归途已亮':s.mode?'巡猎结束':'战机失联')+'</h2><div class="story">'+(ok?missions[2].outro:'第 '+(s.stage+1)+' 空域 &nbsp; · &nbsp; '+missions[b.level].name+' &nbsp; / &nbsp; '+(s.wave===3?'首领拦截':'第 '+(s.wave+1)+' 波'))+'</div>'+
 '<div class="scorebox"><div class="rank">'+grade+'</div><div><div class="mono">SCORE &nbsp; '+(record?' · &nbsp; 个人新纪录':'')+'</div><div class="total">'+numfmt(s.score)+'</div></div></div>'+
 rival+'<div class="blocks">'+stat.map(([n,k])=>'<div><strong>'+k+'</strong><span>'+n+'</span></div>').join('')+'</div>'+
 '<div class="honors">'+badges.map(id=>'<span>'+ico('medal')+medals.find(m=>m[0]===id)?.[1]+'</span>').join('')+'</div>'+
 '<div class="row">'+action('home','主界面','home')+(canShare()&&s.score>0?action('challenge','挑战好友','share'):'')+action(ok?'fresh':'retry',ok?'再次出击':'重试本波','retry',true)+'</div></div></div>'
}
export function toast(msg){return '<div class="toast">'+ico('info')+msg+'</div>'}
