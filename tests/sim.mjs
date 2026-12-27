import {Battle} from '../src/battle.js';
import {rng,clamp} from '../src/math.js';
import assert from 'node:assert/strict';
export function run({craft=0,gun,payload,difficulty=1,mode=0,style='cruise',seed=888,log=false,limit=6}={}){
 let b=new Battle({craft,difficulty,mode,seed,gun,payload});
 const random=rng(seed+1776);let start=0,took=0,first=0;
 let target=null,aim={x:.5,y:.3},gate=null;
 let states=[];
 for(let frame=0;frame<=60*1100;frame++){
    const s=b.s,p=b.p,t=b.t;
    let inpt={fire:true,missile:true,burst:s.energy>99&&(b.enemies.length>=4||b.boss)};
    if(style==='basic')inpt={fire:true};
    if(style==='cruise'||style==='expert'||style==='human'){
      inpt.dx=Math.sign(Math.cos(t*1.18));inpt.dy=.44*Math.cos(t*1.65);
      if(p.x<.092)inpt.dx=1;
      if(p.x>.908)inpt.dx=-1;
      if(style==='human'){
        if(frame%10===0)target=b.candidates().find(e=>e.id===target?.id)||b.candidates().sort((a,c)=>b.priority(a)-b.priority(c))[0];
        if(target){aim.x+=(target.x-aim.x)*.145;aim.y+=(target.y-aim.y)*.145}
        inpt.aim=aim;
        inpt.missile=frame%145===0;
        inpt.burst=inpt.burst&&frame%80===0;
        inpt.roll=frame%182===0;
        if(Math.sin(t*1.77)>.219){inpt.dx=0;inpt.dy=0}
      }
      if(style==='expert'){
        let danger=b.bullets.find(o=>o.u>.68&&b.distance(p,o)<.109)||b.hazards.find(h=>h.warm-h.age<.22&&b.distance(h,p)<h.r+.15)||b.enemies.find(e=>e.dive>.66);
        inpt.roll=Boolean(danger);
        let n=frame%60;
        if(n===0||!gate||gate.entered)gate=b.gates.find(g=>!g.entered);
        if(gate)inpt.goal={x:gate.target,y:gate.alt};
      }
    }
    b.step(1/60,inpt);
    b.events=[];
    assert(Number.isFinite(p.x+p.y+s.armor+p.shield+s.score));
    assert(b.enemies.length<50);
    if(b.state==='choice'||b.dead||b.state==='victory'){
      let snap=[s.stage,s.wave,Math.round(t-start),s.armor,Math.round(s.stats.damage-took),s.stats.kill,s.stats.dodge];
      states.push(snap);start=t;took=s.stats.damage;
      if(log)console.log(snap.join('  '),b.state,b.choices?.join(' / '));
      if(b.stopped&&b.state!=='choice'||(mode===1&&s.stats.boss>=limit))break;
      if(style==='expert'){
        let want=['wing','barrel','cycle','crit','shield','prism','cell','blaze','heat','split','repair','armor'];
        let found=want.find(k=>b.choices.includes(k));
        b.choose(Math.max(0,b.choices.indexOf(found)));
      }else b.choose(Math.floor(random()*3));
    }
    if(frame===60*1100){console.log('stuck',b.enemies.map(e=>[e.hp,e.id,e.type]),b.state);break}
 }
 return {state:b.state,stats:b.stats,waves:states.length,dur:b.t,score:b.s.score,end:b.s.stage+'.'+b.s.wave}
}
if(process.argv[2]==='all'){
 for(let style of ['basic','stationary','human','cruise','expert']){
   for(let difficulty of [0,1,2,3]){
     let group=[];
     for(let craft of [0,1,2,3,4,5])for(let seed of [2,81,86])group.push(run({style,difficulty,craft,seed}));
     let mean=f=>Math.round(group.reduce((n,r)=>n+f(r),0)/group.length*10)/10;
     console.log(style,difficulty,'clears',group.filter(a=>a.state==='victory').length+'/'+group.length,group.map(g=>g.end).join(' '),'dmg',mean(r=>r.stats.damage),'time',mean(r=>r.dur))
   }
 }
}else if(process.argv[2]==='log'){
 console.log(run({style:'human',log:true}));
 console.log(run({style:'expert',log:true}));
}
