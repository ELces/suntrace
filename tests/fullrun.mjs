import {launch} from './helper.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {serve} from './serve.mjs';
const host=await serve('web-test');
const {browser,page,wait,shot,errors}=await launch({w:1600,h:900,file:host.url});
const output=label=>fs.appendFileSync('shots/playtest.log',JSON.stringify(label)+'\n');
const click=async act=>page.locator('[data-act="'+act+'"]').first().click({timeout:6000});
const metrics=()=>page.evaluate(()=>{let a=window.__app,b=a.b;return{screen:a.screen,wave:b?.s.wave,sector:b?.s.stage,ft:b?.ft,state:b?.state,p:b?.p.x,x:b?.p.vx,hp:b?.s.armor,shield:b?.p.shield,energy:b?.s.energy,roll:b?.p.rollCD,r:b?.p.reload,t:b?.t,stats:b?.stats,options:b?.choices,score:b?.s.score,gate:b?.gates?.find(g=>!g.entered),y:b?.p.y,aim:b?.aim,bolt:b?.bullets.length,frame:a.frames}});
let t0=Date.now(),held=new Set(),count=0,previous=0,dx='d',visited=new Set(),fstats=[];
async function hold(k,down){
 if(down&&!held.has(k)){await page.keyboard.down(k);held.add(k)}
 if(!down&&held.has(k)){await page.keyboard.up(k);held.delete(k)}
}
const release=async()=>{for(let k of [...held])await hold(k,false)};
try{
 await page.waitForFunction(()=>window.__app&& !document.getElementById("boot"),null,{timeout:20000});
 await page.evaluate(()=>{let last=performance.now();window.bench=[];function next(t){if(t>last&&__app.flying)bench.push(t-last);last=t;requestAnimationFrame(next)}requestAnimationFrame(next)});
 if(process.argv[2]){
   await click('hangar');await click('jet:'+Number(process.argv[2]));
   if(process.argv[3]){await click('pane:1');await click('gun:'+Number(process.argv[3]))}
   if(process.argv[4]){await click('pane:2');await click('payload:'+Number(process.argv[4]))}
   await click('back')
 }
 await click('launch');
 let start=Date.now(),prev=-1,prevS='',retry=0;
 while(Date.now()-start<770000){
    let m=await metrics();
    let idx=m.sector*4+m.wave,lab=idx+'_'+m.state;
    if(m.screen==='summary'){
      await release();output(m);await shot('live-end',650);console.log('FINAL',m);break
    }
    if(m.screen==='choice'){
      await release();await wait(595);
      if([0,3,7,10].includes(idx))await shot('live-choice'+idx,40);
      const want=['wing','barrel','cycle','crit','prism','split','shield','cell','repair','heat','armor'];
      let best=want.find(k=>m.options.includes(k)),j=Math.max(0,m.options.indexOf(best));
      await page.keyboard.press(String(j+1));await wait(250);continue
    }
    if(m.screen!=='play'){throw Error('unexpected screen '+m.screen)}
    if(lab!==prevS){output({lab,ts:m.t,hp:m.hp,score:m.score,kills:m.stats.kill,seconds:(Date.now()-start)/1000});prevS=lab}
    if(idx!==prev){prev=idx;console.log('stage/wave',m.sector,m.wave,Math.floor(m.t),m.score)}
    if(m.state==='gates'){
      const g=m.gate;
      await hold('d',!!g&&g.target>m.p+.04);await hold('a',!!g&&g.target<m.p-.04);
      await hold('s',!!g&&g.alt>m.y+.06);await hold('w',!!g&&g.alt<m.y-.06);
      if(!visited.has('gate'+idx)&&m.ft>5.12){
        await shot('live-gate'+idx,0);visited.add('gate'+idx)
      }
    }else if(m.state==='fight'){
      await hold('j',true);
      if(m.p>.78)dx='a';else if(m.p<.22)dx='d';
      await hold('d',dx==='d');await hold('a',dx==='a');
      await hold('w',m.y>.58&&Math.cos(m.t*1.7)>.79);await hold('s',m.y<.745&&Math.cos(m.t*1.7)<-.73);
      if(m.r===0&&m.ft>2.21)await page.keyboard.press('k');
      if(m.energy>=100&&m.ft>4.44)await page.keyboard.press('e');
      if(m.bolt>5&&m.roll===0)await page.keyboard.press('Space');
      let key=null;
      if(m.ft>2.32&&m.ft<4)key='first';
      else if(m.ft>9.35&&m.ft<11.82)key='middle';
      else if(m.bolt>6)key='bullet';
      else if(m.ft>15.5)key='late';
      if(key&&!visited.has(lab+key)){visited.add(lab+key);await shot('live-'+lab+'-'+key,20)}
    }else{
      await release();
      if(m.state==='explode'&&m.ft>1.823&&!visited.has(lab)){visited.add(lab);await shot('live-'+lab,10)}
    }
    await wait(90)
 }
 const stats=await page.evaluate(()=>{
   const a=window.__app;let t=bench.sort((a,b)=>a-b),frames=t.length;
   return {frames,meanFPS:frames*1000/t.reduce((s,v)=>s+v,0),median:t[frames>>1],p95:t[Math.floor(frames*.95)],p99:t[Math.floor(frames*.99)],records:a.p.recent,best:a.p.best,totals:a.p.totals,badges:a.p.badges,save:!!a.p.save}
 });
 output(stats);console.log(stats,errors);assert.equal(errors.length,0);assert((await metrics()).state==='victory')
} finally {await browser.close();host.close()}
