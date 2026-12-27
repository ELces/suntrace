// Produce a dependency-free Pages site, a portable local HTML, or a test build.
import {build} from 'esbuild';
import {readFileSync,writeFileSync,mkdirSync,existsSync,copyFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const debug=process.argv.includes('--test'),web=process.argv.includes('--site');
const file=process.argv.find(a=>a.startsWith('--out='))?.slice(6)??(web?(debug?'web-test':'docs')+'/index.html':debug?'test.html':'SUNTRACE.html');
const dir=path.dirname(file);
const root=existsSync('assets/backdrops')?'assets':'docs/assets';
const read=f=>readFileSync(f,'utf8');
const rev=data=>createHash('sha256').update(data).digest('hex').slice(0,10);
const formats={webp:'image/webp',mp3:'audio/mpeg',woff2:'font/woff2',svg:'image/svg+xml',jpg:'image/jpeg',png:'image/png'};
const assets={};
mkdirSync(dir,{recursive:true});
const manifest=['icon.svg','wechat-contact.png','wechat-pay.png',...['sun','barlow','oxanium'].map(name=>'fonts/'+name+'.woff2'),
 ...['sky0','sky1','sky2','gear0','gear1','gear2','gear3'].map(name=>'backdrops/'+name+'.webp'),
 ...['theme','flight','danger'].map(name=>'audio/'+name+'.mp3')];
for(const f of manifest){
  let ext=path.extname(f).slice(1),name=path.basename(f,'.'+ext);
  let src=path.join(root,f),data=readFileSync(src);
  if(web){
    let dst=path.join(dir,'assets',f);
    mkdirSync(path.dirname(dst),{recursive:true});
    if(path.resolve(src)!==path.resolve(dst))copyFileSync(src,dst);
    assets[name]='./assets/'+f+'?v='+rev(data);
  }else assets[name]='data:'+formats[ext]+';base64,'+data.toString('base64');
}
let notices=existsSync('licenses')?'licenses':'docs/licenses';
const files=['BarlowCondensed.txt','Oxanium.txt','SmileySans.txt','Three.txt'];
const licenses=files.map(f=>f+'\n'+read(notices+'/'+f)).join('\n\n').replace(/-->/g,'-- >');
let res=await build({entryPoints:['src/main.js'],bundle:true,write:false,minify:!debug,format:'iife',target:'es2020',charset:'utf8',define:{__TEST__:String(debug)},legalComments:'inline'});
const scripts=res.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
let css=read('src/style.css').replace(/\bASSET_(\w+)\b/g,(_,name)=>{if(!assets[name])throw new Error('Missing asset '+name); return assets[name]});
let preload='<link rel="icon" type="image/svg+xml" href="'+assets.icon+'">';
if(web){
  preload+='\n<link rel="preload" as="image" href="'+assets.sky0+'" fetchpriority="high" crossorigin>';
  for(let id of ['sun','barlow','oxanium'])preload+='\n<link rel="preload" as="font" type="font/woff2" href="'+assets[id]+'" crossorigin>';
}
for(let k of ['sun','barlow','oxanium','icon'])delete assets[k];
let html=read('src/index.html').replace('<!--PRELOAD-->',()=>preload).replace('/* __STYLE__ */',()=>css);
const js='const RAW='+JSON.stringify(assets)+';\n'+scripts;
if(web){
  writeFileSync(path.join(dir,'game.js'),js);
  writeFileSync(path.join(dir,'.nojekyll'),'');
  const target=path.join(dir,'licenses');
  mkdirSync(target,{recursive:true});
  for(let f of files)if(path.resolve(notices)!==path.resolve(target))copyFileSync(path.join(notices,f),path.join(target,f));
  let tags='<script src="./game.js?v='+rev(js)+'" defer onerror="document.getElementById(\'boot\').innerHTML=\'<b>加载中断</b><p>请检查网络，刷新页面后继续。</p>\'"></script>';
  html=html.replace('<script>/* __GAME__ */</script>',()=>tags).replace('<!--LICENSES-->','<!-- Third-party notices in ./licenses/ -->');
}else html=html.replace('/* __GAME__ */',()=>js).replace('<!--LICENSES-->','<!--\n'+licenses+'\n-->');
writeFileSync(file,html);
console.log('SUNTRACE '+file+' / '+(Buffer.byteLength(html)/1024).toFixed(1)+' KiB'+(web?' + JS '+(Buffer.byteLength(js)/1024).toFixed(1)+' KiB':''));
