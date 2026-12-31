// Timelines. Each phrase starts and ends on the road. Long spaces are breathing beats.
const routes=[
 '',
 'J R J J G R U J R G J U R J G U J R J U G J R',
 'G G J L G R G L L J G G R L G J L G G J L G J',
 'U S U R S J S U S G U U S R S U J S G S U',
 'R C J R U C C G R S C J C R C U G C S C',
 'W J W S F G W W U F W S W L F R F W G W W S F W F J U W S F W G',
 'B G B R L B W B S G B B F U L B G B C B F B W S B L B G B B U B',
 'M J G M S R M W L M M U G B M F J M L M S M B G M W M L G M M',
 'D U D S C D D W F D B D C S D U D D M W D S C D F D G D D S D',
 'A R G L M A B G W U R A C G M W A S B R G A D L B S L M A G B W D A R G C S A M',
 'T S T R F T W T L S T T M B T D S T A T C T T F W T D T G T M T B T S T',
 'P L P D C P W G P G P S P F P L G P D P B P C P A P W P G P L P F P D P A P P S P G',
 'L S D F B T G M A P C D T W B L F S D M P T A L B F C D W G P S T D B A F P L T M S',
 'R J G U R S L B M R J W D U S T R F B L A M P S C D T L G B F M A W P L S D T G C F W P B A T D L S M R B S U G R J R S R U R J R'
]
const features={
 B:['灯籠の橋','金の灯籠に触れると、点線の場所に橋が現れます。逃したら穴をジャンプで越えよう。'],
 M:['魂寄せ','青い渦を取ると、周囲の魂が約3秒間引き寄せられます。障害物には注意。'],
 D:['封印床','紫の印が入った床は、乗ってから降下すると割れます。棘の手前で下へ抜けよう。'],
 T:['空中の輪','緑の輪に触れると空中でもう一度跳べます。輪の先の魂を目印に。'],
 P:['守り火','白い盾を取ると、一度だけ棘か鉄菱を防ぎます。穴はジャンプで越えよう。']
}
function buildRoute(p){
 const lengths={J:1.55,G:1.65,R:2.35,U:2.65,S:3.4,L:2.22,C:3,W:2.6,F:3,B:3.6,M:4,D:3.1,A:5.1,T:3.35,P:3.4}
 const list=routes[p.id].split(' '),end=p.T-(p.cat?5.6:2.55)
 let a=2,n=0
 for(const code of list){if(a+lengths[code]>end)break;a+=lengths[code];n++}
 let room=end-a;a=2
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
 let code=list[i],len=lengths[code]+(i%3===1?2:1)*room/(n+Math.floor((n+1)/3)),rich=i%5===2?1000:500
 let tag=features[code]?code:code==='A'?'dash':'WF'.includes(code)?'weak':''
 if(tag&&!shown.has(tag)){shown.add(tag);p.hints.push([a-1.45,tag])}
 switch(code){
 case 'J':arc();spikes();row(1,len-.2);break
 case 'G':arc();pit();orb(1,0,500);row(1.25,len-.2);break
 case 'L':arc(0,0,.34);arc(.385,184,.81);pit(.25,.76);orb(.83,382,rich);row(1.52,len-.2);break
 case 'R':item('air',.33,127);item('air',1.26,131);row(0,len-.2);break
 case 'C':arc();spikes();item('air',1.26,124);row(1,1.38);arc(1.63);pit(1.84);row(2.67,len-.2);break
 case 'U':case 'D':case 'W':
 arc(0,0,.5);spikes()
 item(code==='W'?'weak':code==='D'?'seal':'deck',.34,150,code==='D'?2.1:1.48)
 row(.72,1.02,150);orb(1.17,150,500)
 if(code==='W'){orb(1.55,106);row(1.94,len-.2)}
 else{drop(1.35,150);orb(1.74,0,code==='D'?rich:100);if(code==='D')spikes(2.12,150);else item('air',2.06,136);row(2,len-.2)}
 break
 case 'S':case 'F':
 arc(0,0,.5);ledge(.3,150,1.02);spikes();orb(.76,150)
 arc(1,150,.5);item(code==='F'?'weak':'deck',1.4,300,1.18)
 orb(1.76,300,rich);orb(2,300)
 if(code==='S'){drop(2.17,300);orb(2.48,117);item('air',2.9,151);row(2.74,len-.2)}
 else {orb(2.64,236);orb(2.85,90)}
 break
 case 'B':arc(0,0,.51);item('B',.39,190);ledge(.35,150,.72)
 item('bridge',1.07,150,1.38).key=a+.39;pit(1.23,.65);row(.79,2.04,150);orb(2.23,150,rich);row(2.96,len-.2);break
 case 'M':arc();item('M',.4,190)
 for(let j=0;j<14;j++)orb(1+j*.172,150+145*Math.sin(j*1.23),j===9?rich:100)
 if(i%2){actAt(1.65);pit(1.88)}else item('air',1.95,146)
 row(3.54,len-.16);break
 case 'A':item('dash',.4,175,5.6);actAt();p.T+=2.85;len+=2.85
 for(let j=0;j<32;j++)orb(.58+j*.158,[0,150,300,150][j%4],j===22?rich:100)
 pit(1.35);item('air',2.45,146);spikes(3.5);pit(4.53);row(6.34,len-.23);break
 case 'T':arc(0,0,.31);arc(.32,176,.31);item('T',.62,340);arc(.735,330,.64);pit(.3,1.08)
 for(let o of p.items)if(o.u>=a+.73&&o.type==='soul')o.h=Math.min(427,o.h)
 orb(.96,450,500);ledge(.97,300,1.29);orb(1.62,300,rich);orb(1.86,300);drop(2.09,300);row(2.64,len-.2);break
 case 'P':arc();item('P',.42,190);spikes(1.46);row(1,1.97);arc(2.19);pit(2.4);orb(3.19,0,500);break
 }
 a+=len
 }
 ledge((p.cat?-5:-2.16)+p.T-a,150,p.cat?5.55:2.7)
 if(p.cat){ledge(p.T-a-3.2,300,1.9);ledge(p.T-a-1.85,450,3.3)}
 p.items.sort((x,y)=>x.u-y.u)
 return p
}
