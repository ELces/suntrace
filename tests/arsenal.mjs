import assert from 'node:assert/strict';
import {Battle} from '../src/battle.js';
import {profile,persist,defaults} from '../src/catalog.js';
import {medals,track,pairs,awards} from '../src/modules.js';
import {craft,guns,payloads,livery,unlock,matches,loadout,daily,today} from '../src/arsenal.js';
import {invitation,shareURL} from '../src/share.js';
import {schemes} from '../src/fighter.js';
const base={craft:0,difficulty:1,mode:0,seed:314159};
const memory=new Map();
globalThis.localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
globalThis.location={protocol:'https:',href:'https://example.com/suntrace/?preview=1'};
const legacy='suntrace.flier.v1';
const old={version:1,craft:2,difficulty:2,mode:0,paints:[4,3,5],best:[57890,78213],
 badges:['ace','sun','buster','first'],options:{auto:true},totals:{kill:147,boss:4,combo:17},
 save:new Battle({...base,craft:2,difficulty:2}).checkpoint};
old.save.stage=1;old.save.wave=2;old.save.score=30418;old.save.modules={prism:1,split:2};
for(const k of ['primary','secondary','assist','pairs','pickups','cores','clean'])delete old.save.stats[k];
delete old.save.gun;delete old.save.payload;
const before=JSON.stringify(old);
memory.set(legacy,before);
let p=profile();
assert.equal(p.version,2);assert.equal(p.options.auto,true);
assert.deepEqual(p.paints,[4,3,5,6,7,8]);assert.deepEqual(p.best,[57890,78213,0,0]);
assert(matches(p));assert.equal(p.save.gun,2);assert.equal(p.save.payload,0);
assert.equal(p.save.score,30418);assert(p.badges.includes('century'));assert(p.badges.includes('chain'));
assert.equal(p.progress.veteran,147);
const resumed=new Battle(base,p.save);
assert.equal(resumed.level,1);assert.equal(resumed.s.wave,2);
assert.equal(resumed.stats.assist,0);assert.equal(resumed.rack,11);
p.guns[2]=4;assert(!matches(p));assert(persist(p));assert.equal(memory.get(legacy),before);
assert.deepEqual(profile(),p);
memory.set('suntrace.flier.v2',JSON.stringify({...p,guns:['wrong',{},undefined,14],save:{...p.save,gun:6},recent:[{...p.save,win:true,date:'<x>'}]}));
const repaired=profile();assert.equal(repaired.save,null);assert.deepEqual(repaired.guns,defaults.guns);
assert.equal(repaired.recent.length,0);assert.equal(repaired.totals.kill,147);
assert.equal(schemes.length,livery.length);assert.equal(livery.length,unlock.length);
assert.equal(new Set(medals.map(m=>m[0])).size,32);
assert.equal(unlock.filter(Boolean).length,9);
for(const k of unlock.filter(Boolean))assert(medals.some(m=>m[0]===k));
assert.equal(today(Date.parse('2026-12-27T16:00:00.000Z')),today(Date.parse('2026-12-27T15:59:59.999Z'))+1);
for(let j=20400;j<20460;j++){
 const d=daily(j),b=new Battle(d);
 assert.deepEqual(d,b.drill);assert.equal(b.s.wave,1);
 const hash=new URL(shareURL({...b.s,score:25674})).hash;
 const oldLink=invitation(hash);
 assert.equal(oldLink.score,25674);assert.equal(b.s.craft,oldLink.craft);
 assert.deepEqual(loadout(d),loadout(oldLink));assert.deepEqual(b.plan,new Battle(oldLink).plan);
}
assert.equal(invitation('#vs=87.0.0.3.33.6.2'),null);
assert.equal(invitation('#vs=87.0.0.1.32.5.3'),null);
assert.equal(invitation('#vs=87.6.0.1.32.5.1'),null);
assert.equal(invitation('#vs=87.5.3.1.32'),null);
const make=(cfg={})=>{
 const b=new Battle({...base,...cfg});
 b.enter('fight');b.plan=[];b.enemies=[];b.events=[];return b
};
function dummy(b,x=.5,y=.3,hp=10000){
 const e=b.spawn('scout',x,y,0,0,{x,y,hp,max:hp,active:true,scale:1});
 if(!b.target)b.target=e;
 return e
}
const twin=make(),first=dummy(twin);twin.random=()=>.9;
for(let i=0;i<5;i++)twin.shoot();
assert(Math.abs(first.damageTaken-6*twin.power)<1e-6);
const fast=make({gun:1});fast.p.reload=1;dummy(fast,.5,.31,1);fast.shoot();
assert.equal(fast.p.reload,.7);assert.equal(fast.stats.primary,1);
const splash=make({gun:2}),a=dummy(splash),a2=dummy(splash,.54);
splash.shoot();assert(a2.hp<a2.max&&a.hp<a2.hp);
const shotgun=near=>{const x=make({gun:3});x.random=()=>.99;const t=dummy(x,near?.5:.095,near?.61:.2);x.shoot();assert.equal(x.events.filter(e=>e.type==='shot').length,5);return t.damageTaken};
assert.equal(shotgun(true),shotgun(false)*1.75);
const arc=make({gun:4});for(let k=0;k<6;k++)dummy(arc,.32+.054*k);
arc.shoot();assert.equal(arc.enemies.filter(o=>o.damageTaken>0).length,4);
const laser=make({gun:5});dummy(laser);
for(let j=0;j<110;j++)laser.weapons(1/60,{fire:true});
assert(laser.p.focus>.999);laser.weapons(1/60,{});assert.equal(laser.p.focus,0);
for(let payload=0;payload<3;payload++){
 const b=make({payload});const t=dummy(b);
 b.orb(t);b.hazard(t,'bomb',.5,.7,.12,1,.2,23);
 assert(b.volley(b.rack));assert.equal(b.p.reload,b.reloadTime);
 assert.equal(b.missiles.length,[5,1,0][payload]);
 if(payload===2){assert(b.staticTime>0);assert.equal(b.bullets.length+b.hazards.length,0)}
 for(let i=0;i<90;i++)b.updateMissiles(1/60);
 assert(t.damageTaken>0);assert.equal(b.missiles.length,0)
}
const ship=make({craft:5,payload:1});ship.spawnBoss();ship.moveBoss(0,1);ship.target=ship.boss;
ship.volley(ship.rack);for(let j=0;j<60;j++)ship.updateMissiles(1/60);
assert.equal(ship.boss.damageTaken,46*ship.rack);
const target=ship.boss.nodes[0];ship.p.shield=0;ship.hurtEnemy(target,1e6);assert.equal(ship.p.shield,20);
const owl=make({craft:3});owl.p.reload=5;const start=owl.power;owl.move(.01,{roll:true});assert(owl.power>start);owl.perfect();assert.equal(owl.p.reload,0);
const squad=make({craft:4});squad.s.modules.wing=2;assert.equal(squad.wingCount,3);
assert.equal(new Set([0,1,2].map(i=>squad.wingman(i).x)).size,3);
const linked=make();
for(const pair of pairs){
 linked.s.modules[pair.a]=linked.s.modules[pair.b]=1;linked.rebuild();assert(linked.active[pair.id])
}
assert.equal(linked.links.length,6);assert(awards(linked.s).includes('fusion'));
linked.s.armor=21;linked.s.energy=100;linked.weapons(.01,{burst:true});assert.equal(linked.s.armor,39);
const hazard=make({difficulty:3});dummy(hazard);hazard.crossfire(7);assert.equal(hazard.hazards.length,3);
const caps=make();caps.s.armor=21;caps.drop(caps.p);caps.supplies(.17);
assert.equal(caps.stats.pickups,1);assert.equal(caps.s.armor,39);assert.equal(caps.pickups.length,0);
p=structuredClone(defaults);const merit=make({difficulty:3});merit.stats.boss=3;merit.stats.combo=21;
for(const group of Object.values(p.usage))group.fill(1);
let won=track(p,merit.s);
for(const id of ['buster','sun','ace','eclipse','chain','fleet','guns','pods'])assert(won.includes(id));
assert.equal(p.progress.ripper,21);assert.deepEqual(track(p,merit.s),[]);track(p,make().s);assert.equal(p.progress.ripper,21);
for(let i=0;i<craft.length;i++){
 const b=new Battle({...base,craft:i,trial:true,settings:{auto:true}});
 let phase1=0;
 for(let t=0;t<2020&&!b.stopped;t++){
   b.step(1/60,{missile:true,burst:true});b.events=[];
   if(!b.trialPhase)phase1=b.totalDamage
 }
 assert.equal(b.state,'victory');assert.equal(b.elapsed,30);assert(b.temporary);
 assert(b.totalDamage>phase1&&phase1>0&&b.stats.kill>0&&b.stats.shots>=b.stats.hits);
 console.log(craft[i].name,'targets',b.stats.kill,'formation',Math.round(phase1),'heavy',Math.round(b.totalDamage-phase1))
}
console.log('Profiles, rewards, weapon mechanics, modules, daily rotation, challenges, drops, hazards and trial flights passed.');
