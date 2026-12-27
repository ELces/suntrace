// Challenges use only the fragment, so all links resolve to the same static page.
// Scores are friendly targets supplied by the sender, never official records.
export const canShare=()=>/^https?:$/.test(location.protocol);
export function invitation(fragment){
  const m=/^#vs=(\d{1,10})\.([0-2])\.([01])\.([0-2])\.([1-9]\d{0,10})$/.exec(fragment);
  if(!m||Number(m[1])>2147483647)return null;
  const [seed,craft,mode,difficulty,score]=m.slice(1).map(Number);
  return {seed,craft,mode,difficulty,score}
}
export function shareURL(s){
  if(!canShare())return '';
  let url=new URL(location.href);
  url.search='';url.hash='';
  if(s&&s.score>0)url.hash='vs='+[s.seed,s.craft,s.mode,s.difficulty,s.score].join('.');
  return url.toString()
}
export async function share(app,run){
  const url=shareURL(run);
  if(!url)return;
  const title='逐日航线 · SUNTRACE';
  const text=run?'来挑战我的 '+run.score.toLocaleString('en-US')+' 分！':'起飞，穿越云海。';
  if(app.controls.touch&&navigator.share){
    try{await navigator.share({url,title,text});return}
    catch(e){if(e.name==='AbortError')return}
  }
  try{
    await navigator.clipboard.writeText(url);
    app.tip(run?'挑战链接已复制，发给好友即可比拼得分。':'游戏链接已复制。')
  }catch{
    const box=document.createElement('dialog');
    box.className='urlbox';
    box.innerHTML='<b>复制'+(run?'挑战':'游戏')+'链接</b><input readonly aria-label="分享链接"><p>长按链接或按 Ctrl + C 复制</p><button class="action primary">完成</button>';
    document.body.append(box);
    const field=box.querySelector('input');
    field.value=url;
    box.querySelector('button').onclick=()=>box.close();
    box.addEventListener('close',()=>box.remove(),{once:true});
    box.showModal();field.focus();field.select();
    field.addEventListener('click',()=>field.select());
  }
}
