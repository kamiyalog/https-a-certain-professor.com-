// Distances are expressed in seconds at the local cruising speed.
const dt=1/120, clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x))
// Map the original score budget to short groups around inputs and landings.
function spaceGuide(p){
 const marks=routeCues[p.id].map(([t,h])=>({type:'soul',u:t/120,h,len:0,value:100,bonus:-100}))
 let i=0
 for(const o of p.items){
  if(o.type!=='soul')continue
  while(i+1<marks.length && 2*o.u>marks[i].u+marks[i+1].u)i++
  const m=marks[i],points=m.value+m.bonus+o.value
  m.value=Math.max(m.value,o.value);m.bonus=points-m.value
 }
 // A quick change of direction can introduce a cue where there was no pickup.
 for(const m of marks)if(m.bonus<0){
  const donor=marks.reduce((x,y)=>x.bonus>y.bonus?x:y)
  donor.bonus-=100;m.bonus=0
 }
 // Redistribute existing points inside the power-up section, keeping each maximum.
 for(const power of p.items){
  if(power.type!=='dash'&&power.type!=='M')continue
  const dash=power.type==='dash',a=power.u-(dash ? .62 : .5)
  const pool=marks.filter(m=>m.u>=a-.02&&m.u<=a+(dash?6.2:3.55))
  const positions=dash?[[1.7,0],[2.08,188],[3.14,0],[3.53,188],[4.76,0],[4.93,118]]
    :power.multi?[[1.62,90],[1.81,90],[2.64,350],[2.82,350]]
    :[[1.37,330],[1.55,330],[2.65,320],[2.83,320]]
  for(const [t,h] of positions){
   const donor=pool.reduce((x,y)=>x.bonus>y.bonus?x:y)
   if(donor.bonus<100)break
   donor.bonus-=100
   marks.push({type:'soul',u:a+t,h,len:0,value:100,bonus:0,remote:!dash})
  }
 }
 p.items=p.items.filter(o=>o.type!=='soul').concat(marks).sort((x,y)=>x.u-y.u)
 return p
}
function buildEndless(p){
 let a=2,bag=[],last='',level=-1
 const groups=[['thorn','gap','rain','weak','magnet'],['chains','seal','wide'],['fire','slit','dash'],['pair','high','storm','liftDrop','stairsFire','glide']]
 p.extend=()=>{
  const cutoff=Math.min(p.safe,p.u-5)
  while(p.items.length&&p.items[0].u+p.items[0].len<cutoff)p.items.shift()
  while(p.plan.length&&p.plan[0][0]<cutoff)p.plan.shift()
  const tier=Math.min(3,Math.floor(a/12))
  if(!bag.length||level!==tier){
   bag=groups.slice(0,tier+1).flat()
   for(let i=bag.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]
   }
   if(level!==tier){
    const fresh=bag.filter(k=>groups[tier].includes(k))
    bag=bag.filter(k=>!fresh.includes(k)).concat(fresh)
   }
   if(bag.at(-1)===last)bag.unshift(bag.pop())
   level=tier
  }
  const pattern=last=bag.pop(),block=[]
  function put(type,t,h=0,len=0,value=0){
   const item={type,u:a+t,h,len,value};block.push(item);p.total+=value;return item
  }
  const cue=(t,h=0,v=400)=>put('soul',t,h,0,100).bonus=v-100
  const jump=(t=0,h=0,d=1)=>{p.plan.push([a+t,d]);cue(t,h)}
  const land=(t,h=0,v=500)=>put('soul',t,h,0,v)
  let end=.875
  // Divide the original takeoff reward across a short group.
  cue(-.17,0,100)
  if(['liftDrop','stairsFire','glide'].includes(pattern)){
   end=skyPass(pattern,put,(t,d)=>p.plan.push([a+t,d]))
   block.filter(o=>o.type==='soul').at(-1).value=500;p.total+=400
  }else{
  const rise=!['dash','chains','wide','fire','high'].includes(pattern)
  if(rise)cue(.17,119,100)
  p.plan.push([a,1]);cue(0,0,rise?200:300)
  switch(pattern){
   case 'thorn':put('thorn',.43);break
   case 'gap':put('gap',.22,0,.44);break
   case 'rain':put('rain',.43).lead=.22;break
   case 'weak':put('thorn',.43);put('weak',.34,150,1.48);land(.64,150);end=1.8;break
   case 'magnet':
    put('M',.5,182);put('thorn',.34);land(.875)
    jump(1.36);put('thorn',1.67);jump(1.77,187,-1);put('chains',2.25,130,.28)
    jump(2.86);put('gap',3.08,0,.44);put('rain',3.29).lead=.22
    for(const t of [1.36,1.54,2.85,3.03])put('soul',t,330,0,100).remote=true
    end=3.735;break
   case 'chains':put('thorn',.31);jump(.41,186,-1);put('chains',.91,130,.55);end=.72;break
   case 'seal':put('seal',.34,150,1.94);land(.64,150);jump(1.22,150,-1);put('thorn',1.91,150);end=1.49;break
   case 'wide':case 'fire':case 'high':
    jump(.38,187)
    if(pattern==='wide')put('gap',.22,0,.85)
    else put('fire',.65,248,.26)
    end=1.435
    if(pattern==='high'){put('deck',1.03,150,1.1);land(1.29,150);jump(1.72,150,-1);put('air',2.3,128);end=1.99}
    break
   case 'slit':put('deck',.35,150,2);put('slit',.83,150,.8);land(.64,150);jump(1.96,150,-1);end=2.23;break
   case 'dash':
    dashPass(put,Math.random()<.5)
    for(const t of [1.7,3.14,4.76]){cue(t,0,100);cue(t+.36,184,100)}
    end=6;break
   case 'pair':case 'storm':
    put('thorn',.42);jump(1.08)
    if(pattern==='storm')put('rain',1.5).lead=.22
    else put('gap',1.3,0,.44)
    end=1.955;break
  }
  const reward=tier>1&&end>1.4?1000:500
  // Leave a clear break before the next approach at high speed.
  if(a<53||['seal','chains','high'].includes(pattern)){
   cue(end+.17,0,100)
   put('soul',end,0,0,reward).bonus=-100
  }else land(end,0,reward)
  }
  block.sort((x,y)=>x.u-y.u)
  p.items.push(...block)
  // Item positions already include the block start. Add only the recovery gap.
  let finish=a+end
  for(const o of block)finish=Math.max(finish,o.u+o.len)
  a=finish+.44+.9*(1-clamp(a/80))
  p.next=a-6
 }
 do{p.extend()}while(p.next<=0)
 return p
}
function course(id){
 let endless=id===0,cat=id===13,practice=id===-1,T=endless?Infinity:practice?60:times[id]
 let p={id,T,endless,cat,practice,u:0,far:0,time:0,h:0,v:0,n:0,floor:0,safe:0,life:3,score:0,total:0,combo:0,max:0,immune:0,hit:0,flight:0,pitch:0,pulse:0,flash:0,items:[],next:0,plan:[],hints:[],route:'',end:0}
 if(!endless)p.u=p.safe=-1.8
 p.misses=0;p.picked=0;p.earned=0
 p.speed=()=>endless?400+400*clamp(p.time/100):practice?400:cat?475+215*clamp(Math.min((p.u-8)/101,(p.T-p.u)/15)):400+24*(id-1)
 if(endless)return buildEndless(p)
 if(id>0)return placeSkyPasses(spaceGuide(buildRoute(p)))
 function put(type,u,h=0,len=0,value=0){p.items.push({type,u,h,len,value});p.total+=value}
 function soul(u,h=0,v=100){put('soul',u,h,0,v)}
 function deck(u,h,len,weak=false){put(weak?'weak':'deck',u,h,len)}
 // The practice sequence is fixed so that prompts and cues stay aligned.
 for(const [k,type] of [0,3,2,0,2,3,0,4,4,0,4,4,2,2,1].entries()){
  const a=2+k*3.6,double=type===3,platform=double||type===2
  if(k<4)p.hints.push([a,'jump'])
  if(k===1)p.hints.push([a+.38,'double'])
  if(k===1||k===2)p.hints.push([a+1.52,'down'])
  if(k===3)p.hints.push([a+.55,'dive'])
  if(type===4){put('air',a+.6,127);continue}
  p.plan.push([a,1])
  if(double)p.plan.push([a+.38,1])
  if(k===3)p.plan.push([a+.55,-1])
  if(type===1)put('gap',a+.21,0,.44)
  else put('thorn',a+.435)
  if(platform){
   if(double)deck(a+.24,150,.58)
   deck(a+(double?.6:.34),double?300:150,double?1.13:1.34)
   p.plan.push([a+1.52,-1]);put('air',a+2.21,125)
  }
 }
 deck(T-2.16,150,2.7)
 // Keep the practice score budget while giving elevated cues a distinct colour.
 const marks=routeCues[-1]
 for(const [i,[t,h]] of marks.entries()){
  const base=h>=300?1000:h>=150&&h%150===0?500:100
  soul(t/120,h,base)
 }
 const pickups=p.items.filter(o=>o.type==='soul')
 for(let i=0;p.total<24100;i++){
  const o=pickups[i%pickups.length]
  o.bonus=(o.bonus||0)+100;p.total+=100
 }
 p.items.sort((x,y)=>x.u-y.u)
 return p
}
function act(p,dir){
 if(p.hit||p.flight||p.route)return
 if(dir>0&&p.n<2&&p.h<397&&p.h>=0){
 p.diveAt=null;p.diving=false;p.n++;p.v=880;p.floor=null;p.drop=0;sfx(6+p.n);voice(1+Math.floor(Math.random()*3))
 }else if(dir<0&&p.h>0){
  if(p.floor)breakSeal(p,p.floor)
  // Buffer an airborne dive only through imminent contact, never through two decks.
  p.dropUntil=p.floor===null?p.u+.15:-Infinity
  p.drop=p.floor||0;p.floor=null;p.v=Math.min(-300,p.v);p.diving=true;p.diveAt=p.time;p.diveLand=null;sfx(9)
 }
}
function breakSeal(p,height){
 for(const o of p.items)if(o.type==='seal'&&o.h===height&&o.u<=p.u&&p.u<=o.u+o.len&&!o.broken){
  o.broken=true;o.at=p.time;sfx(17)
 }
}
function rainHeight(o,u){
 const q=clamp((u-o.u+o.lead+.53)/.53)
 return o.h+(710-o.h)*(1-q*q)
}
const hazards=new Set(['ember','gap','thorn','air','rain','fire','chains','slit'])
// Rewind to solid road. A long airborne sequence may have no recent grounded sample.
function recoverPoint(p){
 const lower=Math.max(p.safe,p.rewind?.from??-Infinity,p.u-1.45)
 const ideal=Math.max(lower,p.u-.95)
 let target=ideal,best=-Infinity
 for(let k=0;k<=28;k++){
  const u=p.u-k*.05
  if(u<lower-1e-6)break
  let rating=-Math.abs(u-ideal),road=true
  for(const o of p.items){
   if(o.u>u+1)break
   if(!hazards.has(o.type)||o.u+o.len<u-.4)continue
   if(o.type==='gap'&&o.u-.08<u&&u<o.u+o.len+.08){road=false;break}
   if(o.u<u+.50&&o.u+o.len>u-.18)rating-=2
  }
  if(road&&rating>best){best=rating;target=u}
 }
 // If the whole approach was over a pit, the recovery bridge carries the rider.
 p.safe=target
 p.safeDistance=Math.max(0,p.distance-(p.u-target)*p.speed())
}
function collect(p,o){
 if(o.remote&&p.magnet>p.u){p.pulled=(p.pulled||0)+1;p.pullAt=p.time}
 const points=o.value+(o.bonus||0)
 p.picked++;p.earned+=points
 o.got=true;o.at=p.time;p.score+=points;p.max=Math.max(p.max,++p.combo)
 if([10,30,50,100].includes(p.combo))p.pulse=.3
}
function tick(p){
 if(p.route){p.end+=dt;if(p.route==='配魂中')p.distance+=240*dt;return}
 p.time+=dt
 if(p.hit>0){
 p.hit-=dt
 if(p.hit<=0){
 if(!p.life){p.route='終了';return}
 Object.assign(p,{u:p.safe,distance:p.safeDistance||0,h:0,v:0,n:0,drop:0,floor:0,immune:p.guard,bridge:null,hit:0,diving:false,pitch:0})
 for(let o of p.items)if(o.u+o.len>=p.safe){if(o.type==='weak')o.timer=undefined;if(o.type==='seal')o.broken=false;if(o.type==='M'||o.type==='dash')o.got=false}
 sfx(16);voice(6)
 }return}
 let speed=p.speed(),old=p.h,prev=p.u
 // Once clearly below the lip, fall inside the opening instead of sliding under solid road.
 if(old>=-12||p.flight)p.u+=dt*(p.flight?2:1);
 p.distance=(p.distance||0)+(p.u-prev)*speed
 p.far=Math.max(p.far,p.u);p.immune=Math.max(0,p.immune-dt);p.pulse-=dt;p.flash-=dt
 if(p.endless&&p.u>=p.next)p.extend()
 let floor=0,weak,gap=false,safe=true,near=p.near||(p.near=[]),barrier=false
 // Dense endless sequences still need a grounded checkpoint between hazards.
 const compact=p.endless&&p.u-p.safe>1.5
 const ahead=compact?.50:.85,behind=compact?.18:.42
 near.length=0
 for(let o of p.items){
 if(o.u>p.u+1)break
 if(o.u+o.len<p.u-.6)continue
 let d=p.u-o.u
 if(hazards.has(o.type)&&d>-ahead&&d<o.len+behind)safe=false
 if(o.type==='weak'&&o.timer!==undefined&&o.timer<.77){o.timer+=dt;if(o.timer>=.77)sfx(17)}
 if(d>=0&&d<=o.len){
 if(o.type==="gap"){
 // Wheel support at both lips, with extra reach on landing. Never close a narrow pit.
 const margin=Math.min(1,o.len*speed/128)
 gap=d*speed>26*margin && (o.len-d)*speed>34*margin
 // A recovery crossing lasts to this pit's far edge, independently of damage immunity.
 if(p.immune)p.bridge=o
 }
 if((o.type==="deck"||o.type==="seal"&&!o.broken||o.type==="weak"&&!(o.timer>=.77))&&old>=o.h&&o.h>floor&&p.drop!==o.h){floor=o.h;weak=o.type==='weak'?o:null}
 }
 if(d*speed>=-42&&(d-o.len)*speed<=42){
 if(o.type==='chains'&&p.h+(p.diving?76:100)>o.h||o.type==='fire'&&p.h<o.h||
    o.type==='slit'&&(p.h<135||p.h>190))barrier=true
 }
 if(p.flight&&o.u>prev&&o.u<=p.u&&hazards.has(o.type)){
  p.cleared++;p.breakAt=p.time
 }
 if(Math.abs(d)*speed<90)near.push(o)
 }
 if(p.bridge&&(p.u<p.bridge.u||p.u>p.bridge.u+p.bridge.len))p.bridge=null
 // A dive started just above a ledge should go through it, even on a touch screen.
 if(p.diving&&p.u<=p.dropUntil&&floor>0&&old>=floor&&old+p.v*dt-2000*dt*dt<=floor){
  breakSeal(p,floor);p.dropUntil=-Infinity
  p.drop=floor;floor=0;weak=null
 }
 if(p.flight){
 let left=p.flight-p.u
 p.h=Math.min(212,p.h+dt*360)
 if(left<.65)p.h=212*Math.max(0,left/.65)
 if(left<=0){p.h=p.v=p.n=p.flight=p.floor=0;sfx(19)}
 }else{
 p.v-=2000*dt;p.h+=p.v*dt
 let roof=p.cat?465:150+clamp(((p.T-p.u)*speed-270)*.75,0,300)
 if(p.h>roof){p.h=roof;p.v=Math.min(0,p.v)}
 if(gap&&!floor&&!p.bridge)floor=-Infinity
 const lip=floor===0&&!gap&&old>=-12
 if(p.v<=0&&(old>=floor||lip)&&p.h<=floor){
 if(p.diving)p.diveLand=p.time
 if(p.floor===null)sfx(10)
 p.floor=p.h=floor;p.v=p.n=p.drop=0;p.diving=false
 if(weak&&weak.timer===undefined)weak.timer=0
 if(!floor&&!gap&&(safe||p.immune>.4&&!barrier&&!near.some(o=>['thorn','air'].includes(o.type)))){p.safe=p.u;p.safeDistance=p.distance}
 }else{p.floor=null;if(p.v<0&&!p.n)p.n=1}
 }
 p.pitch+=(clamp(-p.v*.00015,-.13,.12)-p.pitch)*.16
 let sound=0,damage=barrier
 for(let o of near){
 let dx=(o.u-p.u)*speed
 if(o.type==='halo'&&prev<o.u&&p.u>=o.u&&Math.abs(p.h-o.h)<78&&!p.flight){
  p.v=Math.sqrt(4000*(380-p.h));p.n=1;p.floor=null;p.diving=false;p.diveAt=null;p.drop=0
  o.flashAt=p.time;sfx(8)
 }
 if(o.type==='ember'&&Math.abs(dx)<49&&p.h<o.h+25&&p.h+(p.diving?76:98)>o.h-25)damage=true
 if(o.type==='M'&&!o.got&&Math.abs(dx)<45&&Math.abs(o.h-p.h)<87){
 o.got=true;p.pulled=0;sfx(12)
 p.magnet=p.u+4.5
 // Pull in recently missed souls as well as the next group.
 for(const item of p.items)if(item.type==='soul'&&!item.got&&item.u<p.u&&item.u>=p.u-.85)collect(p,item)
 }
 if(o.type==='dash'&&!o.got&&Math.abs(dx)<50&&Math.abs(o.h-p.h)<90){
 o.got=true;p.cleared=0;p.diveAt=null;p.flight=o.u+o.len;p.magnet=Math.max(p.magnet||0,p.flight+2);p.v=0;p.diving=false;p.floor=null;sfx(18)
 }
 if(o.type==='soul'&&!o.got&&((p.magnet>p.u&&Math.abs(dx)<75)||(p.flight&&dx<=36&&dx>=-45)||(Math.abs(dx)<42&&Math.abs(p.h-o.h)<(o.h===450?52:78)))){
 collect(p,o)
 sound=Math.max(sound,o.value)
 }
 if(o.type==='rain'&&Math.abs(dx)<60){let h=rainHeight(o,p.u);if(p.h<h+72&&p.h+(p.diving?76:98)>h)damage=true}
 if((o.type==='thorn'||o.type==='air')&&Math.abs(dx)<59&&p.h<o.h+63&&p.h+(p.diving&&o.type==='air'?76:98)>o.h)damage=true
 }
 if(p.strict&&near.some(o=>o.type==='soul'&&!o.got&&(p.u-o.u)*speed>45)){
  p.route='終了';p.missed=true;sfx(14);return
 }
 if(sound&&(!p.flight||!p.lastSound||p.time-p.lastSound>.12||sound>100)){sfx(sound===100?11:sound===500?12:13);p.lastSound=p.time}
 // Let a recovery finish crossing the current barrier before protection expires.
 if(p.immune>0&&p.immune<.12&&damage)p.immune=.12
 if(!p.flight&&!p.immune&&(damage||p.h< -100)){
 p.diveAt=null;p.misses++
 recoverPoint(p)
 p.guard=p.endless?2.25:3.2
 p.combo=0;p.hit=.57;p.flash=.55;p.loss=p.endless?0:Math.floor(p.score/10);p.score-=p.loss
 if(p.endless)p.life--
 if(p.life){
  const span=p.u-p.safe
  p.hit=p.endless?.57:.68+Math.min(.72,span*.17)
  p.rewind={from:p.u,to:p.safe,start:p.distance,finish:p.safeDistance||0,duration:p.hit}
 }else p.rewind=null
 sfx(damage?14:15);voice(damage?4:5)
 }
 if(p.u>=p.T-1e-7){
 p.route=p.cat&&p.h>=449&&p.floor===450?'配魂中':p.h>=75?'天国':'地獄'
 p.h=p.route==='配魂中'?450:p.route==='天国'?150:0;p.v=0
 if(p.route!=='配魂中'){sfx(p.h?20:21);voice(7)}
 }
}
