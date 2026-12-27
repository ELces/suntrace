// Each module describes the increment gained by a single install.
export const chips = {
 barrel: {name:'钨芯弹头',en:'TUNGSTEN',cat:0,icon:'laser',cap:4,desc:'主炮伤害提高 25%。'},
 cycle: {name:'极速供弹',en:'OVERCLOCK',cat:0,icon:'fan',cap:3,desc:'主炮射速提高 20%。'},
 prism: {name:'折射棱镜',en:'PRISM',cat:0,icon:'link',cap:3,desc:'命中后向另一目标折射，造成 38% 主炮伤害。叠加可强化折射。'},
 crit: {name:'鹰眼阵列',en:'HAWKEYE',cat:0,icon:'aim',cap:3,desc:'主炮暴击率提高 17 个百分点。暴击造成双倍伤害。'},
 split: {name:'蜂群弹舱',en:'HIVE',cat:1,icon:'missile',cap:3,desc:'每轮齐射多发射 2 枚导弹。'},
 heat: {name:'红莲战部',en:'WILDFIRE',cat:1,icon:'burst',cap:3,desc:'导弹伤害提高 40%，爆炸同时波及附近目标。'},
 recycle: {name:'弹舱回路',en:'RELOAD',cat:1,icon:'time',cap:3,desc:'导弹冷却缩短 16%，每次击破再缩短 0.2 秒。'},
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
 focus: {name:'火力校准',en:'CALIBER',cat:0,icon:'laser',cap:999,desc:'主炮、导弹和超载光束伤害提高 8%。'},
 over: {name:'满载出击',en:'FULL CHARGE',cat:2,icon:'bolt',cap:999,desc:'立即充满超载能量，获得 2,000 分。'}
};
export const families=[
 {name:'主炮',color:'#ff935f'},{name:'支援',color:'#60ddff'},{name:'超载',color:'#ceabff'},{name:'生存',color:'#68e6bf'}
];
export const medals=[
 ['first','初试锋芒','首次击破敌机','play'],
 ['dodge','刹那之间','单次行动完美闪避 3 次','roll'],
 ['chain','长空连击','达成 15 连击','link'],
 ['gates','穿针引线','单次行动穿过 8 道光环','wing'],
 ['buster','破阵者','击毁首个首领 · 解锁夜樱涂装','burst'],
 ['sun','逐日者','通关剧情战役 · 解锁极地涂装','star'],
 ['ace','日蚀王牌','王牌难度通关 · 解锁曜金涂装','trophy'],
 ['loop','无尽黎明','无尽巡猎中击毁 4 个首领','medal']
];
export const unlock=['','','','buster','sun','ace'];
export function awards(s){
 let t=s.stats;
 return [t.kill>=1,t.dodge>=3,t.combo>=15,t.ring>=8,t.boss>=1,!s.mode&&t.boss>=3,!s.mode&&s.difficulty===2&&t.boss>=3,!!s.mode&&t.boss>=4].flatMap((v,i)=>v?[medals[i][0]]:[])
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
