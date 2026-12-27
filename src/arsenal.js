// Flight characteristics belong to the airframe. A weapon keeps its behaviour
// and cadence when mounted on a different airframe.
export const guns=[
 {name:'双联脉冲炮',en:'PULSE',icon:'laser',role:'均衡',rate:10,damage:10.4,color:'#51ceff',desc:'双管交替开火。连续命中同一目标，每第 5 发造成双倍伤害。'},
 {name:'高频磁轨炮',en:'RAIL',icon:'aim',role:'速射',rate:16,damage:7,color:'#4bfde8',desc:'高射速磁轨弹。击破敌机时节省 0.3 秒副武器冷却。'},
 {name:'爆裂重炮',en:'HOWITZER',icon:'burst',role:'范围',rate:4.5,damage:23.5,color:'#ff9732',desc:'高爆弹命中后炸开，对附近敌人造成 55% 溅射伤害。'},
 {name:'碎星霰弹',en:'SHRAPNEL',icon:'fan',role:'近战',rate:3,damage:34,color:'#ff85bd',desc:'五束弹片扫射邻近目标。越靠近主目标，伤害越高，最多提高 75%。'},
 {name:'弧光电链',en:'ARC',icon:'bolt',role:'群攻',rate:6,damage:16,color:'#c3a1ff',desc:'电弧最多跳向 3 架邻近敌机。额外目标分别受到 75%、50%、35% 伤害。'},
 {name:'聚核光束',en:'LANCE',icon:'star',role:'集火',rate:12,damage:6.5,color:'#ffda68',desc:'持续锁定同一目标 1.5 秒后火力翻倍。换目标或停火时重新聚能。'}
];
export const payloads=[
 {name:'蜂群导弹',icon:'missile',en:'SWARM',mult:1,color:'#ffc779',role:'多重锁定',desc:'自动分配追踪导弹。目标被击破后，弹群会寻找下一个目标。'},
 {name:'破城鱼雷',icon:'burst',en:'SIEGE',mult:1.17,color:'#ff8565',role:'穿盾爆破',desc:'将整舱弹药合为一发，穿透首领护盾，波及周围目标。优先攻击锁定目标。'},
 {name:'静电脉冲',icon:'bolt',en:'EMP',mult:1.46,color:'#69faff',role:'清弹控场',desc:'清除敌弹与预警，打击所有目标，并使敌方减速 55%，持续 1.8 秒。'}
];
export const craft=[
 {name:'赤隼',id:'XF-07',en:'FALCON',type:'均衡型战机',skill:'逐光',icon:'bolt',desc:'擦弹与完美闪避额外获得 30% 能量。适合频繁释放日冕超载。',hp:110,shield:32,velocity:.69,roll:1.65,reload:5.6,rack:5,gain:1.3,power:1,bars:[78,78,76],gun:0,payload:0,skin:0},
 {name:'蓝闪',id:'VX-12',en:'SWIFT',type:'高速截击机',skill:'鹰击',icon:'aim',desc:'瞄准核心时暴击率提高 17 个百分点。翻滚冷却极短，适合追击。',hp:82,shield:24,velocity:.86,roll:1.08,reload:5.1,rack:4,gain:1,power:.97,bars:[88,98,54],gun:1,payload:0,skin:1},
 {name:'金砧',id:'HB-26',en:'ANVIL',type:'重装歼击机',skill:'壁垒',icon:'shield',desc:'拥有最厚装甲与七联弹舱。护盾耗尽后，受到的伤害降低 20%。',hp:145,shield:44,velocity:.574,roll:1.98,reload:6.2,rack:7,gain:1,power:.98,bars:[83,58,99],gun:2,payload:0,skin:2},
 {name:'夜鸮',id:'NX-31',en:'SPECTER',type:'隐身突击机',skill:'影袭',icon:'roll',desc:'翻滚后的 1.2 秒内主炮伤害提高 35%。完美闪避可立即装填副武器。',hp:86,shield:27,velocity:.79,roll:1.49,reload:6.1,rack:4,gain:1,power:.92,bars:[91,92,58],gun:3,payload:1,skin:6},
 {name:'青鸾',id:'AV-19',en:'SYLPH',type:'协同指挥机',skill:'伴飞',icon:'drone',desc:'自带 1 架自主攻击的僚机，可扩编至 3 架。僚机在超载时也能开火。',hp:94,shield:36,velocity:.718,roll:1.72,reload:5.4,rack:4,gain:1,power:.91,bars:[81,83,69],gun:4,payload:2,skin:7},
 {name:'白鲸',id:'BR-44',en:'BELUGA',type:'双体攻坚机',skill:'破晓',icon:'burst',desc:'主炮攻击护盾核心与首领时，伤害提高 25%。每击破一个核心恢复 20 点护盾。',hp:118,shield:49,velocity:.607,roll:1.9,reload:6.25,rack:6,gain:1,power:.97,bars:[95,66,89],gun:5,payload:1,skin:8}
];
export const livery=['熔岩白','深海蓝','砂岩金','夜樱','极地','曜金','幽紫','青瓷','云鲸','赤焰','流萤','绯霞','雷霆','星河','日冕'];
export const unlock=['','','','buster','sun','ace','','','','chain','fleet','daily','rush','veteran','eclipse'];
export const modes=['剧情战役','无尽巡猎','首领连战','每日特训'];
export const modeIcons=['route','trophy','aim','time'];
export const rules=[
 {name:'太阳风暴',icon:'star',desc:'超载蓄能速度翻倍，敌人的火力节奏加快 15%。'},
 {name:'弹药倾泻',icon:'missile',desc:'副武器冷却减半，敌机耐久提高 20%。'},
 {name:'刀锋飞行',icon:'roll',desc:'翻滚冷却减半，完美闪避额外获得 500 基础分。'},
 {name:'镜面追击',icon:'link',desc:'携带两级折射棱镜起飞。敌方攻击节奏加快 20%。'},
 {name:'双星护航',icon:'drone',desc:'额外部署两架僚机，护盾容量减半。'},
 {name:'玻璃大炮',icon:'burst',desc:'主炮伤害提高 60%，受到的伤害提高 40%。'}
];
// A shared calendar day (UTC+8) makes daily flights identical on a static site.
export const today=(now=Date.now())=>Math.floor((now+8*3600000)/86400000);
export function daily(seed=today()){
 const mix=(n,s)=>{let x=Math.imul(n^(s*0x9e3779b9),0x21f0aaad);x=Math.imul(x^(x>>>16),0x735a2d97);return (x^(x>>>16))>>>0};
 const pick=(i,n)=>mix(Math.floor(seed/n),i)%n;
 // Deterministic permutations in blocks of six days.
 const six=i=>(pick(i,6)+seed*(i%2?5:1))%6;
 return {seed,mode:3,difficulty:1,craft:six(3),gun:six(4),payload:(seed+pick(5,3))%3,sector:(seed+pick(6,3))%3,rule:six(1)}
}
export function loadout(cfg){
 const c=craft[cfg.craft];
 return {gun:cfg.gun??cfg.guns?.[cfg.craft]??c.gun,payload:cfg.payload??cfg.payloads?.[cfg.craft]??c.payload}
}
export function matches(p){
 const s=p.save;
 if(!s||s.mode!==p.mode||s.craft!==p.craft||s.difficulty!==p.difficulty)return false;
 const a=loadout(s),b=loadout(p);
 return a.gun===b.gun&&a.payload===b.payload
}
