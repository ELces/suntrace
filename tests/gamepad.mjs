import {serve} from './serve.mjs';
import {launch} from './helper.mjs';
import assert from 'node:assert/strict';
const host=await serve('web-test');
const {page,browser,wait,errors}=await launch({file:host.url,w:1366,h:768,setup:pg=>pg.addInitScript(()=>{
  const device=window.controller={axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0})),connected:true};
  Object.defineProperty(navigator,'getGamepads',{value:()=>[device]})
})});
async function press(i,v=true){
 await page.evaluate(([i,v])=>{controller.buttons[i].pressed=v},[i,v]);
 await page.waitForFunction(([i,v])=>window.__app.controls.btns[i]===v,[i,v],{timeout:4500});await wait(82)
}
async function tap(i){await press(i);await press(i,false)}
try{
 await page.waitForFunction(()=>window.__app&&!document.getElementById('boot'));
 await page.waitForFunction(()=>__app.controls.pad!==null,null,{timeout:4000});
 await page.locator('[data-act="hangar"]').first().click();
 await tap(4);assert.equal(await page.evaluate(()=>__app.p.craft),5);
 await tap(5);assert.equal(await page.evaluate(()=>__app.p.craft),0);
 await tap(1);assert.equal(await page.evaluate(()=>__app.screen),'home');
 await tap(15);assert.equal(await page.evaluate(()=>__app.p.craft),1);
 await tap(0);assert.equal(await page.evaluate(()=>__app.screen),'play');
 await page.keyboard.press('Enter');
 await press(7);
 await page.evaluate(()=>{controller.axes[0]=-.77;controller.axes[2]=.44});
 await wait(790);
 await page.evaluate(()=>{controller.axes.fill(0)});
 await page.waitForFunction(()=>!!__app.b?.candidates().length);
 assert(await page.evaluate(()=>__app.b.p.x<.4&&__app.b.pad&&__app.b.stats.shots>0));
 await tap(5);assert(await page.evaluate(()=>__app.b.p.reload>0));
 await tap(0);assert(await page.evaluate(()=>__app.b.p.rollCD>0));await press(7,false);
 await tap(9);assert.equal(await page.evaluate(()=>__app.screen),'pause');
 await tap(9);assert.equal(await page.evaluate(()=>__app.screen),'play');
 await page.evaluate(()=>__app.b.toChoice());await wait(540);await tap(15);await tap(0);
 assert.equal(await page.evaluate(()=>__app.b.s.wave),1);assert.deepEqual(errors,[]);
 console.log('Simulated controller passed menu, fire, aim, roll, missiles, pause and upgrade.')
} finally {await browser.close();host.close()}
