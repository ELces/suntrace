import {launch} from './helper.mjs';
const {browser,page,wait,shot,errors}=await launch({w:Number(process.argv[2]||1440),h:Number(process.argv[3]||810)});
const pref=process.argv[4]||'s';
const click=async id=>page.locator('[data-act="'+id+'"]').first().click({timeout:6000});
const act=async id=>page.evaluate(id=>__app.act(id),id);
try{
 await page.waitForFunction(()=>window.__app&& !document.getElementById("boot"),null,{timeout:10000});
 await shot(pref+'Home',580);
 const check=async(name,ms=510)=>{
   await shot(pref+name,ms);
   let r=await page.evaluate(()=>({id:__app.screen,overflow:[...document.querySelectorAll('div,button,section,nav')].filter(e=>e.clientHeight>0&&e.scrollHeight>e.clientHeight+3.8).map(e=>[e.className,e.clientHeight,e.scrollHeight]).slice(-8),y:[...document.querySelectorAll('button')].filter(b=>{let a=b.getBoundingClientRect();return a.top<0||a.bottom>innerHeight+1||a.left<0||a.right>innerWidth+1}).map(b=>b.dataset.act)}));
   console.log(name,JSON.stringify(r))
 };
 for(let v of ['hangar','routes','records','settings','help']){await click(v);await check(v);await click('back');await wait(418)}
 await click('launch');await check('Intro',1650);
 await page.keyboard.down('j');await page.keyboard.down('d');await check('Flight',3850);
 await page.keyboard.up('d');await page.keyboard.up('j');await page.keyboard.press('Escape');await check('Pause');
 await click('unpause');await wait(300);
 await page.evaluate(()=>__app.b.toChoice());await check('Choice',780);
 await page.keyboard.press('1');await wait(400);
 await page.evaluate(()=>__app.b.end(true));await check('Summary',600);
 console.log('audio',await page.evaluate(()=>Object.keys(__app.sound.tracks)),errors);
}finally{await browser.close()}
