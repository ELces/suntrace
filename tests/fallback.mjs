import {launch} from './helper.mjs';
import {serve} from './serve.mjs';
import assert from 'node:assert/strict';
const host=await serve('web-test');
const {browser,page,shot,wait,errors}=await launch({w:1366,h:768,file:host.url,setup:page=>page.addInitScript(()=>{
 const ctx=HTMLCanvasElement.prototype.getContext;
 HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind.includes('webgl')?null:ctx.call(this,kind,...args)};
})});
try{
 await page.waitForFunction(()=>window.__app&&!document.getElementById("boot"),null,{timeout:18000});
 assert(await page.evaluate(()=>!!__app.view.renderer.software));
 await shot('softHome',790);
 await page.locator('[data-act="launch"]').click();await page.keyboard.press('Enter');
 const get=()=>page.evaluate(()=>[__app.frames,performance.now(),__app.b.t,__app.b.stats.kill]);
 const a=await get();
 await wait(2950);
 await shot('softFlight',75);await page.keyboard.down('j');await page.keyboard.down('a');await wait(650);await page.keyboard.up('a');
 await page.keyboard.press('k');await page.keyboard.press('Space');await wait(115);await shot('softRoll',0);
 await wait(2200);const b=await get();console.log('Software FPS',1000*(b[0]-a[0])/(b[1]-a[1]),'sim time',b[2]-a[2],'kills',b[3]);
 assert(b[3]>0);await page.keyboard.up('j');
 await page.evaluate(()=>{const s=structuredClone(__app.b.checkpoint);s.stage=2;s.wave=3;__app.start(s)});
 await page.keyboard.press('Enter');await shot('softBoss',2700);
 await page.keyboard.press('Escape');await page.locator('[data-act="home"]').click();
 await page.locator('[data-act="hangar"]').first().click();await page.locator('[data-act="next"]').click();await shot('softHangar',780);
 for(const i of [3,4,5]){
   await page.locator('[data-act="jet:'+i+'"]').click();
   await shot('softModel'+i,671);assert.equal(await page.evaluate(()=>__app.view.type),i)
 }
 await page.locator('[data-act="trial"]').click();await page.keyboard.press('Enter');
 await page.waitForFunction(()=>__app.b?.trial&&__app.b.stats.hits>=2,null,{timeout:12000});
 await shot('softBeam',770);
 assert.equal(errors.length,0);
}finally{await browser.close();host.close()}
