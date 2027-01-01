// Distances are expressed in seconds at the local cruising speed.
const dt=1/120, clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x))
// Thin only new groups. Keep the endpoints, changes of direction and rare souls.
// A removed pickup's points travel with its nearest retained blue neighbour.
function spaceGuide(p,start=0){
 const group=p.items.slice(start).filter(o=>o.type==='soul').sort((a,b)=>a.u-b.u)
 const omit=new Set()
 const inputs=p.plan.map(a=>a[0])
 for(let i=1;i<group.length-1;i++){
  const a=group[i-1],b=group[i],c=group[i+1]
  if(b.value!==100||omit.has(a)||c.u-a.u>.51||inputs.some(t=>Math.abs(b.u-t)<.045))continue
  if((b.h-a.h)*(c.h-b.h)<0 && Math.min(Math.abs(b.h-a.h),Math.abs(c.h-b.h))>8)continue
  if((b.h<5)!==(a.h<5)||(b.h<5)!==(c.h<5))continue
  if(Math.abs(b.h-(a.h+c.h)*.5)>55)continue
  const target=a.value===100&&(c.value!==100||b.u-a.u<=c.u-b.u)?a:c
  if(target.value!==100||target.bonus)continue
  target.bonus=b.value;omit.add(b)
 }
 if(omit.size)p.items=p.items.filter(o=>!omit.has(o))
 return p
}
function course(id){
 let endless=id===0,cat=id===13,practice=id===-1,T=endless?Infinity:practice?60:times[id]
 let p={id,T,endless,cat,practice,u:0,far:0,time:0,h:0,v:0,n:0,floor:0,safe:0,life:3,score:0,total:0,combo:0,max:0,immune:0,hit:0,flight:0,pitch:0,pulse:0,flash:0,items:[],next:0,plan:[],hints:[],route:'',end:0}
 p.speed=()=>endless?Math.min(800,400+80*Math.floor(p.time/60)):practice?400:cat?475+215*clamp(Math.min((p.u-8)/101,(p.T-p.u)/15)):400+24*(id-1)
 if(id>0)return spaceGuide(buildRoute(p))
 function put(type,u,h=0,len=0,value=0){p.items.push({type,u,h,len,value});p.total+=value}
 function soul(u,h=0,v=100){put('soul',u,h,0,v)}
 function deck(u,h,len,weak=false){put(weak?'weak':'deck',u,h,len)}
 let pos=2,k=0,seed=97+id*53
 function random(n){seed=(seed*16807)%2147483647;return Math.floor(n*(endless?Math.random():seed/2147483647))}
 function block(a,type){
 let double=type===3||type===6
 if(type===4){put('air',a+.6,127);for(let j=0;j<10;j++)soul(a+j*.22);return}
 if(type===7){
  put('dash',a+.4,175,5.6);if(!endless)p.plan.push([a,1])
  for(let j=0;j<33;j++)soul(a+.56+j*.154,[0,150,300,150][j%4],j===22?500:100)
  put('gap',a+1.3,0,.41);put('air',a+2.42,148);put('thorn',a+3.46);put('gap',a+4.5,0,.45);return
 }
 if(!endless)p.plan.push([a,1]);if(double&&!endless)p.plan.push([a+.38,1])
 let z=double?300:150,platform=[2,3,5,6].includes(type)
 if(type===1)put('gap',a+.21,0,.44)
 else put('thorn',a+.435)
 if(platform){
 deck(a+(double?.6:.34),z,double?1.13:1.34,type===5||type===6)
 if(double)deck(a+.24,150,.58)
 if(type===2||type===3){p.plan.push([a+1.52,-1]);put('air',a+2.21,125)}
 }
 for(let j=0;j<=5;j++){
 let t=.163*j,H=q=>880*q-1000*q*q
 let h=double&&t>.38?H(.38)+H(t-.38):H(t)
 soul(a+t,Math.max(platform&&t>.55?z:0,h))
 }
 if(platform){
 soul(a+1.07,z);soul(a+1.32,z,double&&k%4===0?1000:500)
 if(type===2||type===3)soul(a+1.7,z-90)
 else soul(a+1.6,z-36)
 }else{ soul(a+1.12);soul(a+1.37,0,type===1?500:100)}
 for(let t=type===6?2.36:2.09;t<=p.spacing-.22;t+=.245)soul(a+t)
 }
 p.extend=()=>{
 const start=k===0?0:p.items.length
 let bound=endless?p.u+20:T-(cat?6:3)
 while(pos<bound){
 let tier=endless?Math.min(5,Math.floor(pos/60)):practice?0:cat?2:Math.floor((id-1)/4)
 p.spacing=endless?Math.max(2.52,3.45-tier*.16):practice?3.6:3.4-tier*.25-(id-1)%4*.065
 let type=random(tier===0?5:tier===1?7:8)
 if(endless&&tier>=3&&Math.random()<Math.min(.85,.2+pos/1200))type=[3,5,6,1][random(4)]
 if(!endless&&k<4)type=practice?[0,3,2,4][k]:[[0,1,2,3],[1,2,0,3],[2,3,4,1],[3,0,2,1]][(id-1)%4][k]
 if(tier>=1&&k===4)type=5
 if(tier>=2&&k%9===6)type=7
 if(practice&&k===3)type=0
 if(type===7&&pos+8>bound)type=3
 if(pos+p.spacing>bound)break
 if(practice&&k<4)p.hints.push([pos,['jump','double','down','dive'][k]])
 if(!endless&&[5,6,7].includes(type))p.hints.push([pos-1.35,type===7?'dash':'weak'])
 if(type===7&&!endless){bound+=2.85;T+=2.85;p.T=T}block(pos,type);pos+=type===7?7.9:p.spacing;k++
 }
 if(endless)spaceGuide(p,start)
 p.items.sort((a,b)=>a.u-b.u)
 }
 for(let j=0;j<5;j++)soul(.6+j*.23)
 p.extend()
 if(!endless){
 for(let t=pos;t<T-(cat?5:2.2);t+=.24)soul(t)
 deck(T-(cat?5:2.16),150,cat?5.55:2.7)
 if(cat){deck(T-3.2,300,1.9);deck(T-1.85,450,3.3)}
 }
 return endless?p:spaceGuide(p)
}
function act(p,dir){
 if(p.hit||p.flight||p.route)return
 if(dir>0&&p.n<2&&p.h<397&&p.h>=0){
 p.n++;p.v=880;p.floor=null;p.drop=0;sfx(6+p.n);voice(1+Math.floor(Math.random()*3))
 }else if(dir<0&&p.h>0){for(let o of p.items)if(o.type==="seal"&&o.h===p.floor&&o.u<=p.u&&o.u+o.len>=p.u&&!o.broken){o.broken=true;o.at=p.time;sfx(17)}p.drop=p.floor||0;p.floor=null;p.v=Math.min(-300,p.v);p.diving=true;sfx(9)}
}
function rainHeight(o,u){
 const q=clamp((u-o.u+o.lead+.53)/.53)
 return o.h+(710-o.h)*(1-q*q)
}
function tick(p){
 if(p.route){p.end+=dt;if(p.route==='配魂中')p.distance+=240*dt;return}
 p.time+=dt
 if(p.hit>0){
 p.hit-=dt
 if(p.hit<=0){
 if(!p.life){p.route='終了';return}
 Object.assign(p,{u:p.safe,distance:p.safeDistance||0,h:0,v:0,n:0,drop:0,floor:0,immune:1.85,bridge:null,hit:0,diving:false,pitch:0})
 for(let o of p.items)if(o.u+o.len>=p.safe){if(o.type==='weak')o.timer=undefined;if(o.type==='seal')o.broken=false;if(o.type==='M')o.got=false}
 sfx(16);voice(6)
 }return}
 let speed=p.speed(),old=p.h,prev=p.u
 // Once clearly below the lip, fall inside the opening instead of sliding under solid road.
 if(old>=-12||p.flight)p.u+=dt*(p.flight?2:1);
 p.distance=(p.distance||0)+(p.u-prev)*speed
 p.far=Math.max(p.far,p.u);p.immune=Math.max(0,p.immune-dt);p.pulse-=dt;p.flash-=dt
 if(p.endless&&p.u>=p.next){p.items=p.items.filter(o=>o.u+o.len>p.u-6);p.extend();p.next=p.u+7}
 let floor=0,weak,gap=false,safe=true,near=[],barrier=false
 for(let o of p.items){
 if(o.u>p.u+1)break
 if(o.u+o.len<p.u-.6)continue
 let d=p.u-o.u
 if(['gap','thorn','air','rain','fire','chains','slit'].includes(o.type)&&d>-.85&&d<o.len+.42)safe=false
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
 if(o.type==='chains'&&p.h+100>o.h||o.type==='fire'&&p.h<o.h||
    o.type==='slit'&&(p.h<135||p.h>190))barrier=true
 }
 if(Math.abs(d)*speed<90)near.push(o)
 }
 if(p.bridge&&(p.u<p.bridge.u||p.u>p.bridge.u+p.bridge.len))p.bridge=null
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
 if(o.type==='M'&&!o.got&&Math.abs(dx)<45&&Math.abs(o.h-p.h)<87){
 o.got=true;sfx(12)
 p.magnet=p.u+3.12
 }
 if(o.type==='dash'&&!o.got&&Math.abs(dx)<50&&Math.abs(o.h-p.h)<90){
 o.got=true;p.flight=o.u+o.len;p.v=0;p.diving=false;p.floor=null;sfx(18)
 }
 if(o.type==='soul'&&!o.got&&((p.magnet>p.u&&Math.abs(dx)<75)||(p.flight&&dx<=36&&dx>=-45)||(Math.abs(dx)<42&&Math.abs(p.h-o.h)<(o.h===450?52:78)))){
 o.got=true;o.at=p.time;p.score+=o.value+(o.bonus||0);p.max=Math.max(p.max,++p.combo)
 if([10,30,50,100].includes(p.combo))p.pulse=.3
 sound=Math.max(sound,o.value)
 }
 if(o.type==='rain'&&Math.abs(dx)<60){let h=rainHeight(o,p.u);if(p.h<h+72&&p.h+98>h)damage=true}
 if((o.type==='thorn'||o.type==='air')&&Math.abs(dx)<59&&p.h<o.h+63&&p.h+98>o.h)damage=true
 }
 if(sound&&(!p.flight||!p.lastSound||p.time-p.lastSound>.12||sound>100)){sfx(sound===100?11:sound===500?12:13);p.lastSound=p.time}
 if(!p.flight&&!p.immune&&(damage||p.h< -100)){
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
