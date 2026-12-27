// Formation score for each encounter. Time, pattern, craft, count, center u/v.
// Enemy arrivals are staggered. A new group closes up if the sky clears early.
const scenes=[
 [
  [[.2,'vee','scout',3,.5,.33],[4.9,'line','scout',4,.46,.31],[10.7,'swoop','scout',3,.31,.38],[12.6,'swoop','scout',3,.7,.34],[17.6,'vee','scout',4,.5,.28],[19,'solo','bomber',1,.5,.46]],
  [[0,'line','scout',5,.53,.27],[2.6,'pair','bomber',2,.5,.415],[7.3,'dive','talon',3,.5,.24],[11.6,'swoop','scout',4,.34,.36],[13,'swoop','scout',3,.68,.25],[18.3,'vee','scout',5,.5,.34],[19.1,'solo','bomber',1,.5,.29]],
  [[.1,'pair','sniper',2,.5,.29],[1.6,'vee','scout',3,.5,.355],[5.1,'dive','talon',4,.5,.34],[10.3,'pair','bomber',2,.5,.35],[11.3,'line','scout',5,.5,.24],[17,'dive','talon',3,.5,.34],[19,'solo','relay',1,.5,.29],[21,'pair','scout',2,.5,.379]]
 ],
 [
  [[.2,'swoop','scout',4,.35,.32],[1.1,'swoop','scout',4,.68,.395],[5,'pair','sniper',2,.5,.279],[6.5,'dive','talon',3,.5,.35],[11.3,'solo','relay',1,.425,.394],[14.2,'line','scout',5,.56,.258],[17.4,'solo','bomber',1,.616,.359],[20.1,'pair','sniper',2,.5,.323]],
  [[.1,'solo','relay',1,.5,.253],[.6,'pair','bomber',2,.5,.402],[4.5,'dive','talon',5,.5,.335],[9,'swoop','scout',4,.355,.228],[10.2,'swoop','scout',4,.695,.353],[14.6,'vee','sniper',3,.5,.28],[18.8,'pair','bomber',2,.5,.42],[19.6,'dive','talon',4,.5,.25]],
  [[.2,'dive','talon',5,.5,.24],[1.55,'solo','bomber',1,.43,.41],[4.1,'solo','sniper',1,.67,.236],[7,'pair','relay',2,.5,.342],[10.4,'line','scout',6,.5,.224],[14.8,'pair','sniper',2,.5,.41],[16,'dive','talon',4,.5,.195],[20.2,'vee','bomber',3,.5,.296]]
 ],
 [
  [[.09,'line','scout',6,.5,.27],[.4,'solo','relay',1,.5,.424],[3.4,'pair','sniper',2,.5,.382],[7.7,'dive','talon',5,.5,.26],[10.5,'swoop','scout',4,.31,.329],[11.5,'swoop','scout',3,.69,.239],[15.3,'line','bomber',4,.5,.334],[18.6,'dive','talon',5,.5,.252],[20.7,'pair','sniper',2,.5,.402]],
  [[0,'pair','relay',2,.5,.41],[1,'vee','scout',4,.5,.22],[4,'dive','talon',4,.5,.283],[7.5,'line','sniper',4,.5,.255],[11.55,'swoop','scout',5,.335,.398],[12,'swoop','scout',5,.665,.287],[16.5,'solo','relay',1,.5,.38],[17.5,'pair','bomber',2,.5,.25],[20.1,'dive','talon',5,.5,.302]],
  [[.02,'vee','bomber',3,.5,.26],[1,'dive','talon',5,.5,.361],[5.6,'pair','sniper',2,.5,.267],[7.3,'line','scout',6,.5,.353],[10.1,'solo','relay',1,.5,.26],[12,'dive','talon',5,.5,.4],[15,'pair','bomber',2,.5,.33],[17,'vee','sniper',3,.5,.259],[20,'line','scout',6,.5,.356],[21,'dive','talon',4,.5,.25]]
 ]
];
export function spawnPlan(level,wave,loop,rnd){
 const groups=scenes[level][wave],arr=[],mirror=rnd()>.5?-1:1;
 for(let [time,mode,type,n,cx,cy] of groups){
    const lead=rnd()<.5?-1:1;
    for(let i=0;i<n;i++){
      let dir=(cx>.5?1:-1)*mirror;
      let k=i-(n-1)*.5;
      let x=cx+k*Math.min(.68/(n-1),mode==='pair'?.455:mode==='swoop'?.1:.176);
      let y=cy+Math.sin(i*2.8)*.024;
      if(mode==='vee')y+=.072*(n/4-Math.abs(k));
      if(mode==='swoop')y+=k*.047;
      if(mode==='dive'){const idx=(i%2?1:-1)*Math.ceil(i/2);x=.5+idx*.14*lead;y+=Math.abs(idx)*.031}
      x=.5+(x-.5)*mirror;
      const wait=mode==='dive'?.665:mode==='swoop'?.294:.142;
      const side=mode==='swoop'?dir*1.47:mode==='pair'?(x<.5?-1:1):lead*(mode==='line'||mode==='vee'?.24:.55);
      arr.push({time:(time+wait*i)/(1+Math.min(.35,loop*.092)),type,x,y,side,phase:rnd()*Math.PI*2})
    }
 }
 return arr.sort((a,b)=>a.time-b.time)
}
