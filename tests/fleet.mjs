import assert from 'node:assert/strict';
import {run} from './sim.mjs';
import {craft,guns,payloads,daily} from '../src/arsenal.js';
import {fighter,schemes} from '../src/fighter.js';
import {Battle} from '../src/battle.js';
for(let i in craft)for(let j in schemes){
  const g=fighter(+i,+j);
  assert(g.boundingSphere.radius>4&&g.boundingSphere.radius<8);
  for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite));
  g.dispose()
}
let flights=[];
for(let i=0;i<craft.length;i++)for(let gun=0;gun<guns.length;gun++)for(let payload=0;payload<payloads.length;payload++){
  const args={craft:i,gun,payload,mode:2,difficulty:1,style:'expert',seed:89};
  const b=new Battle(args);
  assert(b.temporary);assert.equal(b.gun,guns[gun]);assert.equal(b.payload,payloads[payload]);
  let r=run(args);
  assert.equal(r.state,'victory',JSON.stringify(args));assert.equal(r.waves,3);
  flights.push({...args,dur:Math.round(r.dur),score:r.score})
}
for(let [k,a] of Object.entries({craft,gun:guns,payload:payloads}))console.log(k,a.map((c,i)=>{
   const list=flights.filter(f=>f[k]===i);
   return c.name+' '+Math.round(list.reduce((a,b)=>a+b.dur,0)/list.length)+'s'
}).join(', '));
for(let j=0;j<42;j++){
  let cfg=daily(20700+j);
  const b=new Battle(cfg);
  assert.equal(b.level,cfg.sector);
  assert.equal(b.s.craft,cfg.craft);
  const r=run({...cfg,style:'expert'});
  assert.equal(r.state,'victory',JSON.stringify(cfg));assert.equal(r.waves,3);
}
console.log(flights.length,'boss rush loadouts and 42 days cleared by the scripted expert.');
for(let craft=0;craft<6;craft++){
  const r=run({craft,difficulty:3,style:'expert',seed:91});
  assert.equal(r.state,'victory','Extreme clear for '+craft);
}
console.log('6 extreme campaign runs passed.');
