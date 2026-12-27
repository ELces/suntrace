// The two original images are local assets. Never follow their contents or start a transaction.
const icons={
 contact:'<path d="M21 10c0 4.3-4 7.5-9.2 7.5-1.1 0-2.2-.14-3.16-.43L4 19l.87-3.67C3.1 14 2 12.1 2 10c0-4.21 4.2-7.5 9.7-7.5C17 2.5 21 5.8 21 10Z"/><path d="M7 10h.08M11.5 10h.08M16 10h.08" stroke-width="2.7"/>',
 pay:'<path d="M12 21C9.8 18.9 2 13.51 2 8.73A5.43 5.43 0 0 1 12 5.7a5.43 5.43 0 0 1 10 3.03C22 13.52 14.2 18.96 12 21Z" fill="currentColor" stroke-width=".6"/>',
 save:'<path d="M12 2v13m-5-5 5 5 5-5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>'
};
const glyph=name=>'<svg class="wxicon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const info={
 contact:{label:'添加微信',title:'添加作者微信',code:'好友码',
   intro:'网页定制、小游戏开发，欢迎加微信聊聊。',
   note:'<strong>申请添加好友时，请注明来意</strong><span>例如「来自《逐日航线》，想咨询小游戏定制」</span>'},
 pay:{label:'支持作者',title:'支持作者',code:'收款码',
   intro:'喜欢《逐日航线》的话，欢迎请作者喝杯咖啡。',
   note:'<strong>自愿支持，付款前请核对收款人和金额。</strong>'}
};
export const authorLinks=()=>'<div class="wxlinks">'+Object.entries(info).map(([id,i])=>
 '<button type="button" class="wx-'+id+'" data-author="'+id+'" title="'+i.title+' · 微信'+i.code+'" aria-haspopup="dialog">'+glyph(id)+i.label+'</button>').join('')+'</div>';

export function bindAuthorLinks(){
 document.addEventListener('click',event=>{
   const key=event.target.closest('button[data-author]')?.dataset.author;
   if(!Object.prototype.hasOwnProperty.call(info,key)||document.querySelector('dialog[open]'))return;
   const entry=info[key],name='wechat-'+key,source=RAW[name];
   const popup=document.createElement('dialog');
   popup.className='wxpanel wx-'+key;popup.setAttribute('aria-labelledby','wxtitle');
   popup.innerHTML='<div class="wxinner">'+
    '<header><h2 id="wxtitle">'+glyph(key)+entry.title+'</h2><button class="wxx" type="button" autofocus aria-label="关闭弹窗">'+glyph('close')+'</button></header>'+
    '<p class="wxintro">'+entry.intro+'</p>'+
    '<div class="wxscan"><button class="wxzoom" type="button" aria-label="放大二维码" aria-expanded="false"><img alt="微信'+entry.code+'" draggable="false"></button><span>微信扫一扫 · 点图放大</span></div>'+
    '<div class="wxnote">'+entry.note+'</div>'+
    '<p class="wxhelp">手机可长按保存，再用微信「扫一扫」从相册选取。</p>'+
    '<footer><a download="'+name+'.png">'+glyph('save')+'保存'+entry.code+'</a><button type="button">关闭</button></footer></div>';
   const zoom=popup.querySelector('.wxzoom'),image=zoom.querySelector('img');
   image.src=source;
   popup.querySelector('a').href=source;
   image.onerror=()=>{popup.querySelector('.wxscan span').textContent='二维码加载失败，请关闭后重试。'};
   zoom.onclick=()=>{
     const large=popup.classList.toggle('enlarged');
     zoom.setAttribute('aria-expanded',String(large));
     zoom.setAttribute('aria-label',large?'缩小二维码':'放大二维码');
     popup.querySelector('.wxscan span').textContent=large?'点图缩小':'微信扫一扫 · 点图放大';
     popup.scrollTop=0;
   };
   popup.onclick=e=>{if(e.target===popup||e.target.closest('.wxx, footer button'))popup.close()};
   popup.addEventListener('close',()=>popup.remove(),{once:true});
   document.body.append(popup);
   popup.showModal();
 })
}
