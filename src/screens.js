import {mark,bars,ico} from './icons.js';
import {canShare} from './share.js';
import {toolsBar,key} from './home.js';
import {craft,missions,diffs,livery} from './catalog.js';
import {medals,medalTabs,pairs,chips,families} from './modules.js';
import {daily,loadout,unlock,guns,payloads,modes,modeIcons,rules} from './arsenal.js';
import {mini,bossMini} from './minis.js';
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

const jetTabs=['机体','主炮','副武器','涂装'];
const tabs=(labels,kind,sel,icons=[])=>'<div class="tabs">'+labels.map((m,i)=>'<button class="tab '+(i===sel?'on':'')+'" aria-pressed="'+(i===sel)+'" data-act="'+kind+':'+i+'">'+(icons[i]?ico(icons[i]):'')+m+'</button>').join('')+'</div>';
const titleJet=(c,id)=>'<div class="airid"><i class="orangeTag"></i>'+c.id+' &nbsp; '+c.en+'<span class="serial">'+pad(id+1)+' <small>/ '+pad(craft.length)+'</small></span></div>';
const getMedal=n=>medals.find(m=>m[0]===unlock[n]);
export function achievement(id){
 const [,name,,icon]=medals.find(m=>m[0]===id),prize=livery[unlock.indexOf(id)];
 return '<div class="prize">'+ico(icon)+'<div><i>成就达成</i><b>'+name+'</b>'+(prize?'<span>获得涂装 · '+prize+'</span>':'')+'</div></div>'
}
function rack(c,p,pane){
 const main=pane===1,arr=main?guns:payloads,active=main?p.guns[p.craft]:p.payloads[p.craft];
 const w=arr[active];
 let blocks=arr.map((g,i)=>'<button class="pod '+(active===i?'on':'')+'" data-act="'+(main?'gun':'payload')+':'+i+'" style="--pod:'+g.color+'" aria-pressed="'+(active===i)+'">'+ico(g.icon)+'<div><b>'+g.name+'</b><small>'+g.role+(main?'':' &nbsp; · &nbsp; '+(c.reload*g.mult).toFixed(1)+' 秒冷却')+'</small></div>'+(active===i?ico('tick','pcheck'):'')+'</button>').join('');
 return '<div class="gearRack '+(main?'gunRack':'podRack')+'">'+blocks+'</div>'+
 '<div class="specDetail"><div class="unit">'+ico(w.icon)+w.name+'<small>'+(main?w.rate+' 次 / 秒':c.rack+' 格弹舱')+'</small></div><p>'+w.desc+'</p></div>'
}
function colors(p,n){
 const skin=p.paints[p.craft],locked=unlock[n]&&!p.badges.includes(unlock[n]),med=getMedal(n);
 const tiles=schemes.map(([a,b,d,e,f],j)=>{
   let unavailable=unlock[j]&&!p.badges.includes(unlock[j]);
   let desc=livery[j]+(unavailable?' · '+getMedal(j)[2]:'');
   return '<button data-act="skin:'+j+'" aria-label="'+desc+'" title="'+desc+'" class="paint '+(n===j?'on':'')+(unavailable?' locked':'')+'" aria-pressed="'+(skin===j)+'"><i style="--a:'+rgb(a)+';--b:'+rgb(d)+';--c:'+rgb(f)+'"></i>'+(unavailable?ico('lock'):j===skin?ico('tick'):'')+'<b>'+livery[j]+'</b></button>'
 }).join('');
 const note=locked?med[2]+' &nbsp; '+(p.progress[med[0]]||0)+' / '+med[4]:skin===n?'已装备 · 仅改变外观与尾焰，性能保持不变。':'已解锁，点击色卡即可装备。';
 return '<div class="swatches">'+tiles+'</div><div class="specDetail"><div class="unit">'+ico(locked?'lock':'wing')+livery[n]+'<small>'+(locked?'预览 · 完成成就解锁':skin===n?'已装备':'可装备')+'</small></div><p>'+note+'</p></div>'
}
export function hangar(p,pane=0,preview=null){
 const id=p.craft,c=craft[id],skin=p.paints[id];
 const fleet=craft.map((jet,i)=>'<button class="fleetJet '+(i===id?'on':'')+'" data-act="jet:'+i+'" aria-label="'+jet.name+' '+jet.type+'" aria-pressed="'+(i===id)+'">'+mini(i)+'<span>'+jet.name+'</span></button>').join('');
 let fins=['火力','机动','防护'].map((n,i)=>'<div class="prow"><span>'+n+'</span><i class="meter"><i style="width:'+c.bars[i]+'%"></i></i><em>'+c.bars[i]+'</em></div>').join('');
 const detail=pane===0?'<div class="specDetail trait"><div class="unit">'+ico(c.icon)+c.skill+'<small>机体特性</small></div><p>'+c.desc+'</p></div><div class="meters">'+fins+'</div><div class="flightStats"><span>装甲 <b>'+c.hp+'</b></span><span>护盾 <b>'+c.shield+'</b></span><span>翻滚 <b>'+c.roll.toFixed(2)+'s</b></span><span>弹舱 <b>'+c.rack+'</b></span></div>':pane===3?colors(p,preview??skin):rack(c,p,pane);
 const quick=[guns[p.guns[id]],payloads[p.payloads[id]],{name:livery[skin],icon:'wing'}].map((w,i)=>'<button data-act="pane:'+(i+1)+'" class="'+(i+1===pane?'on':'')+'">'+ico(w.icon)+w.name+'</button>').join('');
 return '<div class="screen hangar enter"><div class="menuShading"></div>'+header('机库整备','HANGAR',p)+
   '<div class="airinfo">'+titleJet(c,id)+'<div class="jetname"><h2>'+c.name+'</h2><b>'+c.type+'</b></div>'+
   tabs(jetTabs,'pane',pane)+detail+'</div>'+
   '<div id="inspect" aria-label="拖动旋转战机"></div><div class="inspectHint">'+ico('mouse')+'拖动旋转 · 双击复位<span> &nbsp; / &nbsp; Q E 换机 · 1–4 换页</span></div>'+
   '<div class="fleetRail">'+corner('prev','上一架')+fleet+corner('next','下一架')+'</div>'+
   '<div class="lower"><div class="quickKit">'+quick+'</div><div class="row">'+edge('kitDefault','恢复原装','retry')+action('trial','靶场试飞','aim')+action('back','完成整备','tick',true)+'</div></div></div>'
}
const plans=[
 '依次挑战三片空域，击破首领，点亮归途。',
 '每轮增强敌人，保留所有改装，挑战更高得分。',
 '跳过编队战，连续迎战三名首领。速破有额外奖励。',
 '每天同一配装与规则。北京时间零点更新。'
];
const bossBrief=[
 '预判扇形弹幕，从两侧瓦解防线。',
 '避开旋转的护盾，穿过扫射缺口。',
 '当交叉警戒线亮起，斜向翻滚突围。'
];
function dailyPanel(p,d){
 const c=craft[d.craft],m=missions[d.sector],r=rules[d.rule];
 const date=new Date(d.seed*86400000);
 const best=p.dailyBest.seed===d.seed?p.dailyBest.score:0;
 return '<div class="dailyPanel"><div class="zone"><div class="zoneArt" data-img="sky'+d.sector+'"></div>'+
   '<div class="zNum">'+pad(date.getUTCMonth()+1)+' / '+pad(date.getUTCDate())+'</div>'+
   '<div class="zoneInfo"><div class="mono">DAILY &nbsp; / &nbsp; '+m.en+'</div><h3>'+m.name+'</h3>'+
   '<div class="bossTag">'+ico('aim')+'两波编队 &nbsp; / &nbsp; 首领 · '+m.boss+'</div></div></div>'+
   '<div class="dailyRight"><div class="dailyRule"><div class="label">'+ico(r.icon)+label(r.name,'FLIGHT RULE')+'</div><p>'+r.desc+'</p></div>'+
   '<div class="dailyGear">'+mini(d.craft)+'<div><h3>'+c.name+'<span class="mono">'+c.id+'</span></h3><p>'+guns[d.gun].name+' &nbsp; / &nbsp; '+payloads[d.payload].name+'</p></div><span>标准难度</span></div></div></div>'+
   '<div class="dailyScore"><div>'+ico('trophy')+'今日最佳 <b>'+numfmt(best)+'</b></div><div>'+ico('tick')+'累计完成 <b>'+p.dates.length+'</b> 天</div>'+
   '<span>'+(p.dates.includes(d.seed)?'今日已通关 · 可重复挑战':p.badges.includes('daily')?'今日航线已开放 · 冲击新纪录':'通关解锁「绯霞」涂装')+'</span></div>'
}
export function routes(p,mode=p.mode){
 const save=p.save,rush=mode===2,drill=mode===3;
 const cards=!drill?missions.map((m,i)=>'<div class="zone '+(rush?'bossZone':'')+'"><div class="zoneArt" data-img="sky'+i+'"></div><div class="zNum">0'+(i+1)+'</div>'+
 (rush?bossMini(i):'')+'<div class="zoneInfo"><div class="mono">'+(rush?m.bossEN:m.en)+'</div><h3>'+(rush?m.boss:m.name)+'</h3><p>'+(rush?bossBrief[i]:m.objective)+'</p>'+
 (rush?'':'<div class="bossTag">'+ico('aim')+'首领 &nbsp; / &nbsp; '+m.boss+'</div>')+'</div></div>').join(''):'';
 const dd=diffs.map((d,i)=>'<button class="diff '+(i===p.difficulty?'on':'')+'" data-act="diff:'+i+'" aria-pressed="'+(i===p.difficulty)+'">'+d.name+'<em>×'+d.mult.toFixed(2)+'</em></button>').join('');
 const info=mode>=2?'<b>独立挑战</b><span>保留战役和无尽存档</span>':save?'<b>自动存档</b><span>'+craft[save.craft].name+' · '+guns[loadout(save).gun].name+' · '+(save.mode?'无尽':'战役')+' · '+diffs[save.difficulty].name+' · '+missions[save.stage%3].name+' / '+(save.wave===3?'首领':'第 '+(save.wave+1)+' 波')+'</span>':'<span>每波开始时自动保存进度</span>';
 return '<div class="screen opaque enter">'+header('航线选择','FLIGHT PLAN',p)+
  '<div class="routesWrap"><div class="config modeConfig">'+tabs(modes,'mode',mode,modeIcons)+'<p>'+plans[mode]+'</p></div>'+
  (drill?dailyPanel(p,daily()):'<div class="zones">'+cards+'</div><div class="config diffs"><b>战斗难度</b><div class="tabs">'+dd+'</div><p>'+diffs[p.difficulty].tip+'</p></div>')+'</div>'+
  '<div class="lower"><div class="saveInfo">'+info+'</div>'+
  '<div class="row">'+(save?action('resumeSave','载入存档','retry'):'')+action(drill?'daily':'new',drill?'开始特训':rush?'挑战首领':'全新行动','next',true)+'</div></div></div>'
}
function historyPage(p){
 const stats=[['行动次数',p.runCount],['累计击破',p.totals.kill],['完美闪避',p.totals.dodge],['最高连击',p.totals.combo]];
 const blocks=stats.map(([k,v])=>'<div><strong>'+numfmt(v)+'</strong><span>'+k+'</span></div>').join('');
 const rows=p.recent.map(r=>'<div class="historyline"><span>'+r.date+'</span><b>'+craft[r.craft].name+'</b><span>'+guns[loadout(r).gun].name+'</span><span>'+diffs[r.difficulty].name+'</span><span>'+modes[r.mode]+'</span><b class="mono">'+numfmt(r.score)+'</b></div>').join('');
 return '<div class="logGrid"><section><div class="label">'+label('个人最佳','PERSONAL BEST')+'</div><div class="bests">'+p.best.map((v,i)=>'<div><span>'+ico(modeIcons[i])+modes[i]+'</span><b>'+numfmt(v)+'</b></div>').join('')+'</div><div class="blocks">'+blocks+'</div></section>'+
 '<section><div class="label">'+label('近期行动','SORTIES')+'</div><div class="hist">'+(rows||'<div class="empty">'+ico('route')+'完成一次行动后，将在这里留下记录。</div>')+'</div></section></div>'
}
function medalPage(p,page){
 return '<div class="badges">'+medals.slice(page*8,page*8+8).map(([k,name,desc,icon,goal],i)=>{
   const done=p.badges.includes(k),prize=unlock.indexOf(k),tag=prize>=0?'button':'div';
   const count=done?goal:p.progress[k]||0;
   const stamp=prize>=0?'<span class="rewardPaint" style="--a:'+rgb(schemes[prize][0])+';--b:'+rgb(schemes[prize][2])+'"><i></i>'+livery[prize]+ico('right')+'</span>':'<span class="mono">'+pad(page*8+i+1)+'</span>';
   return '<'+tag+' class="badge '+(done?'won':'')+'" '+(prize>=0?'data-act="reward:'+prize+'" title="查看'+livery[prize]+'涂装"':'')+'>'+
   '<div class="seal"><div class="seam">'+ico(icon)+'</div><div><b>'+name+'</b>'+(done?'<small>'+ico('tick')+'已达成</small>':'<small>未达成</small>')+'</div>'+stamp+'</div>'+
   '<p>'+desc+'</p><div class="measure"><i><i style="width:'+(100*count/goal)+'%"></i></i><em>'+numfmt(count)+' / '+numfmt(goal)+'</em></div></'+tag+'>'
 }).join('')+'</div>'
}
export function records(p,page=0){
 const number=p.badges.length,earned=unlock.filter(id=>!id||p.badges.includes(id)).length;
 return '<div class="screen opaque enter">'+header('成就档案','FLIGHT LOG',p)+
 '<div class="records"><div class="logTabs">'+tabs([...medalTabs,'飞行履历'],'logpage',page,['roll','route','hangar','trophy','chart'])+
 '<div class="badgeTotal">'+ico('medal')+'已获勋章 <b>'+pad(number)+'</b> / '+medals.length+'</div></div>'+
 (page===4?historyPage(p):medalPage(p,page))+'</div>'+
 '<div class="lower"><span class="faint">'+(page===4?'成绩和存档保存在当前浏览器中':'已解锁 '+earned+' / '+livery.length+' 款涂装 &nbsp; · &nbsp; 点击带色卡的成就可预览奖励')+'</span>'+action('back','返回主界面','back',true)+'</div></div>'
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
  [['战机移动','WASD','方向键'],['瞄准射击','鼠标移动','按住左键'],['副武器','右键','K'],['无敌翻滚','空格'],['日冕超载','E'],['自动开火','F'],['智能锁定并射击','按住 J'],['暂停 / 继续','Esc','P']],
  [['战机移动','左摇杆'],['瞄准','右摇杆'],['射击','RT'],['副武器','RB'],['无敌翻滚','A'],['日冕超载','Y'],['暂停 / 继续','菜单'],['菜单选择','方向键','A']],
  [['战机移动','左半屏滑动'],['瞄准射击','右半屏滑动'],['副武器','点击右下图标'],['无敌翻滚','点击翻滚图标'],['日冕超载','点击超载图标'],['暂停 / 继续','右上角按钮']]
 ];
 let slots=ctrl[tab].map(([a,...values])=>'<div class="keyline"><span>'+a+'</span><span>'+values.map(key).join('')+'</span></div>').join('');
 let tabs=['键鼠','手柄','触屏'].map((name,i)=>'<button class="seg '+(i===tab?'on':'')+'" data-act="help:'+i+'">'+name+'</button>').join('');
 let knowledge=[['aim','找准目标','准星靠近敌机时会出现锁定框。先拆首领两侧的金色核心，或用破城鱼雷直接穿盾。'],['roll','擦弹与翻滚','机身中心的白点是受击判定。贴近亮起的敌弹能蓄能，临近命中时翻滚可触发完美闪避。'],['bolt','日冕超载','能量达到 100% 后释放光束，清除弹幕、减慢敌人并免疫伤害。穿过金色光环能修复装甲并蓄能。'],['shield','存活与成长','避开攻击能恢复护盾。拾取补给可修复、装填或强化火力。战后选取成对模块可激活联动。']];
 let tips=knowledge.map(([icoid,name,desc])=>'<div class="tip">'+ico(icoid)+'<div><b>'+name+'</b><p>'+desc+'</p></div></div>').join('');
 return panel('操作指南','FIELD MANUAL','<div class="manual"><div><div class="tabs">'+tabs+'</div>'+slots+'<p class="hint">'+['按住 J 自动锁定。进入机库后，用 Q / E 换机，按 1 至 4 切换整备页。','松开右摇杆自动选取目标。机库中按 LB / RB 换机。','横屏游玩，松开右手即可自动锁定射击。'][tab]+'</p></div><div>'+tips+'</div></div><div class="actions"><p class="faint">红色预警区即将遭到攻击，青色通道可安全通过。</p>'+action('back','明白','tick',true)+'</div>','help')
}
export function paused(b){
 let t=b.s,loc=missions[b.level];
 if(b.trial)return panel('试飞暂停','TEST FLIGHT','<p class="askbody">先用 18 秒迎击编队，再用 12 秒攻击重装靶机。试飞开启自动射击，可以用副武器和超载。试飞成绩独立计算。</p><div class="actions">'+edge('toHangar','返回机库')+action('unpause','继续试飞','play',true)+'</div>','confirm');
 return panel('行动暂停','PAUSED','<div class="pauseGrid"><div class="pauseMenu">'+action('unpause','继续飞行','next',true)+
 linkBtn('help','操作指南','book')+linkBtn('settings','系统设置','settings')+linkBtn('retryAsk',b.drill?'重开本次特训':'重新挑战本波','retry')+linkBtn('home',b.temporary?'退出挑战':'保存并返回主界面','home')+'</div>'+
 '<div class="build"><div class="airid"><i class="orangeTag"></i>'+modes[t.mode]+(b.drill?' · '+rules[b.rule].name:'')+'</div><h3>'+loc.name+'<span>'+(t.wave===3?'首领战':'第 '+(t.wave+(b.drill?0:1))+' 波')+'</span></h3>'+
 '<p>'+craft[t.craft].name+' &nbsp; / &nbsp; '+diffs[t.difficulty].name+' &nbsp; / &nbsp; '+numfmt(t.score)+' 分</p><p class="flightKit">'+b.gun.name+' &nbsp; + &nbsp; '+b.payload.name+'</p>'+ 
 '<div class="label">'+label('已装配模块','LOADOUT')+'</div><div class="equipped">'+(btags(b)||'<p>突破第一波后可获得改装模块。</p>')+'</div><div class="linkset">'+b.links.map(u=>'<span title="'+u.desc+'">'+ico('link')+u.name+'</span>').join('')+'</div></div></div>'+
 '<div class="saveHint">'+ico('info')+(b.temporary?'本次挑战独立进行，退出后将保留原有的航线存档。':'返回主界面后，可从本波开始时的存档继续。')+'</div>','pause')
}
export function duel(r){
 const mode=modes[r.mode],gear=loadout(r);
 return panel('好友挑战','RIVAL FLIGHT',
 '<div class="duelScore"><div>'+ico('trophy')+'目标分数</div><b>'+numfmt(r.score)+'</b></div>'+
 '<div class="matchRules"><b>'+craft[r.craft].name+'</b><span>'+mode+'</span><span>'+diffs[r.difficulty].name+'难度</span></div>'+
 '<p class="askbody">装备'+guns[gear.gun].name+'和'+payloads[gear.payload].name+'，试试能否超越好友。挑战独立进行，保留你的航线存档。</p>'+
 '<div class="actions">'+edge('back','返回主界面','back')+action('accept','接受挑战','play',true)+'</div>','duel')
}
export function confirmDialog(kind){
 const retry=kind==='retry'||kind==='drill',drill=kind==='drill';
 return panel(drill?'重新开始特训':retry?'重新挑战本波':'开始全新行动','CONFIRM','<p class="askbody">'+(drill?'本次得分将重置，使用相同配装从头开始特训。':retry?'本波击破和得分将重置，已装配的模块保留。':'将用新的出击进度替换当前自动存档。飞行档案、勋章和涂装都会保留。')+'</p>'+
 '<div class="actions">'+edge('back','取消')+action(retry?'retry':'fresh',retry?'确认重试':'确认出击','next',true)+'</div>','confirm')
}
export function choice(b){
 let ks=b.choices,t=b.s,m=missions[b.level],isBoss=t.wave===3;
 const cards=ks.map((id,i)=>{
    const u=chips[id],fam=families[u.cat];
    const pair=pairs.find(p=>p.a===id||p.b===id);
    const partner=pair&&(pair.a===id?pair.b:pair.a);
    const linked=pair&&b.mod(partner)>0;
    const linkedInfo=pair?'<div class="synergy '+(linked?'joined':'')+'">'+ico('link')+(linked?(b.mod(id)?'联动中':'激活')+' · '+pair.name:'搭配'+chips[partner].name+' · '+pair.name)+'<small>'+pair.desc+'</small></div>':'';
    const spec=Object.keys(chips).indexOf(id)%4;
    let chipslot='<div class="gear" data-img="gear'+u.cat+'" style="background-position:'+(spec%2)*100+'% '+(spec>>1)*100+'%"></div>';
    return '<button class="chip" data-act="choose:'+i+'" style="--tint:'+fam.color+';--delay:'+(i*.065)+'s">'+
    '<div class="chipTop">'+ico(u.icon)+'<span>'+fam.name+(u.rare?' · 稀有':'')+'</span>'+key(i+1)+'</div>'+chipslot+
    '<div class="chipBody"><div class="chipName"><h3>'+u.name+'</h3><span class="mono">LV. '+(b.mod(id)+1)+'</span></div><p>'+u.desc+'</p></div>'+linkedInfo+'<div class="install">装配模块'+ico('right')+'</div></button>'
 }).join('');
 return '<div class="modal choice enter"><div class="chooseHead"><span class="mono">'+(isBoss?'S E C T O R &nbsp; '+pad(t.stage+1):'W A V E &nbsp; '+pad(t.wave+(b.drill?0:1)))+' &nbsp; / &nbsp; C L E A R</span><h2>战机改装</h2>'+
 '<p>'+(isBoss?(b.rush?'整备后直接迎战下一名首领，主炮与支援火力同步增强。':m.outro):'选择一项改装，本次行动持续生效。凑齐一对可激活联动。')+'</p></div><div class="chips">'+cards+'</div>'+
 '<div class="chooseBottom"><span>'+ico('shield')+'装甲 &nbsp; '+Math.ceil(t.armor)+' / '+b.hpMax+'</span><button class="reroll" data-act="reroll" '+(!t.rerolls?'disabled':'')+'>'+ico('retry')+'重新抽取 &nbsp; × '+t.rerolls+key('R')+'</button><span>'+ico('bolt')+'超载 &nbsp; '+Math.floor(t.energy)+'%</span></div>'+
 '<button class="choicePause tool" data-act="pause" title="暂停" aria-label="暂停">'+ico('pause')+'</button></div>'
}
export function summary(b,badges,record){
 let s=b.s,ok=b.state==='victory',t=s.stats;
 if(b.trial)return trialResult(b);
 const scaled=s.score*(b.rush?3.56:b.drill?3.2:1);
 let grade=ok?(scaled>=89000?'S+':scaled>=70500?'S':scaled>=52000?'A':'B'):s.stage>=3?'S':s.stage===2?'A':s.stage===1?'B':'C';
 let stat=[['击破目标',t.kill],['最高连击',t.combo],['完美闪避',t.dodge],['行动用时',timefmt(t.time)]];
 const diff=b.challenge?s.score-b.challenge.score:0;
 const headline=b.rush?'连战告捷':b.drill?'特训完成':'归途已亮';
 const success=b.rush?'三名守卫全部击破 · '+diffs[s.difficulty].name+'难度':b.drill?rules[b.rule].name+' · '+missions[b.level].boss+'已被击破':missions[2].outro;
 const honors=badges.slice(-5).map(id=>'<span>'+ico('medal')+medals.find(m=>m[0]===id)?.[1]+'</span>').join('')+(badges.length>5?'<span>另有 '+(badges.length-5)+' 枚勋章</span>':'');
 const rival=b.challenge?'<div class="delta">'+(diff>0?'已超越好友 '+numfmt(diff)+' 分':!diff?'与好友平分':'距好友还差 '+numfmt(-diff)+' 分')+'</div>':'';
 return '<div class="modal summary enter '+(ok?'wonFlight':'')+'"><div class="result">'+
 '<span class="mono">'+(ok?'M I S S I O N &nbsp; C O M P L E T E':s.mode?'F L I G H T &nbsp; R E P O R T':'S I G N A L &nbsp; L O S T')+'</span>'+
 '<h2>'+(ok?headline:s.mode===1?'巡猎结束':b.drill?'特训中断':b.rush?'连战中断':'战机失联')+'</h2><div class="story">'+(ok?success:modes[s.mode]+' &nbsp; · &nbsp; '+missions[b.level].name+' &nbsp; / &nbsp; '+(s.wave===3?'首领拦截':'第 '+(s.wave+(b.drill?0:1))+' 波'))+'</div>'+
 '<div class="scorebox"><div class="rank">'+grade+'</div><div><div class="mono">SCORE &nbsp; '+(record?b.drill?' · &nbsp; 当日新纪录':' · &nbsp; 个人新纪录':'')+'</div><div class="total">'+numfmt(s.score)+'</div></div></div>'+
 rival+'<div class="blocks">'+stat.map(([n,k])=>'<div><strong>'+k+'</strong><span>'+n+'</span></div>').join('')+'</div>'+
 '<div class="honors">'+honors+'</div>'+
 '<div class="row">'+action('home','主界面','home')+(canShare()&&s.score>0?action('challenge','挑战好友','share'):'')+action(ok?'fresh':'retry',ok?'再次出击':b.drill?'再战特训':'重试本波','retry',true)+'</div></div></div>'
}
export function toast(msg){return '<div class="toast">'+ico('info')+msg+'</div>'}
function trialResult(b){
 const s=b.s,t=b.stats,r=b.comparison,delta=r?s.score-r.score:0;
 const label=r?'上次 · '+craft[r.craft].name+' / '+guns[r.gun].name+' / '+payloads[r.payload].name+' &nbsp; '+numfmt(r.score)+' &nbsp; '+(delta===0?'持平':delta>0?'本次 +'+numfmt(delta):'本次 −'+numfmt(-delta)):'换一套配装再试飞，可与本次伤害比较。';
 const stat=[['每秒伤害',Math.round(s.score/30)],['击破靶机',t.kill],['主炮命中率',(t.shots?Math.round(t.hits/t.shots*100):0)+'%'],['试飞秒数',30]];
 return '<div class="modal summary wonFlight enter"><div class="result trialResult"><span class="mono">F L I G H T &nbsp; T E S T</span>'+
   '<h2>试飞完成</h2><div class="story">'+craft[s.craft].name+' &nbsp; / &nbsp; '+b.gun.name+' &nbsp; / &nbsp; '+b.payload.name+'</div>'+
   '<div class="scorebox"><div><div class="mono">靶场总伤害 &nbsp; / &nbsp; DAMAGE</div><div class="total">'+numfmt(s.score)+'</div></div></div>'+
   '<div class="delta">'+label+'</div><div class="blocks">'+stat.map(([n,k])=>'<div><strong>'+k+'</strong><span>'+n+'</span></div>').join('')+'</div>'+
   '<div class="row">'+action('trial','再飞一次','retry')+action('toHangar','返回机库','hangar',true)+'</div></div></div>'
}
