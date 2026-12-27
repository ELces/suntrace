import {clamp,TAU,rng} from './math.js';

// Synthesized in-game cues. Tuples describe pitch envelopes, gain, source
// (sine, softened saw, noise, metallic FM) and optional delay / attack.
const cues={
 hover:[[850,1100,.053,.063],[1480,1580,.032,.041]],
 click:[[715,725,.12,.118],[1320,1335,.171,.055,0,.021],[2370,1333,.058,.083,2]],
 back:[[622,347,.144,.103],[370,247,.18,.061,0,.052]],
 select:[[880,890,.158,.107],[1320,1330,.19,.082,0,.067],[190,76,.182,.121,1]],
 switch:[[870,142,.192,.076,2],[212,96,.25,.06,3],[1180,740,.053,.096]],
 launch:[[82,43,1.376,.216],[491,2448,1.14,.186,2,.03,.149],[80,184,.876,.075,1,.03,.12],[360,79,1.2,.231,2,.14,.16]],
 engage:[[880,880,.231,.093],[1320,1320,.249,.056,0,.038],[122,58,.247,.1]],
 gun0:[[812,122,.132,.125,3],[176,47,.116,.216],[4612,1273,.103,.136,2],[1330,498,.064,.066,1]],
 gun1:[[1464,233,.109,.089,3],[177,83,.084,.132],[4612,1033,.072,.101,2]],
 gun2:[[543,56,.263,.194,3],[148,33,.277,.312],[6000,354,.202,.178,2],[186,39,.32,.222,2,.029],[1528,71,.099,.112,1]],
 gun3:[[427,49,.2,.225,3],[112,39,.133,.293],[6287,843,.21,.265,2],[1167,175,.114,.104,2,.034]],
 gun4:[[2193,318,.115,.077,3],[6474,1566,.134,.197,2],[444,1563,.115,.086,1,.029],[185,52,.101,.138]],
 gun5:[[291,242,.136,.079],[552,489,.124,.078,1],[1627,1254,.089,.072,3],[1754,3467,.125,.071,2]],
 emp:[[432,83,.336,.206,3],[1655,226,.472,.16,1],[5345,841,.71,.29,2],[247,56,.755,.29],[102,656,.692,.12,1,.073]],
 torpedo:[[325,41,.426,.26,3],[152,23,.5,.34],[3887,329,.612,.316,2],[166,871,.681,.131,1,.072]],
 missile:[[125,54,.493,.223],[3207,412,.825,.261,2],[976,152,.466,.082,1],[2107,649,.6,.208,2,.156],[3008,1372,.482,.192,2,.263],[327,82,.31,.127,3]],
 boom:[[168,29,.544,.32],[3394,100,.588,.314,2],[803,61,.711,.415,2,.074],[7521,1972,.152,.149,2],[145,37,.34,.162,1]],
 crash:[[163,27,1.07,.351],[3336,97,1.452,.359,2],[679,54,1.874,.397,2,.071],[872,86,1.279,.274,2,.267],[93,37,1.866,.238,1],[5314,908,.252,.235,2]],
 roll:[[152,1053,.396,.106,1,.0,.113],[432,3911,.353,.232,2,0,.093],[5045,132,.411,.228,2,.167],[195,41,.622,.149,0,.035,.061]],
 perfect:[[2190,604,.422,.103,3],[1047,1047,.638,.102,0,.062],[1568,1568,.583,.068,0,.094],[261,513,.295,.123,1]],
 shield:[[178,72,.3,.219,3],[1621,177,.298,.092,1],[2920,364,.214,.18,2],[196,173,.193,.067,0,.134]],
 hurt:[[143,53,.336,.221,1],[712,67,.318,.28,2],[230,115,.279,.118,3],[221,199,.226,.07,1,.13]],
 graze:[[592,1210,.118,.077],[4113,1843,.118,.093,2]],
 tick:[[762,380,.052,.07,2],[527,327,.046,.048,0]],
 wave:[[349,349,.88,.083],[440,440,.8,.093,0,.087],[523,523,.748,.092,0,.155],[1046,1046,.875,.059,0,.221]],
 reward:[[587,587,.321,.11],[740,740,.375,.09,0,.075],[880,880,.524,.106,0,.132],[1174,1174,.821,.094,0,.219],[2348,2348,.713,.054,0,.224]],
 ready:[[783,784,.368,.111],[987,988,.377,.077,0,.084],[1567,1568,.555,.065,0,.159]],
 combo:[[1046,1046,.269,.091],[1318,1318,.38,.067,0,.075]],
 burst:[[154,97,1.829,.35],[141,1243,1.245,.112,3,.012,.123],[307,1764,1.262,.158,2,.038,.184],[3522,183,1.68,.241,2,.32],[82,44,1.728,.326,1,.272],[1020,1811,.683,.059,1,.14],[2108,668,.856,.08,0,.436]],
 lock:[[1638,1578,.128,.068,1],[1638,1568,.171,.063,1,.139],[473,893,.685,.06,0,.094,.084]],
 danger:[[698,836,.184,.105,1],[698,835,.155,.086,1,.186]],
 alarm:[[190,93,.852,.16,1],[430,535,.412,.102,1],[430,535,.412,.099,1,.457],[430,535,.412,.095,1,.915],[907,965,.375,.06,0,.924]],
 bossfire:[[160,38,.548,.19,3],[235,68,.56,.156,2],[678,179,.388,.135,1,0,.028]],
 lance:[[2414,134,.564,.115,3],[142,48,.535,.249],[2171,130,.728,.21,2]],
 break:[[3345,431,.421,.246,2],[2854,741,.573,.063,3],[196,560,.515,.11,0],[148,36,.537,.251]],
 gate:[[556,784,.196,.131,3],[1046,1046,.409,.093,0,.049],[1568,1568,.526,.069,0,.117],[3304,1456,.143,.055,2]],
 victory:[[97,62,1.76,.244],[129,125,1.78,.071,1],[392,392,.917,.09],[523,523,.921,.097,0,.211],[659,659,1.387,.098,0,.372],[784,784,1.484,.093,0,.536],[1046,1046,1.923,.078,0,.804],[1568,1568,1.733,.041,0,.838]],
 loss:[[190,63,1.956,.234],[330,293,1.79,.116],[294,247,1.62,.093,0,.27],[220,147,1.676,.125,0,.62],[709,63,1.703,.096,2]],
};
function synth(ctx,parts){
 let duration=Math.max(...parts.map(([a,b,d,g,s,t=0])=>d+t)),hz=32000,n=Math.ceil(duration*hz);
 const buffer=ctx.createBuffer(1,n,hz);
 let out=buffer.getChannelData(0),rand=rng(n);
 for(let [from,to,d,vol,source=0,delay=0,attack=.0036] of parts){
   let offset=Math.floor(delay*hz),ph=0,prev=0;
   const f=Math.log(to/from),step=TAU/hz;
   for(let i=0;i<d*hz;i++){
     const t=i/hz,u=t/d,freq=from*Math.exp(f*u);
     const env=Math.min(1,t/attack)*Math.pow(1-u,2.3);
     ph+=freq*step;
     let v=0;
     if(source===2){
       const q=clamp(freq*step,.003,.98);
       prev+=(rand()*2-1-prev)*q;v=prev/Math.sqrt(q)
     }else if(source===1)v=.68*Math.sin(ph)+.235*Math.sin(ph*2)+.085*Math.sin(ph*3);
     else if(source===3)v=Math.sin(ph+Math.sin(ph*2.382)*1.545*(1-u));
     else v=Math.sin(ph);
     out[offset+i]+=v*env*vol
   }
 }
 for(let i=0;i<n;i++)out[i]=Math.tanh(out[i]*1.22);
 return buffer
}
function looped(ctx,buffer,seconds){
  // Match the clip end to its introduction with an equal-power overlap.
  let n=Math.floor(seconds*buffer.sampleRate),len=buffer.length-n;
  let loop=ctx.createBuffer(buffer.numberOfChannels,len,buffer.sampleRate);
  for(let i=0;i<buffer.numberOfChannels;i++){
    const src=buffer.getChannelData(i),dst=loop.getChannelData(i);
    dst.set(src.subarray(0,len));
    for(let j=0;j<n;j++){
      const p=smoothEdge(j/(n-1))*Math.PI*.5;
      dst[j]=src[len+j]*Math.cos(p)+src[j]*Math.sin(p)
    }
  }
  return loop
}
function smoothEdge(t){return t*t*(3-2*t)}
export class Sound{
 constructor(opts){this.loading=new Set();this.p=opts;this.music='theme';this.samples={};this.last={};this.tracks={};this.now=null;this.duck=1}
 unlock(){
   if(this.ctx){
     if((this.ctx.state==='suspended'||this.ctx.state==='interrupted')&&!document.hidden)this.ctx.resume().catch(()=>{});
     return
   }
   try{
     const ctx=this.ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
     let master=this.master=ctx.createGain(),fx=this.fx=ctx.createGain(),music=this.bus=ctx.createGain(),limiter=ctx.createDynamicsCompressor();
     limiter.threshold.value=-10;limiter.knee.value=10;limiter.ratio.value=8;limiter.attack.value=.009;limiter.release.value=.17;
     fx.connect(master);music.connect(master);master.connect(limiter);limiter.connect(ctx.destination);
     this.mix();this.hum();
     this.ctx.resume().catch(()=>{})
   }catch{this.ctx=null}
 }
 mix(){
   if(!this.ctx)return;
   const t=this.ctx.currentTime,p=this.p;
   // A tap on Launch often unlocks audio and changes the music in the same turn.
   // Wait briefly to avoid fetching and decoding a theme that won't be heard.
   clearTimeout(this.loadTimer);
   if(!this.tracks[this.music]&&!p.mute&&p.volume>0&&p.music>0){
      const id=this.music;
      this.loadTimer=setTimeout(()=>this.load(id),id==='theme'?182:15)
   }
   this.master.gain.setTargetAtTime(p.mute?0:p.volume,t,.045);
   this.fx.gain.setTargetAtTime(p.fx*.768,t,.054);
   this.bus.gain.setTargetAtTime(p.music*.83*this.duck,t,.146)
 }
 hum(){
    const c=this.ctx;
    let o=c.createOscillator(),o2=c.createOscillator(),engine=this.engine=c.createGain(),noise=c.createBufferSource();
    let b=c.createBuffer(1,c.sampleRate*2,c.sampleRate);let s=b.getChannelData(0),last=0;
    for(let i=0;i<s.length;i++){let x=Math.random()*2-1;last+=(x-last)*.16;s[i]=last}
    noise.buffer=b;noise.loop=true;
    let low=c.createBiquadFilter();low.type='lowpass';low.frequency.value=923;this.filter=low;
    noise.connect(low);noise.start();low.connect(engine);
    this.air=o;this.ring=o2;
    o.frequency.value=69;o2.frequency.value=138;
    let g=c.createGain();g.gain.value=.19;o.connect(g);o2.connect(g);g.connect(engine);o.start();o2.start();
    engine.gain.value=0;engine.connect(this.fx)
 }
 throttle(v=0,burst=false){
   if(!this.ctx)return;let t=this.ctx.currentTime;
   this.engine.gain.setTargetAtTime(v<=0?0:burst?.244:.067+v*.034,t,.196);
   this.air.frequency.setTargetAtTime(burst?95:59+v*12,t,.214);
   this.ring.frequency.setTargetAtTime(burst?283:119+v*24,t,.215);
   this.filter.frequency.setTargetAtTime(burst?2410:534+v*412,t,.154)
 }
 async load(id){
   if(!this.ctx||!RAW[id]||this.tracks[id]||this.loading.has(id)||this.p.mute)return;
   this.loading.add(id);
   try{
     let data;
     if(RAW[id].startsWith('data:')){
       const str=atob(RAW[id].split(',')[1]);
       const arr=new Uint8Array(str.length);for(let i=0;i<str.length;i++)arr[i]=str.charCodeAt(i);
       data=arr.buffer;
     }else{
       const response=await fetch(RAW[id],{credentials:'omit'});
       if(!response.ok)throw Error('Audio');
       data=await response.arrayBuffer()
     }
     if(this.music!==id)return;
     let buffer=await this.ctx.decodeAudioData(data);
     if(this.music!==id)return;
     // Keep only the outgoing and incoming track decoded.
     for(let k in this.tracks)if(k!==this.now)delete this.tracks[k];
     this.tracks[id]=looped(this.ctx,buffer,id==='theme'?2.5:id==='danger'?1.5:1.6667);
     if(this.music===id)this.switchTo(id,this.duck);
   }catch(e){console.warn('无法解码配乐',id)}
   finally{this.loading.delete(id)}
 }
 switchTo(id,duck=1){
   this.music=id;this.duck=duck;if(!this.ctx)return;
   this.mix();
   if(this.now===id||!this.tracks[id])return;
   let ctx=this.ctx,t=ctx.currentTime;
   if(this.playing){
     let {node,volume}=this.playing;
     volume.gain.cancelScheduledValues(t);volume.gain.setTargetAtTime(0,t,.235);node.stop(t+1.416)
   }
   let node=ctx.createBufferSource(),volume=ctx.createGain();
   node.buffer=this.tracks[id];node.loop=true;volume.gain.value=0;
   node.connect(volume);volume.connect(this.bus);volume.gain.setTargetAtTime(id==='danger'?1.13:1,t,.224);
   node.start(t,id==='theme'?2.507:id==='danger'?1.5:1.6667);
   this.playing={node,volume};this.now=id
 }
 play(key,x=.5,strength=1){
   const c=this.ctx;
   if(!c||this.p.mute||!cues[key])return;
   const time=c.currentTime;
   const cooldown=key==='boom'?.043:key==='hover'?.065:key==='tick'?.047:.016;
   if(this.last[key]!=null&&time-this.last[key]<cooldown)return;
   this.last[key]=time;
   let buffer=this.samples[key]??=synth(c,cues[key]);
   let source=c.createBufferSource(),g=c.createGain(),panner=c.createStereoPanner();
   source.buffer=buffer;g.gain.value=strength;
   panner.pan.value=clamp((x-.5)*1.238,-.82,.82);
   if(key==='boom'||key.startsWith('gun'))source.playbackRate.value=.92+Math.random()*.136;
   source.connect(g);g.connect(panner);panner.connect(this.fx);source.start()
 }
 hide(){
   if(this.ctx&&this.ctx.state==='running')this.ctx.suspend().catch(()=>{})
 }
}
