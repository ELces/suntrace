// Each module describes the increment gained by a single install.
export const chips = {
 barrel: {name:'钨芯弹头',en:'TUNGSTEN',cat:0,icon:'laser',cap:4,desc:'主炮伤害提高 25%。'},
 cycle: {name:'极速供弹',en:'OVERCLOCK',cat:0,icon:'fan',cap:3,desc:'主炮射速提高 20%。'},
 prism: {name:'折射棱镜',en:'PRISM',cat:0,icon:'link',cap:3,desc:'命中后向另一目标折射，造成 38% 主炮伤害。叠加可强化折射。'},
 crit: {name:'鹰眼阵列',en:'HAWKEYE',cat:0,icon:'aim',cap:3,desc:'主炮暴击率提高 17 个百分点。暴击造成双倍伤害。'},
 split: {name:'蜂群弹舱',en:'HIVE',cat:1,icon:'missile',cap:3,desc:'弹舱容量 +2。蜂群多发射两枚，鱼雷与脉冲的单发伤害提高。'},
 heat: {name:'红莲战部',en:'WILDFIRE',cat:1,icon:'burst',cap:3,desc:'副武器伤害提高 40%。导弹爆炸波及附近目标。'},
 recycle: {name:'弹舱回路',en:'RELOAD',cat:1,icon:'time',cap:3,desc:'副武器冷却缩短 16%，每次击破再缩短 0.2 秒。'},
 wing: {name:'僚机支援',en:'WINGMAN',cat:1,icon:'drone',cap:2,rare:true,desc:'部署 1 架自主攻击的僚机，自动瞄准并射击。'},
 cell: {name:'聚日透镜',en:'SUN CELL',cat:2,icon:'bolt',cap:3,desc:'能量获取提高 35%，超载额外持续 0.6 秒。'},
 blaze: {name:'日冕风暴',en:'SOLAR FLARE',cat:2,icon:'star',cap:3,rare:true,desc:'超载光束伤害提高 45%，持续灼烧周围敌机。'},
 blink: {name:'相位引擎',en:'PHASE',cat:2,icon:'roll',cap:3,desc:'翻滚冷却缩短 17%。翻滚后主炮强化 45%，持续 1 秒。'},
 ghost: {name:'余晖反击',en:'AFTERGLOW',cat:2,icon:'wing',cap:2,rare:true,desc:'完美闪避时额外发射 4 枚追踪导弹，并恢复 8 点护盾。'},
 shield: {name:'偏转护盾',en:'AEGIS',cat:3,icon:'shield',cap:3,desc:'护盾上限提高 22 点，护盾再生速度提高 50%。'},
 repair: {name:'纳米修复',en:'REPAIR',cat:3,icon:'plus',cap:3,desc:'立即恢复 30 点装甲，此后每击破 5 个目标修复 5 点。'},
 armor: {name:'陶瓷装甲',en:'CERAMIC',cat:3,icon:'shield',cap:3,desc:'装甲上限提高 35 点，并修复 35 点装甲。'},
 reactor: {name:'不熄之火',en:'PHOENIX',cat:3,icon:'burst',cap:1,rare:true,desc:'每次行动限一次。受到致命伤害时恢复 55% 装甲并清除弹幕。'},
 cache: {name:'前线补给',en:'RESUPPLY',cat:3,icon:'plus',cap:999,desc:'恢复所有装甲并获得 3,000 分。'},
 focus: {name:'火力校准',en:'CALIBER',cat:0,icon:'laser',cap:999,desc:'主炮、副武器和超载光束伤害提高 8%。'},
 over: {name:'满载出击',en:'FULL CHARGE',cat:2,icon:'bolt',cap:999,desc:'立即充满超载能量，获得 2,000 分。'}
};
export const families=[
 {name:'主炮',color:'#ff935f'},{name:'支援',color:'#60ddff'},{name:'超载',color:'#ceabff'},{name:'生存',color:'#68e6bf'}
];
// A pair is activated as soon as both modules are installed.
export const pairs=[
 {id:'fury',a:'barrel',b:'cycle',icon:'laser',name:'弹幕引擎',desc:'5 连击后主炮伤害提高 25%'},
 {id:'echo',a:'wing',b:'prism',icon:'drone',name:'镜像编队',desc:'僚机伤害提高 60%'},
 {id:'flux',a:'ghost',b:'blink',icon:'roll',name:'空中舞步',desc:'完美闪避额外获得 20 能量'},
 {id:'nova',a:'cell',b:'blaze',icon:'star',name:'恒星再生',desc:'释放超载时修复 18 点装甲'},
 {id:'bombard',a:'heat',b:'split',icon:'burst',name:'饱和打击',desc:'副武器的冷却时间缩短 25%'},
 {id:'bastion',a:'armor',b:'shield',icon:'shield',name:'不落要塞',desc:'受击后护盾提前 2.5 秒再生'}
];
export const medalTabs=['飞行技巧','航线挑战','机库精通','联队生涯'];
const single=key=>s=>s?.stats?.[key]||0;
const career=key=>(s,p)=>p?.totals?.[key]||0;
const collection=key=>(s,p)=>p?.usage?.[key]?.filter(n=>n>0).length||0;
const progress=(mode,difficulty=0)=>s=>s?.mode===mode&&s.difficulty>=difficulty?s.stats.boss:0;
const specialty=(i,key)=>s=>s?.craft===i?s.stats[key]||0:0;
// Stable string ids keep existing medals and their corresponding paints.
export const medals=[
 ['first','初试锋芒','首次击破敌机','play',1,single('kill')],
 ['dodge','刹那之间','单次行动完美闪避 3 次','roll',3,single('dodge')],
 ['chain','长空连击','达成 15 连击','link',15,single('combo')],
 ['gates','穿针引线','单次行动穿过 8 道光环','wing',8,single('ring')],
 ['graze','贴地掠影','单次行动擦弹 20 次','bolt',20,single('graze')],
 ['clean','无瑕航迹','无伤击破一名首领','shield',1,single('clean')],
 ['solar','耀斑爆发','单次行动释放 5 次超载','star',5,single('ult')],
 ['ripper','制空权','达成 25 连击','aim',25,single('combo')],

 ['buster','破阵者','击破首个首领','burst',1,single('boss')],
 ['sun','逐日者','通关剧情战役','star',3,progress(0)],
 ['ace','日蚀王牌','王牌及以上难度通关战役','trophy',3,progress(0,2)],
 ['loop','无尽黎明','无尽巡猎单局击破 4 名首领','medal',4,progress(1)],
 ['rush','势如破竹','通关首领连战','aim',3,progress(2)],
 ['speed','闪电战','75 秒内通过首领连战','time',1,s=>+(s?.mode===2&&s.stats.boss===3&&s.stats.clear===1&&s.stats.time<=75)],
 ['daily','今日之星','完成一次每日特训','time',1,progress(3)],
 ['eclipse','逆日而行','极限难度通关剧情战役','trophy',3,progress(0,3)],

 ['fleet','全员出击','用全部 6 款战机各击破敌机','hangar',6,collection('craft')],
 ['guns','枪炮大师','用全部 6 款主炮各击破敌机','laser',6,collection('gun')],
 ['pods','弹舱专家','用全部 3 款副武器各击破敌机','missile',3,collection('payload')],
 ['owl','暗夜舞者','夜鸮单次行动完美闪避 5 次','roll',5,specialty(3,'dodge')],
 ['pilot','青云之上','青鸾单次行动靠僚机击破 10 架','drone',10,specialty(4,'assist')],
 ['whale','深空巨兽','白鲸单次行动击破 4 个核心','burst',4,specialty(5,'cores')],
 ['fusion','协同效应','同时激活 2 组模块联动','link',2,single('pairs')],
 ['engineer','首席工程师','单次行动装配 10 个模块','settings',10,s=>Object.values(s?.modules||{}).reduce((a,b)=>a+b,0)],

 ['century','百战飞将','累计击破 100 架敌机','aim',100,career('kill')],
 ['veteran','群星陨落','累计击破 1,000 架敌机','star',1000,career('kill')],
 ['hunter','首领猎手','累计击破 15 名首领','trophy',15,career('boss')],
 ['wind','御风而行','累计完美闪避 50 次','roll',50,career('dodge')],
 ['rings','金色航道','累计穿过 50 道光环','wing',50,career('ring')],
 ['vigil','七日之约','完成 7 个不同日期的特训','time',7,(s,p)=>p?.dates?.length||0],
 ['return','胜利归航','累计通关 5 次','medal',5,career('clear')],
 ['hundred','六位数','单次行动获得 100,000 分','chart',100000,s=>s?.score||0]
];
export {unlock} from './arsenal.js';
export function awards(s,p){
 return medals.filter(([id,,, ,goal,get])=>get(s,p)>=goal).map(m=>m[0])
}
export function track(p,s){
 const fresh=[];
 for(const [key,,,,goal,get] of medals){
    const v=p.badges.includes(key)?goal:Math.min(goal,Math.max(p.progress[key]||0,get(s,p)));
    p.progress[key]=v;
    if(v===goal&&!p.badges.includes(key)){p.badges.push(key);fresh.push(key)}
 }
 return fresh
}
export const enemies={
 scout:{name:'巡弋机',hp:52,wide:.154,r:.053,points:120},
 bomber:{name:'重型炮艇',hp:155,wide:.242,r:.081,points:270},
 sniper:{name:'狙击机',hp:82,wide:.176,r:.064,points:220},
 talon:{name:'扑翼机',hp:38,wide:.133,r:.051,points:150},
 relay:{name:'浮游母机',hp:263,wide:.268,r:.092,points:390},
 mine:{name:'拦截雷',hp:21,wide:.09,r:.034,points:60},
 shield:{name:'护盾核心',hp:235,wide:.126,r:.06,points:310},
 boss:{name:'日镜守卫',hp:2800,wide:.991,r:.175,points:3800}
};
