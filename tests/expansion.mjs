import {launch} from './helper.mjs';
import {serve} from './serve.mjs';
import {invitation} from '../src/share.js';
import {daily} from '../src/arsenal.js';
import assert from 'node:assert/strict';
const server=await serve('web-test');
const phone=process.argv.includes('--touch');
const {page,browser,wait,shot,errors}=await launch({file:server.url,w:phone?844:1440,h:phone?390:810,mobile:phone,setup:pg=>pg.addInitScript(()=>{
   Object.defineProperty(navigator,'share',{value:undefined});
   Object.defineProperty(navigator,'clipboard',{value:{writeText:async u=>window.testURL=u}})
})});
const read=fn=>page.evaluate(fn);
const key=k=>page.keyboard.press(k);
const act=async name=>{
  const l=page.locator('[data-act="'+name+'"]').first();
  if(phone)await l.tap({timeout:9400});else await l.click({timeout:9400})
};
const at=s=>page.waitForFunction(s=>window.__app?.screen===s&&!document.getElementById('boot'),s,{timeout:14000});
const check=async(target)=>{
  await at(target);
  assert.deepEqual(errors,[])
};
const complete=async()=>{
  // Compress time only in the test build. Use the real step/choice and
  // score paths, with automated targeting and the same fixed 60 Hz tick.
  for(let step=0;step<7;step++){
    const state=await read(()=>{
       const a=__app,b=a.b;
       for(let k=0;k<60*160&&!b.stopped;k++){
         let danger=b.bullets.some(o=>o.u>.68&&b.distance(b.p,o)<.115)||b.hazards.some(o=>o.warm-o.age<.22&&!o.hit);
         b.step(1/60,{fire:true,missile:true,burst:!!b.boss||b.enemies.length>3,skip:true,dx:Math.sign(Math.cos(b.t*1.38)),dy:.34*Math.sin(b.t),roll:danger});
         if(k%30===0)b.events.length=0
       }
       return b.state
    });
    if(state==='choice'){
      await check('choice');await wait(435);
      const option=await read(()=>{const c=__app.b.choices;return Math.max(0,c.indexOf(['barrel','cycle','wing','crit','heat'].find(x=>c.includes(x))))});
      await act('choose:'+option);await check('play');continue
    }
    assert.equal(state,'victory');await check('summary');return
  }
  throw Error('flight did not finish')
};
const photo=(n,ms=520)=>shot((phone?'touch2-':'v2-')+n,ms);
try{
 await check('home');await act('launch');await check('play');await key('Enter');await key('p');await at('pause');await act('home');
 const saved=await read(()=>__app.p.save);assert(saved);
 await act('hangar');await act('jet:3');await photo('owl');
 await act('pane:1');await act('gun:4');await act('pane:2');await act('payload:2');
 await act('pane:3');await act('skin:7');await act('skin:12');
 assert.deepEqual(await read(()=>[__app.view.paint,__app.p.paints[3],__app.view.gun,__app.view.payload]),[12,7,4,2]);
 const old=await read(()=>JSON.stringify(__app.p));
 await act('trial');await check('play');await key('Enter');
 await page.waitForFunction(()=>__app.b.stats.hits>2);await photo('testfire',330);
 await key('p');await act('unpause');await complete();await photo('trial');
 assert.equal(await read(()=>JSON.stringify(__app.p)),old);
 assert.equal(await read(()=>__app.b.elapsed),30);
 await act('toHangar');await check('hangar');
 assert.equal(await read(()=>__app.view.paint),7);
 await act('jet:5');await act('pane:1');await act('gun:5');await photo('primary');
 await act('trial');await check('play');await key('Enter');await page.waitForFunction(()=>__app.b.stats.hits>3);await photo('laser',536);
 await complete();assert((await page.locator('.delta').innerText()).includes('夜鸮'));await photo('trial2');await act('toHangar');
 await act('jet:4');await act('pane:0');await photo('sylph');
 await act('jet:3');await act('pane:2');await act('payload:1');await act('back');
 await page.reload();await check('home');
 assert.deepEqual(await read(()=>[__app.p.craft,__app.p.guns[3],__app.p.payloads[3],__app.p.paints[3]]),[3,4,1,7]);
 await act('launch');await at('confirm');await act('back');
 await act('routes');await act('mode:2');await act('diff:3');await photo('bosses');await act('diff:1');await act('new');await at('play');
 assert.deepEqual(await read(()=>[__app.b.s.mode,__app.b.s.gun,__app.b.s.payload,__app.b.s.wave]),[2,4,1,3]);
 await key('Enter');await key('k');await photo('rush',650);
 await complete();await photo('ranks');
 assert.deepEqual(await read(()=>__app.p.save),saved);assert(await read(()=>__app.p.badges.includes('rush')));
 await act('challenge');await wait(300);
 const shared=await read(()=>testURL),d=invitation(new URL(shared).hash);
 assert.equal(d.mode,2);assert.equal(d.craft,3);assert.equal(d.gun,4);assert.equal(d.payload,1);
 await act('home');await act('records');
 for(let k=0;k<4;k++){
   await act('logpage:'+k);assert.equal(await page.locator('.badge').count(),8)
 }
 await act('logpage:1');await photo('medals');await act('reward:12');await check('hangar');
 await act('skin:12');assert.equal(await read(()=>__app.p.paints[3]),12);await photo('reward');await act('back');await at('records');
 await act('back');await act('routes');await act('mode:3');await photo('daily');await act('daily');await at('play');
 let drill=await read(()=>__app.b.drill);
 assert.deepEqual(drill,daily(drill.seed));
 await key('p');await act('retryAsk');await act('retry');await check('play');
 assert.deepEqual(await read(()=>__app.b.drill),drill);
 await complete();await photo('dailyok');assert.deepEqual(await read(()=>__app.p.save),saved);
 assert.deepEqual(await read(()=>__app.p.dates),[drill.seed]);assert(await read(()=>__app.p.dailyBest.score>0));
 await act('challenge');await wait(270);
 const dailyLink=await read(()=>testURL);
 assert.equal(invitation(new URL(dailyLink).hash).mode,3);
 await page.goto(shared.replace('/#','/?round=2#'));await check('duel');
 await act('accept');await check('play');
 assert.deepEqual(await read(()=>[__app.b.s.craft,__app.b.s.gun,__app.b.s.payload,__app.b.s.mode]),[3,4,1,2]);
 await key('p');await act('home');
 await page.goto(dailyLink.replace('/#','/?round=3#'));await check('duel');await act('accept');await check('play');
 assert.deepEqual(await read(()=>__app.b.drill),drill);await key('p');await act('home');await act('routes');await act('resumeSave');await check('play');
 assert.deepEqual(await read(()=>__app.b.checkpoint),saved);
 assert.deepEqual(errors,[]);
 console.log(phone?'Touch':'Desktop','passed hangar, preview, 2 training sorties, boss rush, daily, medals, shared loadouts and campaign resume.');
}finally{await browser.close();server.close()}
