import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {serve} from './serve.mjs';
import {launch} from './helper.mjs';
const site=process.env.GAME_URL?null:await serve(process.argv[2]||'docs');
const url=site?.url||process.env.GAME_URL;
const profiles=[
 ['desktop',1440,810,false],['portrait',390,844,true],['landscape',844,390,true],
 ['small',320,568,true],['narrow',568,320,true],['tablet',768,1024,true],
 ['portable',1280,720,false]];
const cases=process.argv[3]?profiles.filter(i=>process.argv[3].split(',').includes(i[0])):profiles;
try{
 for(const [label,w,h,mobile] of cases){
   const offline=label==='portable', file=offline?'SUNTRACE.html':url;
   const {browser,page,shot,errors}=await launch({w,h,mobile,file,dpr:mobile?2:1,
     setup:async page=>{if(offline)await page.context().setOffline(true)}});
   try{
     page.setDefaultTimeout(16000);
     await page.waitForSelector('#boot',{state:'detached'});
     const host=w<h?'.rotate':'.home',area=page.locator(host);
     assert.equal(await area.locator('[data-author]').count(),2);
     await shot('wx-'+label,350);
     const pick=async loc=>mobile?loc.tap():loc.click();
     for(const kind of ['contact','pay']){
       const name='wechat-'+kind+'.png',orig=readFileSync('docs/assets/'+name);
       const button=area.locator('[data-author="'+kind+'"]');
       await pick(button);
       const modal=page.locator('dialog.wxpanel[open]'),img=modal.locator('img');
       await modal.waitFor();
       assert.equal(await modal.locator('h2').innerText(),kind==='contact'?'添加作者微信':'支持作者');
       assert.equal(await img.count(),1);
       await img.evaluate(i=>i.decode());
       const data=await img.evaluate(i=>({width:i.naturalWidth,height:i.naturalHeight,embedded:i.src.startsWith('data:image/png;base64,')}));
       assert.equal(data.width,kind==='contact'?660:579);assert.equal(data.width,data.height);
       assert.equal(data.embedded,offline);
       const dimensions=async()=>{
         const b=await img.boundingBox();
         assert(Math.abs(b.height-b.width)<1&&b.x>=0&&b.y>=0&&b.x+b.width<=w+.2&&b.y+b.height<=h+.2,JSON.stringify(b));
         return b.width
       };
       const before=await dimensions();
       const overflow=await modal.evaluate(m=>[m.scrollHeight-m.clientHeight,m.scrollWidth-m.clientWidth]);
       console.log(label,kind,before,'overflow',overflow);
       await shot('wx-'+label+'-'+kind,80);
       assert(overflow.every(d=>d<=1),'Unexpected dialog scrollbar');
       await pick(img);
       assert((await dimensions())>before);
       if(kind==='contact')await shot('wx-'+label+'-zoom',90);
       await pick(img);
       assert.equal(await dimensions(),before);
       const [download]=await Promise.all([page.waitForEvent('download'),pick(modal.locator('a[download]'))]);
       assert.equal(download.suggestedFilename(),name);
       assert(orig.equals(readFileSync(await download.path())),name+' changed in transit');
       if(!mobile&&kind==='contact')await page.keyboard.press('Escape');
       else await pick(modal.locator('footer button'));
       await modal.waitFor({state:'detached'});
     }
     if(label==='portrait'){
       await page.locator('#turn').tap();
       await page.locator('.home [data-author="contact"]').tap();
       await page.waitForSelector('.wxpanel img');
       await shot('wx-locked',180);
       await page.locator('.wxx').tap();
     }
     if(label==='desktop'||label==='landscape'){
       await pick(page.locator('[data-act="launch"]'));
       assert.equal(await page.locator('#game [data-author]').count(),0);
     }
     assert.deepEqual(errors,[]);
   }finally{await browser.close()}
 }
 console.log('Both QR images match their original PNGs. Verified',cases.length,'layouts.');
}finally{site?.close()}
