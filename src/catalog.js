import {chips,medals} from './modules.js';
export const craft=[
 {name:'赤隼',id:'XF-07',en:'FALCON',type:'均衡型战机',weapon:'双联脉冲炮',desc:'双炮交替射击，火力和机动性均衡。擦弹时额外获得 30% 能量。',hp:110,shield:32,rate:10,damage:10,velocity:.69,roll:1.65,reload:5.6,rack:5,gain:1.3,bars:[77,78,76]},
 {name:'蓝闪',id:'VX-12',en:'SWIFT',type:'高速截击机',weapon:'高频磁轨炮',desc:'高速连射，精准命中核心时伤害更高。翻滚冷却短，适合贴近弹幕飞行。',hp:82,shield:24,rate:16,damage:6.6,velocity:.86,roll:1.08,reload:5.1,rack:4,gain:1,bars:[83,98,54]},
 {name:'金砧',id:'HB-26',en:'ANVIL',type:'重装歼击机',weapon:'爆裂重炮',desc:'重炮命中后对附近敌人造成溅射伤害。配备重型装甲和七联装导弹。',hp:145,shield:44,rate:4.5,damage:20.5,velocity:.574,roll:1.98,reload:6.2,rack:7,gain:1,bars:[96,58,99]}
];
export const livery=['熔岩白','深海蓝','砂岩金','夜樱','极地','曜金'];
export const missions=[
 {name:'晨曦云海',en:'DAWN SEA',boss:'裂风者',bossEN:'GALE',objective:'穿越云海，摧毁拦截舰，重启第一座日镜。',brief:'这里是灯塔。第一座日镜失联，护航舰队需要一条通路。',outro:'第一座日镜重新上线。我们在雷暴里收到了幸存者的信号。'},
 {name:'雷暴浮城',en:'STORM CITY',boss:'鸣雷之眼',bossEN:'TEMPEST',objective:'突破雷幕，在浮城上空救出被困的运输船。',brief:'信号就在云层下方。小心，雷暴里藏着狙击机。',outro:'运输船已脱离风暴。最后的日镜正在吞噬整片天空。'},
 {name:'日蚀环带',en:'ECLIPSE',boss:'蚀日王冠',bossEN:'CORONA',objective:'突入轨道环，解除日镜封锁，点亮归途。',brief:'最后一道防线了。穿过日蚀，把大家带回家。',outro:'日镜全部复位。看到了吗？地平线的那一端，城市又亮起来了。'}
];
export const diffs=[
 {name:'巡航',tip:'伤害降低，自动修复更快',atk:.65,hp:.78,pace:.88,regen:1.42,mult:.75},
 {name:'标准',tip:'推荐初次飞行，均衡挑战',atk:1,hp:1,pace:1,regen:1,mult:1},
 {name:'王牌',tip:'更密集的弹幕，更高的得分',atk:1.32,hp:1.28,pace:1.19,regen:.75,mult:1.6}
];
export const defaults={version:1,craft:0,paints:[0,1,2],difficulty:1,mode:0,
 options:{volume:.74,music:.54,fx:.74,mute:false,quality:1,shake:.5,assist:true,auto:false,guide:true,reduce:false},
 best:[0,0],runCount:0,totals:{kill:0,dodge:0,time:0,boss:0,clear:0,combo:0,ring:0},badges:[],recent:[],save:null};
const KEY='suntrace.flier.v1';
// Local storage is optional. Discard invalid sections individually so that e.g.
// a damaged checkpoint cannot keep the settings or flight log from loading.
const number=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isFinite(v)&&v>=0&&v<=max;
const index=(v,max)=>Number.isInteger(v)&&number(v,max);
const config=v=>!!v&&index(v.craft,2)&&index(v.mode,1)&&index(v.difficulty,2);
const history=v=>config(v)&&typeof v.date==='string'&&/^\d\d \/ \d\d$/.test(v.date)&&index(v.score,1e12)&&index(v.seed,0x7fffffff)&&typeof v.win==='boolean';
function playable(s){
 if(!config(s)||!index(s.seed,0x7fffffff)||!index(s.wave,3)||!index(s.stage,s.mode?10000:2))return false;
 if(!index(s.score,1e12)||!s.stats||!s.modules||Array.isArray(s.modules)||typeof s.modules!=='object')return false;
 if(!number(s.energy,100)||!number(s.armor,250)||s.armor<1||!index(s.rerolls,4)||typeof s.usedLife!=='boolean')return false;
 if(!['kill','dodge','graze','time','boss','clear','combo','ring','shots','hits','ult','damage'].every(k=>number(s.stats[k],1e12)))return false;
 return Object.entries(s.modules).every(([k,v])=>Object.prototype.hasOwnProperty.call(chips,k)&&index(v,chips[k].cap===999?40000:chips[k].cap))
}
export function profile(){
 const d=structuredClone(defaults);
 try{
  const v=JSON.parse(localStorage.getItem(KEY));
  if(v?.version!==1)return d;
  if(config(v))for(const key of ['craft','mode','difficulty'])d[key]=v[key];
  if(index(v.runCount,1e9))d.runCount=v.runCount;
  d.paints=d.paints.map((fallback,i)=>index(v.paints?.[i],5)?v.paints[i]:fallback);
  d.best=d.best.map((fallback,i)=>index(v.best?.[i],1e12)?v.best[i]:fallback);
  for(let k in d.options){
    const e=v.options?.[k];
    if(typeof d.options[k]==='boolean'?typeof e==='boolean':k==='quality'?index(e,2):number(e,1))d.options[k]=e;
  }
  for(let k in d.totals)if(number(v.totals?.[k]))d.totals[k]=v.totals[k];
  if(Array.isArray(v.recent))d.recent=v.recent.filter(history).slice(0,8);
  if(Array.isArray(v.badges))d.badges=medals.map(m=>m[0]).filter(k=>v.badges.includes(k));
  if(playable(v.save))d.save=v.save;
 }catch{}
 return d
}
export function persist(p){try{
   localStorage.setItem(KEY,JSON.stringify(p));
   return true
 }catch(e){return false}}
