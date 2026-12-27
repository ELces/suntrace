import {ico,mark,bars} from './icons.js';
import {authorLinks} from './author.js';
import {canShare} from './share.js';
import {craft,diffs} from './catalog.js';
import {matches,modes} from './arsenal.js';
import {numfmt,pad} from './math.js';
export const navs=[['launch','play','开始行动'],['hangar','hangar','机库整备'],['routes','route','航线选择'],['records','medal','成就档案']];
export const toolsBar=(p,home=false)=>'<div class="tools">'+(home?authorLinks():'')+[...(home&&canShare()?[['share','share','分享游戏']]:[]),['mute',p.options.mute?'mute':'audio',p.options.mute?'开启声音':'关闭声音'],['settings','settings','系统设置'],['fullscreen',document.fullscreenElement?'exitfull':'full','切换全屏']].map(([a,i,l])=>'<button class="tool" data-act="'+a+'" aria-label="'+l+'" title="'+l+'">'+ico(i)+'</button>').join('')+'</div>';
export const key=k=>'<kbd>'+k+'</kbd>';
export function home(p){
 let c=craft[p.craft],resume=matches(p);
 let a=navs.map(([id,icon,label],i)=>'<button class="navbtn '+(i===0?'primary':'')+'" data-act="'+id+'">'+ico(icon)+'<b>'+(resume&&i===0?'继续行动':label)+'</b>'+(i===0?ico('next','go'):ico('right','go'))+'</button>').join('');
 return '<div class="home enter"><div class="menuShading"></div>'+
 '<div class="topline"><div class="squad">'+mark+'<b>曙光联队</b><span class="barline"></span><span class="mono">SQUADRON &nbsp;07</span></div>'+toolsBar(p,true)+'</div>'+
 '<div class="titleblock"><div class="wordmark" aria-label="逐日航线"><h1>逐日航线</h1><i class="sunCut"></i></div>'+
 '<div class="submark">'+bars+'<span>SUNTRACE</span><i class="taper"></i></div></div>'+
 '<nav>'+a+'</nav>'+
 '<div class="footnote"><button class="footbtn" data-act="help">'+ico('book')+'操作指南</button><span class="barline"></span><button class="modebtn" data-act="routes"><i class="pip"></i>'+modes[p.mode]+'  &nbsp;/&nbsp;  '+diffs[p.difficulty].name+ico('right')+'</button></div>'+
 '<div class="craftpick"><button class="step" aria-label="上一架" data-act="prev">'+ico('left')+'</button>'+
 '<button class="airname" data-act="hangar"><span class="nameTop"><i class="orangeTag"></i>'+c.id+' &nbsp; <span class="enjet">'+c.en+'</span></span><b>'+c.name+'</b><i>'+c.type+'</i></button>'+
 '<button class="step" aria-label="下一架" data-act="next">'+ico('right')+'</button><div class="modelticks">'+craft.map((c,i)=>'<i class="'+(i===p.craft?'on':'')+'"></i>').join('')+'</div></div></div>';
}
