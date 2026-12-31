// One authored sequence per request. The final approach is reserved for gate selection.
const times=[0,45,48,51,54,63,66,69,72,84,88,92,96,140]
const routes=[
 '',
 'J R G H J G R U H R J U G R C H',
 'G R J G L H C R U G J H R C G L J',
 'H G U R S J C H L U J R S R G U H',
 'R C U J H L G S R H C L U E J G S C',
 'W H J F R U W L N G E F C H S W N U G L',
 'B G H U J L R J S E W K J F G B N L U K S',
 'M C W S L R F G E M K H B S N C M L F K U G',
 'D H G R F B D C S L V W K D N J B E F U H S L',
 'A H S B W D K F E L N A V C U S K G V N F L D C',
 'T G S F B H T V D L K C M E N B F U A K S D T L V C W',
 'P C G D S T W P N L B V A E K F D C T U P B S V N K T',
 'K T D C P S B E A V L F P K N T B E V P D F K S C T V',
 'H G S W B L E M F C D T P K A N S V B T E F P C K L N D T V S P K B F D T E V L S G R'
]
const features={
 rain:['落下する鉄菱','赤い矢印は鉄菱の落下地点。着地した鉄菱にも当たり判定があります。魂の列に沿って、上を跳ぶか足場の下へ抜けよう。'],
 B:['垂れ鎖','赤い鎖に触れると被弾します。棘を跳び越えたら、降下して鎖の下をくぐろう。'],
 M:['魂寄せ','青い渦を取ると、周囲の魂が約3秒間引き寄せられます。障害物には注意。'],
 D:['封印床','紫の印が入った床は、乗ってから降下すると割れます。棘の手前で下へ抜けよう。'],
 T:['鬼火の壁','赤い炎が路面から高く立ち上がります。２段ジャンプで壁の上を越えよう。'],
 P:['狭間の結界','上下の結界に触れると被弾します。中段の足場に着地し、隙間を走り抜けよう。']
}
function buildRoute(p){
 const lengths={J:1.24,G:1.3,R:1.65,U:2.29,S:3.17,L:1.73,C:2.8,W:2.2,F:3.14,B:3.14,M:3.7,D:2.72,A:4.72,T:3.26,P:3.35,H:2.54,E:3.42,N:3.43,K:3.76,V:4.12}
 const list=routes[p.id].split(' '),end=p.T-(p.cat?5.6:2.55)
 let a=2,n=list.length
 const room=end-a-list.reduce((sum,k)=>sum+lengths[k],0)
 if(room<-.001)throw Error('course overflow '+p.id+' '+room)
 const weights=list.map((k,i)=>.4+((i*7+p.id*3)%11)/10+(i<n*.35?.32:0)+(i===n-1?.5:0))
 const sum=weights.reduce((x,y)=>x+y),seen={}
 const item=(type,t,h=0,len=0,value=0)=>{let o={type,u:a+t,h,len,value};p.items.push(o);p.total+=value;return o}
 const orb=(t,h=0,v=100)=>item('soul',t,h,0,v)
 const row=(t,to,h=0,step=.235)=>{for(;t<=to;t+=step)orb(t,h)}
 const actAt=(t=0,d=1)=>p.plan.push([a+t,d])
 const arc=(t=0,h=0,until=.83)=>{actAt(t);for(let q=0;q<=until;q+=.164)orb(t+q,h+870*q-1000*q*q)}
 const spikes=(t=.43,h=0)=>item('thorn',t,h)
 const pit=(t=.22,len=.43)=>item('gap',t,0,len)
 const ledge=(t,h,w)=>item('deck',t,h,w)
 const drop=(t,h)=>{actAt(t,-1);orb(t+.16,h-74)}
 row(-1.42,-.25)
 // Falling iron lands shortly before the rider reaches its column.
 const fall=(t,h=0,dodge=false)=>{
  if(!shown.has('rain')){shown.add('rain');p.hints.push([a+t-1.46,'rain'])}
  item('rain',t,h).lead=dodge?-.045:.27-p.id*.006
 }
 let shown=new Set
 for(let i=0;i<n;i++){
 let code=list[i],len=lengths[code]+room*weights[i]/sum,rich=i%5===2?1000:500
 let count=seen[code]||0;seen[code]=count+1
 let v=((count*3+p.id+code.charCodeAt(0))%7)/6
 let tag=code==='K'?'B':code==='V'?'D':code==='N'?'weak':features[code]?code:code==='A'?'dash':'WF'.includes(code)?'weak':''
 if(tag&&!shown.has(tag)){shown.add(tag);p.hints.push([a-1.45,tag])}
 // Each replacement uses the same time budget as the original span.
 const rank=p.id
 const cut=(q=0)=>{arc(q,0,.34);spikes(q+.31);drop(q+.405,187);item('air',q+.91,130)}
 const twin=(q=0)=>{arc(q,0,.32);arc(q+.37,184,.8);pit(q+.21,.85);orb(q+.78,370,rich)}
 let pattern=code
 if(rank>=1&&code==='R'&&i>1&&(rank>1||count===1))pattern=rank>=4?'quick':'hop'
 if(rank>=2&&code==='H'&&i>0)pattern='split'
 if(rank>=3&&code==='C'&&i>0)pattern=rank>=6?'storm':'sync'
 if(rank>=4&&code==='G'&&i>0)pattern=rank>=6?'bolt':'quick'
 if(rank>=4&&code==='L'&&i>0)pattern='chasm'
 if(rank>=5&&code==='W'&&i>0)pattern='step'
 if(rank>=5&&code==='U')pattern='split'
 if(rank>=5&&code==='S'&&i>0)pattern='stairs'
 if(rank>=7&&code==='F')pattern='high'
 if(rank>=8&&code==='E')pattern='ridge'
 if(rank>=8&&code==='N')pattern='gauntlet'
 if(rank>=9&&code==="B")pattern="storm"
 if(rank>=8&&code==="J")pattern="quick"
 if(rank>=8&&code==='B'&&(rank<=9||count%2===0))pattern='weave'
 if(rank>=10&&code==='K'&&count%2===1)pattern='weave'
 if(rank>=11&&code==='C')pattern='snap'
 switch(pattern){
 case 'snap':case 'weave':{
  const beat=(pattern==='snap'?1.02:1.06)+.045*v
  for(let k=0;k<2;k++){
   const t=beat*k
   arc(t,0,.34);spikes(t+.31);drop(t+.39,187)
   if(k===1&&pattern==='weave')item('chains',t+.79,142,.108)
   else item('air',t+.81,140)
   orb(t+.805)
  }
  if(pattern==='weave'){arc(2*beat);fall(2*beat+.39);orb(2*beat+.885,0,rich)}
  else row(beat+1,len-.15)
  break}

 case 'hop':arc();spikes(.42);row(1.02,len-.17);break
 case 'quick':cut();row(.9,len-.15);break
 case 'bolt':arc();fall(.43);orb(1,0,500);break
 case 'chasm':twin();orb(1.43,0,500);break
 case 'sync':cut();arc(1.33);pit(1.55,.48);row(2.36,len-.18);break
 case 'storm':{
 let q=1.32+.16*v
 cut();arc(q);fall(q+.34);fall(q+.55);row(q+1.04,len-.16);break}
 case 'split':{
 let q=1.04+.17*v
 arc(0,0,.5);ledge(.33,150,q+.23);spikes(.39);orb(.77,150)
 arc(q,150,.78);if(rank>=4)fall(q+.42,150);else spikes(q+.4,150)
 pit(q+.52,.39);orb(q+1.02,0,rich);break}
 case 'step':{
 arc(0,0,.53);item('weak',.32,150,1.35);pit(.31,.55);orb(.77,150)
 drop(.97,150);fall(1.53,150,true);orb(1.4,0,500);row(1.65,len-.19);break}
 case 'stairs':{
 arc(0,0,.54);spikes();ledge(.35,150,1.03);orb(.76,150)
 pit(.67,.82);arc(.94,150,.5);fall(1.31,150);ledge(1.26,300,.95);orb(1.65,300,rich)
 drop(1.81,300);ledge(1.96,150,.76);orb(2.18,150)
 drop(2.32,150);item('air',2.92,129);orb(2.79);break}
 case 'high':{
 twin();item('weak',.83,300,1.4);orb(1.27,300,500)
 drop(1.48,300);fall(2,300,true);orb(1.91);arc(2.13);pit(2.37,.41);break}
 case 'ridge':{
 arc(0,0,.51);ledge(.3,150,1.25);pit(.31,.58);orb(.71,150)
 arc(.94,150,.36);fall(1.31,150);drop(1.41,338)
 item('air',2.06,132);orb(1.93,0,rich);arc(2.32);fall(2.75);break}
 case 'gauntlet':{
 cut();twin(1.25);item('weak',2.11,300,1.12);orb(2.52,300,rich)
 drop(2.67,300);fall(3.19,300,true);orb(3.16);break}

 // Viaduct: stay above the street, then choose the exit from the deck.
 case 'H':{
 arc(0,0,.52);ledge(.32,150,1.28+v*.45);pit(.54,.42+v*.26)
 row(.73,1.42+v*.45,150);orb(1.58+v*.45,150,500);row(2.28,len-.2);break}
 // Skip between two separate platforms; the second obstacle sits on the first.
 case 'E':{
 let q=1+v*.42
 arc(0,0,.51);ledge(.31,150,q+.28);row(.74,q-.14,150)
 spikes(.43);arc(q,150);spikes(q+.43,150)
 ledge(q+.7,150,.69);orb(q+1.13,150,rich);row(q+1.93,len-.18);break}
 // A high entry, followed by two separate landings. No automatic bounce.
 case 'N':{
 let q=.34+.1*v
 arc(0,0,.32);arc(q,175,.57);pit(.26,.73)
 item('weak',.81,300,1.08);orb(1.21,300,rich);orb(1.47,300)
 ledge(1.69,150,1.17);orb(2.05,236);orb(2.29,150);drop(2.43,150)
 item('air',3.06,138);row(2.86,len-.2);break}
 // Dive below a chain, climb from the tunnel mouth to an elevated exit.
 case 'K':{
 arc(0,0,.34);spikes(.32);drop(.41,188)
 item('chains',.88,129,.32+v*.19);row(.89,1.38)
 let q=1.62+.25*v
 arc(q,0,.5);pit(q+.24,.62);ledge(q+.32,150,1.5)
 orb(q+.75,150,500);orb(q+1.08,150);drop(q+1.19,150);fall(q+1.68,150,true);orb(q+1.62);break}
 // Two-stage descent from a sealed upper floor.
 case 'V':{
 arc(0,0,.52);spikes();ledge(.3,150,1.08);orb(.77,150)
 let q=.98+.19*v
 pit(.67,.84);pit(1.67,.61);arc(q,150,.5);item('seal',q+.36,300,1.93);orb(q+.76,300,rich);orb(q+1,300)
 drop(q+1.16,300);spikes(q+1.83,300)
 ledge(q+1.31,150,1.4);fall(q+2.52,150,true);orb(q+1.62,150);orb(q+1.88,150)
 drop(q+2,150);item('air',q+2.6,142);row(q+2.4,len-.19);break}

 case 'J':arc();spikes(.335+v*.19);row(1,len-.2);break
 case 'G':arc();pit(.27-v*.075,.33+v*.15);orb(1,0,500);row(1.25,len-.2);break
 case 'L':arc(0,0,.31);arc(.32+.14*v,178,.81);pit(.25,.66+v*.17);orb(.83,382,rich);row(1.52,len-.2);break
 case 'R':item('air',.33,128+v*72);if(count%2)item('air',1.07,132);row(0,len-.2);break
 case 'C':arc();spikes();item('air',1.26,124);row(1,1.38);arc(1.52+.21*v);pit(1.74+.21*v);row(2.67,len-.2);break
 case 'U':case 'D':case 'W':
 arc(0,0,.5);spikes()
 item(code==='W'?'weak':code==='D'?'seal':'deck',.34,150,code==='D'?2.1:1.48)
 row(.72,1.02,150);orb(1.17,150,500)
 if(code==='W'){orb(1.55,106);row(1.94,len-.2)}
 else{drop(1.24+.24*v,150);orb(1.77,0,code==='D'?rich:100);if(code==='D'){fall(1.99,150);spikes(2.31,150)}else item('air',2.06,136);row(2,len-.2)}
 break
 case 'S':case 'F':
 arc(0,0,.5);ledge(.3,150,1.02);spikes();orb(.76,150)
 arc(1,150,.5);item(code==='F'?'weak':'deck',1.4,300,1.18)
 orb(1.76,300,rich);orb(2,300)
 if(code==='S'){drop(2.17,300);orb(2.48,117);item('air',2.9,151);row(2.74,len-.2)}
 else {orb(2.64,236);orb(2.85,90)}
 break
 case 'B':{
 // A short arc followed by a low tunnel. The second ceiling varies by section.
 let offset=i%2?.025:0
 arc(0,0,.45);spikes(.32);drop(.4,186)
 item('chains',.866+offset,129,.55);orb(.84,0,500);row(1.08,1.55)
 if(count%2===1){arc(1.92);fall(2.34);orb(2.98)}
 else {arc(1.84);pit(2.07);row(2.93,len-.2)}
 break}
 case 'M':arc();item('M',.4,190)
 for(let j=0;j<14;j++)orb(1+j*.172,150+145*Math.sin(j*1.23),j===9?rich:100)
 if(count%2){actAt(1.3);pit(1.53);actAt(2.49);fall(2.91)}else{actAt(1.37);actAt(1.77,-1);spikes(1.67);item('air',2.26,127);actAt(2.68);pit(2.89)}
 row(3.54,len-.16);break
 case 'A':item('dash',.4,175,5.6);actAt();p.T+=2.85;len+=2.85
 for(let j=0;j<32;j++)orb(.58+j*.158,[0,150,300,150][j%4],j===22?rich:100)
 pit(1.35);item('air',2.45,146);spikes(3.5);pit(4.53);row(6.34,len-.23);break
 case 'T':{
 let second=.34+.1*v
 arc(0,0,.33);arc(second,185,.79)
 item('fire',.63+v*.035,248,.24+.09*v);orb(.88,382,rich)
 if(count%2===1){ledge(1.03,150,1.07);orb(1.41,150);orb(1.73,150);drop(1.67,150);item('air',2.18,129);orb(2.08);arc(2.42);fall(2.82)}
 else {orb(1.48);cut(1.75);row(2.73,len-.17)}
 break}
 case 'P':{
 arc(0,0,.5);ledge(.35,150,2.26)
 item('slit',.83+v*.1,150,.64+.33*v);row(.78,1.78,150);orb(1.98,150,rich)
 if(count%2){drop(2.04,150);fall(2.48,150,true);orb(2.4);arc(2.52,0,.66);spikes(2.91)}
 else{arc(2.12,150,.35);fall(2.49,150);drop(2.62,340);orb(3.12,0)}
 break}
 }
 if(len-lengths[code]>.55){let last=Math.max(...p.items.filter(o=>o.value).map(o=>o.u))-a;row(last+.255,len-.23)}
 a+=len
 }
 ledge((p.cat?-5:-2.16)+p.T-a,150,p.cat?5.55:2.7)
 if(p.cat){ledge(p.T-a-3.2,300,1.9);ledge(p.T-a-1.85,450,3.3)}
 p.hints.sort((a,b)=>a[0]-b[0]);p.items.sort((x,y)=>x.u-y.u)
 return p
}
