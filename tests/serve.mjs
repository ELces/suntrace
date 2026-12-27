// Serve a subdirectory like a GitHub project site. Bind only to loopback.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
export async function serve(dir='docs',options={}){
 const root=path.resolve(dir),prefix=options.prefix??'/suntrace/';
 const requests=[];
 const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost'),name=decodeURIComponent(url.pathname);
    if(!name.startsWith(prefix)){res.writeHead(404);res.end('Not found');return}
    const asset=name.slice(prefix.length)||'index.html',file=path.resolve(root,asset);
    if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return}
    const body=await readFile(file);
    const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',txt:'text/plain; charset=utf-8',webp:'image/webp',woff2:'font/woff2',svg:'image/svg+xml',mp3:'audio/mpeg',jpg:'image/jpeg',png:'image/png'};
    requests.push({asset,bytes:body.byteLength});
    res.writeHead(200,{'Content-Type':mime[path.extname(asset).slice(1)]||'application/octet-stream','Content-Length':body.byteLength,'Cache-Control':'max-age=120'});
    res.end(body);
  }catch(e){res.writeHead(404);res.end('Not found')}
 });
 await new Promise((res,rej)=>{server.once('error',rej);server.listen(options.port||0,'127.0.0.1',res)});
 return {url:'http://127.0.0.1:'+server.address().port+prefix,requests,close:()=>{server.close();server.closeAllConnections()}}
}
if(process.argv[1]&&path.basename(process.argv[1])==='serve.mjs'){
 const {url}=await serve(process.argv[2]||'docs',{port:Number(process.argv[3]||4173)});
 console.log('SUNTRACE  '+url+'    Ctrl+C to stop.');
}
