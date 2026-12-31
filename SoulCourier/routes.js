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
 let shown=new Set
 for(let i=0;i<n;i++){
 let code=list[i],len=lengths[code]+room*weights[i]/sum,rich=i%5===2?1000:500
 let count=seen[code]||0;seen[code]=count+1
 let v=((count*3+p.id+code.charCodeAt(0))%7)/6
 let tag=code==='K'?'B':code==='V'?'D':code==='N'?'weak':features[code]?code:code==='A'?'dash':'WF'.includes(code)?'weak':''
 if(tag&&!shown.has(tag)){shown.add(tag);p.hints.push([a-1.45,tag])}
 switch(code){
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
 arc(q,0,.5);pit(q+.24,.62);ledge(q+.32,150,1.06)
 orb(q+.75,150,500);orb(q+1.08,150);row(q+1.89,len-.17);break}
 // Two-stage descent from a sealed upper floor.
 case 'V':{
 arc(0,0,.52);spikes();ledge(.3,150,1.08);orb(.77,150)
 let q=.98+.19*v
 arc(q,150,.5);item('seal',q+.36,300,1.93);orb(q+.76,300,rich);orb(q+1,300)
 drop(q+1.16,300);spikes(q+1.83,300)
 ledge(q+1.31,150,1.24);orb(q+1.62,150);orb(q+1.88,150)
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
 else{drop(1.24+.24*v,150);orb(1.77,0,code==='D'?rich:100);if(code==='D')spikes(2.12,150);else item('air',2.06,136);row(2,len-.2)}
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
 if(count%2===1){item('chains',1.92,130,.85);row(1.76,3.25)}
 else {arc(1.84);pit(2.07);row(2.93,len-.2)}
 break}
 case 'M':arc();item('M',.4,190)
 for(let j=0;j<14;j++)orb(1+j*.172,150+145*Math.sin(j*1.23),j===9?rich:100)
 if(count%2){actAt(1.65);pit(1.88)}else item('air',1.95,146)
 row(3.54,len-.16);break
 case 'A':item('dash',.4,175,5.6);actAt();p.T+=2.85;len+=2.85
 for(let j=0;j<32;j++)orb(.58+j*.158,[0,150,300,150][j%4],j===22?rich:100)
 pit(1.35);item('air',2.45,146);spikes(3.5);pit(4.53);row(6.34,len-.23);break
 case 'T':{
 let second=.34+.1*v
 arc(0,0,.33);arc(second,185,.79)
 item('fire',.63+v*.035,248,.24+.09*v);orb(.88,382,rich)
 if(count%2===1){ledge(1.03,150,1.07);orb(1.41,150);orb(1.73,150);drop(1.88,150);row(2.32,len-.2)}
 else {row(1.5,1.78);arc(1.99);spikes(2.41);row(3,len-.17)}
 break}
 case 'P':{
 arc(0,0,.5);ledge(.35,150,1.95)
 item('slit',.83+v*.1,150,.64+.33*v);row(.78,1.78,150);orb(1.98,150,rich)
 if(count%2){drop(2.16,150);item('air',2.72,132);row(2.57,len-.18)}
 else{arc(2.12,150,.8);spikes(2.61);orb(3.12,0)}
 break}
 }
 if(len-lengths[code]>.55){let last=Math.max(...p.items.filter(o=>o.value).map(o=>o.u))-a;row(last+.255,len-.23)}
 a+=len
 }
 ledge((p.cat?-5:-2.16)+p.T-a,150,p.cat?5.55:2.7)
 if(p.cat){ledge(p.T-a-3.2,300,1.9);ledge(p.T-a-1.85,450,3.3)}
 p.items.sort((x,y)=>x.u-y.u)
 return p
}
