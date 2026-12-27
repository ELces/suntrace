import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {existsSync,mkdirSync} from 'node:fs';
export const browserPath=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync);
export async function launch({w=1440,h=810,file=process.env.GAME_URL||'test.html',mobile=false,touch=false,dpr=1,setup,software=false}={}){
 mkdirSync('shots',{recursive:true});
 const browser=await chromium.launch({executablePath:browserPath,headless:true,args:['--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--no-first-run','--disable-background-timer-throttling',...(software?['--use-gl=angle','--use-angle=swiftshader']:[])]});
 try{
 const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr,isMobile:mobile,hasTouch:touch||mobile});
 let errors=[];
 page.on('pageerror',err=>{errors.push(err.message.slice(0,360));console.error(err.stack?.slice(0,500))});
 page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,360));if(msg.type()!='debug')console.log(msg.type(),msg.text().slice(0,220))});
 if(setup)await setup(page);
 await page.goto(file.startsWith('http')?file:pathToFileURL(path.resolve(file)).href,{waitUntil:'domcontentloaded'});
 const wait=(ms=250)=>page.waitForTimeout(ms);
 const shot=async(name,delay=250)=>{await wait(delay);await page.screenshot({path:'shots/'+name+'.jpg',type:'jpeg',quality:94});};
 return {browser,page,shot,wait,errors}
 }catch(err){await browser.close();throw err}
}
