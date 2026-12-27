import {chips,medals,track} from './modules.js';
import {craft,guns,payloads,livery,unlock,loadout} from './arsenal.js';
export {craft,guns,payloads,livery} from './arsenal.js';
export const missions=[
 {name:'晨曦云海',en:'DAWN SEA',boss:'裂风者',bossEN:'GALE',objective:'穿越云海，摧毁拦截舰，重启第一座日镜。',brief:'这里是灯塔。第一座日镜失联，护航舰队需要一条通路。',outro:'第一座日镜重新上线。我们在雷暴里收到了幸存者的信号。'},
 {name:'雷暴浮城',en:'STORM CITY',boss:'鸣雷之眼',bossEN:'TEMPEST',objective:'突破雷幕，在浮城上空救出被困的运输船。',brief:'信号就在云层下方。小心，雷暴里藏着狙击机。',outro:'运输船已脱离风暴。最后的日镜正在吞噬整片天空。'},
 {name:'日蚀环带',en:'ECLIPSE',boss:'蚀日王冠',bossEN:'CORONA',objective:'突入轨道环，解除日镜封锁，点亮归途。',brief:'最后一道防线了。穿过日蚀，把大家带回家。',outro:'日镜全部复位。看到了吗？地平线的那一端，城市又亮起来了。'}
];
export const diffs=[
 {name:'巡航',tip:'伤害减半，护盾更快恢复',atk:.5,hp:.76,pace:.85,regen:1.65,mult:.75},
 {name:'标准',tip:'火力与防护均衡，推荐初次体验',atk:1,hp:1,pace:1,regen:1,mult:1},
 {name:'王牌',tip:'弹幕更密集，首领更耐打',atk:1.29,hp:1.22,pace:1.16,regen:.82,mult:1.6},
 {name:'极限',tip:'追加侧翼轰炸，首领发动交叉攻击',atk:1.5,hp:1.36,pace:1.25,regen:.67,mult:2.2}
];
export const defaults={version:2,craft:0,paints:craft.map(c=>c.skin),guns:craft.map(c=>c.gun),payloads:craft.map(c=>c.payload),difficulty:1,mode:0,
 options:{volume:.74,music:.54,fx:.74,mute:false,quality:1,shake:.5,assist:true,auto:false,guide:true,reduce:false},
 best:[0,0,0,0],runCount:0,totals:{kill:0,dodge:0,time:0,boss:0,clear:0,combo:0,ring:0},
 progress:{},usage:{craft:craft.map(()=>0),gun:guns.map(()=>0),payload:payloads.map(()=>0)},
 dates:[],dailyBest:{seed:0,score:0},badges:[],recent:[],save:null};
const KEY='suntrace.flier.v2',LEGACY='suntrace.flier.v1';
// Validate sections independently, so a broken checkpoint cannot reset the log.
// Read the original slot once on upgrade and keep it untouched as a fallback.
const number=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isFinite(v)&&v>=0&&v<=max;
const index=(v,max)=>Number.isInteger(v)&&number(v,max);
const config=v=>!!v&&index(v.craft,craft.length-1)&&index(v.mode,3)&&index(v.difficulty,3);
const validKit=v=>[v.gun,v.payload].every((n,i)=>n===undefined||index(n,i?payloads.length-1:guns.length-1));
const history=v=>config(v)&&validKit(v)&&typeof v.date==='string'&&/^\d\d \/ \d\d$/.test(v.date)&&index(v.score,1e12)&&index(v.seed,0x7fffffff)&&typeof v.win==='boolean';
function playable(s){
 if(!config(s)||!validKit(s)||s.mode>1||!index(s.seed,0x7fffffff)||!index(s.wave,3)||!index(s.stage,s.mode?10000:2))return false;
 if(!index(s.score,1e12)||!s.stats||!s.modules||Array.isArray(s.modules)||typeof s.modules!=='object')return false;
 if(!number(s.energy,100)||!number(s.armor,250)||s.armor<1||!index(s.rerolls,4)||typeof s.usedLife!=='boolean')return false;
 if(!['kill','dodge','graze','time','boss','clear','combo','ring','shots','hits','ult','damage'].every(k=>number(s.stats[k],1e12)))return false;
 if(!Object.values(s.stats).every(v=>number(v,1e12)))return false;
 return Object.entries(s.modules).every(([k,v])=>Object.prototype.hasOwnProperty.call(chips,k)&&index(v,chips[k].cap===999?40000:chips[k].cap))
}
export function profile(){
 const d=structuredClone(defaults);
 try{
  const v=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem(LEGACY));
  if(v?.version!==1&&v?.version!==2)return d;
  if(config(v))for(const key of ['craft','mode','difficulty'])d[key]=v[key];
  if(d.mode===3)d.mode=0;
  if(index(v.runCount,1e9))d.runCount=v.runCount;
  for(const [key,max] of [['guns',guns.length-1],['payloads',payloads.length-1],['best',1e12]]){
    d[key]=d[key].map((fallback,i)=>index(v[key]?.[i],max)?v[key][i]:fallback);
  }
  for(let k in d.options){
    const e=v.options?.[k];
    if(typeof d.options[k]==='boolean'?typeof e==='boolean':k==='quality'?index(e,2):number(e,1))d.options[k]=e;
  }
  for(let k in d.totals)if(number(v.totals?.[k]))d.totals[k]=v.totals[k];
  for(const k in d.usage)d.usage[k]=d.usage[k].map((_,i)=>index(v.usage?.[k]?.[i],1e12)?v.usage[k][i]:0);
  if(Array.isArray(v.dates))d.dates=[...new Set(v.dates.filter(x=>index(x,100000)))].slice(-366);
  if(index(v.dailyBest?.seed,100000)&&index(v.dailyBest?.score,1e12))d.dailyBest={seed:v.dailyBest.seed,score:v.dailyBest.score};
  if(Array.isArray(v.recent))d.recent=v.recent.filter(history).slice(0,8).map(row=>({...row,...loadout(row)}));
  if(Array.isArray(v.badges))d.badges=[...new Set(v.badges.filter(k=>medals.some(m=>m[0]===k)))];
  for(const [id,,,,max] of medals)if(index(v.progress?.[id],max))d.progress[id]=v.progress[id];
  if(playable(v.save))d.save={...v.save,...loadout(v.save)};
  d.progress.chain=Math.min(15,Math.max(d.progress.chain||0,d.totals.combo));
  d.progress.ripper=Math.min(25,Math.max(d.progress.ripper||0,d.totals.combo));
  if(d.totals.kill>0)d.progress.first=1;
  if(d.totals.boss>0)d.progress.buster=1;
  track(d,d.save);
  d.paints=d.paints.map((fallback,i)=>{
    const n=v.paints?.[i];
    return index(n,livery.length-1)&&(!unlock[n]||d.badges.includes(unlock[n]))?n:fallback
  })
 }catch{}
 return d
}
export function persist(p){try{
   localStorage.setItem(KEY,JSON.stringify(p));
   return true
 }catch(e){return false}}
