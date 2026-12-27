import {launch} from './helper.mjs';
import {serve} from './serve.mjs';
import assert from 'node:assert/strict';
const host=await serve('web-test');
const {browser,page,shot,wait,errors}=await launch({w:390,h:844,dpr:2,mobile:true,file:host.url});
const act=id=>page.locator('[data-act="'+id+'"]').first().tap({timeout:6500});
const check=s=>page.waitForFunction(s=>window.__app?.screen===s&&!document.getElementById('boot'),s,{timeout:10000});
const read=fn=>page.evaluate(fn);
const cdp=await page.context().newCDPSession(page);
const touch=async(type,touches)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:touches.map(([id,x,y])=>({id,x,y,force:.8,radiusX:4,radiusY:4}))});
try{
 await check('home');await shot('phonePort',650);
 await page.locator('#turn').tap();await wait(575);
 assert.equal(await read(()=>__app.sideways),true);
 assert(await read(()=>__app.view.aspect>2));
 await shot('phoneSide',210);
 await act('launch');await check('play');await wait(3650);
 await touch('touchStart',[[1,95,175]]);
 await touch('touchMove',[[1,130,248]]);
 await wait(420);
 assert(await read(()=>__app.b.p.x>.549&&!!__app.b.stick&&__app.b.touch));
 await touch('touchEnd',[]);
 await page.touchscreen.tap(45,753);
 await wait(180);assert(await read(()=>__app.b.p.rollCD>0));
 await page.touchscreen.tap(362,820);await check('pause');
 await page.setViewportSize({width:844,height:390});await wait(610);await shot('phonePause',10);
 assert(!await read(()=>__app.sideways));
 await act('unpause');await wait(470);
 await touch('touchStart',[[1,176,321]]);await touch('touchMove',[[1,102,327]]);
 await touch('touchStart',[[1,102,327],[2,597,168]]);await wait(360);
 assert(await read(()=>__app.b.touch&&__app.b.stick.dx<0&&__app.controls.aim.x>.62));
 await shot('phoneFlight',32);
 await touch('touchEnd',[]);
 await page.touchscreen.tap(806,345);await wait(160);
 assert(await read(()=>__app.b.p.reload>0));
 await page.setViewportSize({width:390,height:844});await check('pause');await wait(330);await shot('phoneReturn',100);
 await page.setViewportSize({width:844,height:390});await wait(480);
 await act('home');await check('home');await shot('phoneHome',610);
 for(let s of ['help','routes','hangar','settings','records']){
   await act(s);await check(s);await shot('phone'+s,580);await act('back');await check('home');await wait(442);
 }
 await act('launch');await check('play');await read(()=>__app.b.toChoice());await check('choice');await shot('phoneChoice',660);
 await act('choose:1');await check('play');
 console.log('Passed touch controls in locked portrait, multi-touch landscape, pause, mobile menus, upgrades',errors);assert.equal(errors.length,0);
}finally{await browser.close();host.close()}
