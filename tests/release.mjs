import {serve} from './serve.mjs';
import {launch} from './helper.mjs';
import assert from 'node:assert/strict';
const host=await serve(process.argv[2]||'docs',{prefix:'/organizer/sky-lane/'});
const root=host.url;const offline=process.argv[3]||'SUNTRACE.html';
const seen=new Set();
const {browser,page,wait,shot,errors}=await launch({w:1600,h:900,file:root,setup:async page=>{
 const cdp=await page.context().newCDPSession(page);
 await cdp.send('Network.enable');
 await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:1050000,uploadThroughput:256000});
 page.on('request',r=>{let url=r.url();if(url.startsWith('http'))seen.add(url)});
 page.on('response',r=>{if(!r.ok()&&r.status()!==304)errors.push([r.status(),r.url().slice(0,180)])});
 await page.addInitScript(()=>{
   window.mockLink='';
   Object.defineProperty(navigator,'clipboard',{value:{writeText:async link=>{window.mockLink=link}}})
 });
}});
const start=async pg=>{
  await pg.waitForSelector('[data-act="launch"]',{timeout:18000});
  await pg.waitForSelector('#boot',{state:'detached',timeout:18000});
  return pg.evaluate(()=>[Math.round(performance.now()),document.fonts.check('55px display','逐日航线'),typeof window.__app])
};
const click=async id=>page.locator('[data-act="'+id+'"]').first().click({timeout:6500});
try{
 const m=await start(page);
 console.log('Ready over 1.05 MB/s at 100ms with boot animation',m,host.requests.reduce((s,r)=>s+r.bytes,0),host.requests.map(r=>r.asset));
 assert(!host.requests.some(r=>r.asset.endsWith('.mp3')||r.asset.includes('sky1')||r.asset.includes('sky2')));
 assert.equal(m[2],'undefined');assert(m[1]);await shot('releaseHome',641);
 await click('share');await wait(170);
 assert.equal(await page.evaluate(()=>window.mockLink),root);
 await click('routes');await shot('releaseRoutes',1550);await click('back');await click('launch');await wait(1200);await shot('releaseIntro',200);
 await page.keyboard.down('j');await page.keyboard.down('a');await wait(3950);await page.keyboard.up('a');await wait(250);await page.keyboard.press('k');await shot('releaseFlight',98);
 await page.keyboard.up('j');await page.keyboard.press('p');await click('home');
 await page.reload();await start(page);assert.equal(await page.locator('[data-act="launch"]').innerText(),'继续行动');
 await click('records');await shot('releaseLog',463);await click('back');
 assert([...seen].every(u=>u.startsWith(root)));
 assert(host.requests.some(r=>r.asset.includes('flight.mp3')));
 const bad=await browser.newPage();
 bad.on('pageerror',e=>errors.push(e.message));
 await bad.addInitScript(()=>{
   localStorage.setItem('suntrace.flier.v1',JSON.stringify({version:1,options:{quality:'x'},difficulty:0,craft:2,mode:0,paints:[],best:{},recent:[{date:'<i>bad</i>'}],save:{seed:42},badges:'oops'}))
 });
 await bad.goto(root);await start(bad);await bad.locator('[data-act="records"]').click();await bad.locator('[data-act="back"]').first().click();
 await bad.locator('[data-act="launch"]').click();await bad.waitForTimeout(980);await bad.keyboard.press('p');await bad.locator('[data-act="home"]').click();await bad.close();
 const denied=await browser.newPage();denied.on('pageerror',e=>errors.push(e.message));
 await denied.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Storage disabled')}}));
 await denied.goto(root);await start(denied);await denied.locator('[data-act="launch"]').click();
 await denied.waitForSelector('.toast');await denied.keyboard.press('p');await denied.locator('[data-act="home"]').click();
 assert.equal(await denied.locator('[data-act="launch"]').innerText(),'继续行动');await denied.close();
 console.log('Production site passed, including reload, storage disabled, invalid profile. Network origins',new Set([...seen].map(u=>new URL(u).origin)),errors);
 assert.equal(errors.length,0)
}finally{await browser.close();host.close()}
const local=await launch({file:offline,w:1280,h:720,setup:async pg=>{
  await pg.context().setOffline(true);
  pg.on('request',r=>{if(r.url().startsWith('http'))errors.push('Portable made a remote request')})
}});
try{
 const pg=local.page;
 let m=await start(pg);assert.equal(m[2],'undefined');assert(m[1]);
 await local.shot('portableHome',530);await pg.locator('[data-act="launch"]').click();await pg.keyboard.press('Enter');await pg.keyboard.down('j');await local.wait(2800);await pg.keyboard.up('j');await pg.keyboard.press('Escape');await pg.locator('[data-act="home"]').click();await pg.reload();await start(pg);
 assert.equal(await pg.locator('[data-act="launch"]').innerText(),'继续行动');
 assert.deepEqual(local.errors.concat(errors),[]);
 console.log('Portable HTML works with an offline context, resume passed',m)
}finally{await local.browser.close()}
