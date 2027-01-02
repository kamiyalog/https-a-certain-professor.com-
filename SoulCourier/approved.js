const data=[["01", "小野寺 フミ", "女性", 78, "肺炎", "駅前で夫と食堂を営んだ。夫の死後も、店を畳むまでの十一年間、毎週水曜の夕方に子どもたちに夕食を出した。", "代金は、自分の皿を一枚洗うこと。背の低い子のために、流しの前には踏み台が二つ置いてあった。", "あら、お父さん。ちゃんとご飯、食べてた？", "……あの子ら、今夜はどこで食べるんだろうね。"], ["02", "矢吹 直哉", "男性", 34, "交通事故", "引っ越し会社の作業員。一人暮らしの高齢者を狙い、荷造りの際に現金や貴金属を盗んだ。窃盗で服役した。", "出所後、別の会社で同様の窃盗を繰り返した。最後に盗んだのは、内側に日付の刻まれた結婚指輪だった。", "ほらな。最後までバレなきゃいいんだよ。", "待てよ。あの指輪なら、まだ売ってねえって。"], ["03", "野々村 陽太", "男性", 19, "急性心不全", "自転車店で働きながら、休日は地元の小学校で自転車の点検を手伝った。卒業生から譲られた自転車を直し、希望する家庭に届けていた。", "最後に修理した一台には、依頼した子が描いた絵と同じ、空色のベルが付いている。", "うわ、すっげえ坂。自転車、持ってくりゃよかった。", "……俺、どっか直し忘れた？"], ["04", "丹羽 沙織", "女性", 41, "脳出血", "写真館の経営者。客の家族写真を無断で加工し、悪意のある説明を添えて匿名で投稿した。被写体の一人は転校を余儀なくされた。", "削除を求めに来た母親の泣き顔も、店内の防犯カメラの映像から切り出して投稿した。", "ここ、撮影してもいいですか？", "ちょっと、誰よ。こっちにカメラ向けてるの。"], ["05", "鳴海 征司", "男性", 52, "肝不全", "架空の投資話で三十七人から金をだまし取り、詐欺罪で服役した。得た金の大半を、自身が育った児童養護施設に匿名で寄付していた。", "寄付金で雨漏りの修繕と進学費用の援助が行われた。被害者への弁済は一割にも満たない。", "……あの屋根、もう雨は漏らんだろうな。", "子どもらには、誰が出した金か言わんでくれ。"], ["06", "久野 千景", "女性", 28, "くも膜下出血", "地方の映画館で映写を担当。耳の聞こえない常連客のために配給会社と交渉し、月に一度、日本語字幕付きの上映会を始めた。", "最初の上映会の客は一人。四年後の最終回には、補助席を十二脚出した。", "あ、そこ空いてます？　今日は客席で観たいんです。", "……暗いのは慣れてるけど、出口の灯りくらいは欲しいな。"], ["07", "磯部 奈津美", "女性", 46, "心筋梗塞", "訪問介護事業所の管理者。実際には行っていない訪問を職員に記録させ、三年間にわたり利用料を請求した。", "不正を訴えた利用者の家族には「最近、物忘れがひどくて」と説明した。同じ説明を受けた家族は八世帯に上る。", "やっぱり、記録はきちんと残すものね。", "……誰の話を聞いたの？　名前だけ教えて。"], ["08", "折原 澪", "女性", 26, "病死", "十七歳のとき、弟に暴力を振るっていた父親を刺殺した。父親からの暴力は、姉弟が幼い頃から続いていた。", "弟を隣家へ逃がした後、自宅に戻って父親を刺した。自ら通報し、救急車も呼んでいる。", "……ここなら、あの人は来ない？", "弟は？　あの子は、こっちに来ないよね？"], ["09", "佐伯 綾乃", "女性", 63, "大腸がん", "離島で民宿を経営。台風の夜、避難所へ向かう最後の送迎車を運転した。車は満員で、あと一人乗せてほしいという住民の頼みを断った。", "乗客は全員無事だった。残された住民は翌朝、遺体で発見された。乗客の一人が「私が降りる」と申し出たが、綾乃が引き止めた。", "……私の席、ひとつ空けておいてくれる？", "あの晩、私が降りて、誰かに運転を頼めばよかった。"], ["10", "日高 修平", "男性", 57, "胃がん", "災害で流された写真を洗浄し、持ち主に返す活動を続けた写真修復師。十年間で八千枚以上を家族のもとへ届けた。", "持ち主が見つからなかった最後の一枚は、食卓を囲む家族の写真。本人の遺品から、同じ食器を扱う店の一覧が見つかった。", "すみません。この写真の方、ご存じありませんか。", "……じゃあ、この一枚だけ、向こうへ届けてもらえませんか。"], ["11", "鷹野 圭吾", "男性", 61, "大動脈解離", "救急医として三十年以上勤務し、重傷を負った患者を数十人救った。家庭では妻と娘に日常的に暴力を振るっていた。", "娘が助けを求めて勤務先の救急外来を訪れた際、同僚に「私が診る」と告げて家に連れ帰った。妻と娘はその後、家を出た。", "家族もこちらに来たら、私に知らせてください。", "私が何人助けたか、そこに書いてあるでしょう。"], ["12", "戸部 正一", "男性", 86, "老衰", "工場で四十二年間、部品の検品を担当した。定年後は一人暮らし。近隣との争いや金銭の滞納はなく、亡くなったことに気づいた人はいなかった。", "死後二十一日目、部屋の明かりがついたままなのを見た管理人が発見した。遺品の引き取りを希望する者はいなかった。", "……私を、迎えに来てくれたんですか。", "……そうですか。ここまで、どうもありがとう。"], ["13", "■■■", "不明", 15, "老衰", "ある家庭で15年間暮らした。", "黒い兎のぬいぐるみを好んでいた。"]],
assets={"bgm": ["audio/bgm/BGM_01_MidnightDesk.mp3", "audio/bgm/BGM_02_FirstLight.mp3", "audio/bgm/BGM_03_NightRide_Loop.mp3", "audio/bgm/BGM_04_Afterburn.mp3", "audio/bgm/BGM_05_StayWithMe.mp3"], "se": ["audio/se/SE_01_Select.mp3", "audio/se/SE_02_Back.mp3", "audio/se/SE_03_Paper.mp3", "audio/se/SE_04_Stamp.mp3", "audio/se/SE_05_Ignition.mp3", "wav/SE_06_Engine.wav", "audio/se/SE_07_Jump.mp3", "audio/se/SE_08_Double.mp3", "audio/se/SE_09_Dive.mp3", "audio/se/SE_10_Land.mp3", "audio/se/SE_11_Blue.mp3", "audio/se/SE_12_Gold.mp3", "audio/se/SE_13_Rainbow.mp3", "audio/se/SE_14_Impact.mp3", "audio/se/SE_15_Fall.mp3", "audio/se/SE_16_Restart.mp3", "audio/se/SE_17_Break.mp3", "audio/se/SE_18_Dash.mp3", "audio/se/SE_19_Brake.mp3", "audio/se/SE_20_Heaven.mp3", "audio/se/SE_21_Hell.mp3", "audio/se/SE_22_Result.mp3", "audio/se/SE_23_Record.mp3", "audio/se/SE_24_Cat.mp3"]},
topHTML="<canvas width=\"1280\" height=\"720\" aria-label=\"走る配魂人\"></canvas><div class=\"shade\"></div><section><h1>配魂人</h1><small>HAIKONIN</small><nav></nav></section><output></output>",
boardHTML="<header><h1>通常配魂　<small>依頼掲示板</small></h1><span id=rank></span><strong id=pts></strong><button id=save>データ書き出し</button><button id=back>タイトルへ</button></header><div id=grid></div><footer><span id=hint></span></footer>",
topCSS="\n*{box-sizing:border-box}body{background:#030611;margin:0;height:100dvh;display:grid;place-items:center;color:#fff8ee;font-family:\"Yu Mincho\",\"Noto Serif CJK JP\",serif}main{position:relative;width:min(100vw,177.7778dvh);aspect-ratio:16/9;overflow:hidden;isolation:isolate}\ncanvas{position:absolute;inset:0;width:100%;height:100%}.shade{position:absolute;inset:0;background:linear-gradient(90deg,#030713ed,#050918ca 26%,transparent 58%),linear-gradient(0deg,#060912a0,transparent 21%)}\nsection{position:absolute;left:8%;top:11%;width:28%;text-align:center}h1{margin:0;font-size:min(7.6vw,13.5vh);letter-spacing:.12em;padding-left:.12em;line-height:1.25;text-shadow:0 0 .3em #9ab4d766;font-weight:600}small{display:flex;align-items:center;gap:1em;letter-spacing:.55em;color:#ddbc92;font:normal min(.95vw,1.69vh) Georgia;letter-spacing:.52em;justify-content:center;margin:2% 0 13%}small:before,small:after{content:\"\";height:1px;width:20%;background:#c49a6f88}\nbutton{cursor:pointer;display:block;width:100%;border:0;background:transparent;color:#d3d8e2;font:inherit;font-size:min(1.58vw,2.8vh);letter-spacing:.16em;height:min(4.75vw,8.44vh);position:relative}button.on{color:#ffecd1;background:linear-gradient(90deg,transparent,#ac603b50,transparent);text-shadow:0 0 .6em #ffb573}button.on:before{content:'◆';position:absolute;left:8%;color:#df8969;font-size:.66em;top:34%}button.on:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,transparent,#d19563,transparent) top/100% 1px no-repeat,linear-gradient(90deg,transparent,#d19563,transparent) bottom/100% 1px no-repeat}\noutput{position:absolute;bottom:3%;right:3%;font-size:min(1.2vw,2.1vh);background:#070918df;padding:.6em 1em}output:empty{display:none}\n@media(prefers-reduced-motion:reduce){*{animation:none!important}}\n",
boardCSS="\n*{box-sizing:border-box}body{margin:0;background:#070d19;color:#eee8dc;font-family:\"Yu Mincho\",\"Noto Serif CJK JP\",serif;min-height:100vh}body:before{content:\"\";position:fixed;inset:0;background:linear-gradient(#070c19b0,#090f1bcc),url(images/background/night.png) center/cover;z-index:-1}main{width:min(94%,1460px);margin:auto;padding:3vh 0}header,footer,.toolbar{display:flex;align-items:center;gap:1em;flex-wrap:wrap}header{border-bottom:1px solid #98836a;padding-bottom:1em;margin-bottom:2.6vh}h1{margin:0 auto 0 0;letter-spacing:.18em;font-size:clamp(24px,2.4vw,40px);font-weight:500}small{font:12px Georgia;letter-spacing:.22em;color:#cfab81}strong{font:26px Georgia;color:#f4c990}button,select{font:inherit;cursor:pointer;color:inherit;border:1px solid #8d8176;background:#0b1222;padding:.52em 1em}button:hover,button:focus-visible,select:focus{outline:2px solid #ffc97e;outline-offset:3px}\n#grid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.45vw,24px)}.ticket{width:100%;display:flex;align-items:stretch;text-align:left;position:relative;min-width:0;aspect-ratio:1.78;background:repeating-linear-gradient(8deg,#5c462406 0 1px,transparent 1px 4px),linear-gradient(110deg,#dfd4ba,#f2ecdf 52%,#d6c8b0);color:#211e1b;padding:5% 4%;border:0;box-shadow:0 5px 14px #0009,inset 0 0 0 4px #dfd2bb,inset 0 0 0 5px #93826980;transition:transform .2s;container-type:inline-size}.ticket:before{content:\"\";position:absolute;top:-3px;left:48%;height:11px;width:11px;border-radius:50%;background:radial-gradient(circle at 32% 21%,#ffd2ad,#8c281c 43%,#3b0c0a);box-shadow:1px 3px 3px #0006}.ticket:enabled:hover{transform:translateY(-3px)}.photo{width:37%;overflow:hidden;background:linear-gradient(135deg,#8f8b84,#c2bcad);border:2px solid #fff8;position:relative}.photo img{position:absolute;top:0;left:0;width:116%;margin-left:-8%;display:block}.info{width:63%;padding-left:6%;display:flex;flex-direction:column;justify-content:space-between;font-size:5cqw}.id{font:5cqw Georgia;letter-spacing:.13em;color:#745337;border-bottom:1px solid #6d553550;padding-bottom:2%}.name{font-size:7cqw;font-weight:bold;white-space:nowrap}.stats{display:flex;justify-content:space-between;align-items:center;font-size:4.9cqw;border-top:1px dotted #65594988;padding-top:5%}.stamp{border:1px solid;padding:.1em .3em;transform:rotate(-5deg);color:#69645d}.天国{color:#205e71}.地獄{color:#9c3026}.配魂中{color:#8a5e19}.ticket:disabled{cursor:default;background:#202836;color:#bec1c6;box-shadow:inset 0 0 0 4px #202836,inset 0 0 0 5px #454955}.ticket:disabled .photo{background:#384050;border-color:#4d5360}.ticket:disabled img{filter:brightness(0);opacity:.7}.ticket:disabled .id{color:#a9a299;border-color:#606373}.ticket:disabled:before{filter:grayscale(1)}.noise{width:100%;height:100%}footer{margin-top:2.5vh;justify-content:space-between;color:#c3c5cf;font-size:14px}dialog{background:#ede5d6;color:#241e19;width:min(800px,94vw);border:5px double #8f7a5f;padding:clamp(15px,3vw,36px);max-height:92dvh}dialog::backdrop{background:#050810d9}dialog button{color:#fff}dialog .photo{float:right;width:31%;margin-left:5%;aspect-ratio:1/1.62}dialog h2{font-size:1.8em;margin:.5em 0}dialog p{line-height:1.8}dialog h3{font-size:1em;border-bottom:1px solid #958270;color:#77432d;margin:1em 0 .3em}dialog .toolbar{clear:both;justify-content:space-between;padding-top:1em}dialog small{color:#773821}#note{background:#743529;color:white;padding:1em;position:fixed;bottom:3%;left:50%;transform:translateX(-50%);z-index:5}#note:empty{display:none}\n@media(max-width:1000px){#grid{grid-template-columns:repeat(3,1fr)}}@media(max-width:740px){#grid{grid-template-columns:repeat(2,1fr)}header,footer{font-size:13px}h1{width:100%}.ticket{aspect-ratio:1.45}.info{font-size:6cqw}.stats{font-size:5.5cqw}.photo img{width:140%;margin-left:-20%}}@media(max-width:440px){#grid{grid-template-columns:1fr 1fr;gap:9px}.ticket{aspect-ratio:1.19}.info{font-size:6.8cqw}.stats{flex-direction:column;align-items:flex-start;gap:4px;font-size:6.5cqw}.id{font-size:6cqw}}\n";
function ride(c,bg,bike,cat,t){
const {sin,cos,PI,exp}=Math, tau=2*PI;
const d=t*820+22*sin(t*1.7), x=582+8*sin(t*1.7)+2*sin(4*t), y=646, scale=.735;
function light(x,y,w,h,rgb,a){
 c.save();c.translate(x,y);c.scale(w,h);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function strip(s,h,Y,H,w,dist){
 let k=Math.floor(dist/w),offset=dist%w
 for(let X=-offset;X<1280;X+=w,k++){
 c.save();c.translate(X+(k%2?w:0),0);if(k%2)c.scale(-1,1);
 sprite(c,bg,0,s,1672,h,0,Y,w+.7,H,1672,941);c.restore()}
}
strip(0,658,0,504,1280,t*32);
strip(738,203,562,158,1420,d);
strip(656,84,422,143,2370,d*.78);
const warm='255,213,151',red='255,55,24';
for(let i=0;i<6;i++){
 let u=1480-(d*.78+340*i)%2040;
 light(u,435,22,8,warm,.35);c.fillStyle='#f8cd8b';c.fillRect(u-6,434,12,3)
}
let lamp=1600-(d*.62+520)%2140;
let g=c.createLinearGradient(lamp,0,lamp+11,0);g.addColorStop(0,'#121627');g.addColorStop(.8,'#2f3445');g.addColorStop(1,'#726052');c.fillStyle=g;c.fillRect(lamp,0,11,424);
light(lamp+20,5,270,650,warm,.18);light(lamp+20,613,183,36,warm,.26);
let rear=x+198*scale,front=x+585*scale;
const phase=(d+front)%1880;
function bump(z){return -4.4*exp(-(((z-58)/36)**2))+2.7*exp(-(((z-124)/48)**2))-.9*exp(-(((z-202)/65)**2))}
let f=bump(phase),r=bump(phase-(front-rear)),j=.62*sin(t*29)+.44*sin(t*44)+.72*sin(t*10);
let shift=(f+r)/2+j, tilt=(f-r)/(front-rear)+.0028*sin(7*t);
c.fillStyle='#080e1b99';c.beginPath();c.moveTo(front-phase+26,565);c.lineTo(front-phase-18,720);c.lineTo(front-phase-11,720);c.lineTo(front-phase+31,565);c.fill();
light(x+287,y-1,250,18,'0,0,0',.94);
for(const a of [rear,front])light(a,y,57,7,'0,0,0',1);
light(x+66,y+5,98,13,red,.32);light(x+605,640,192,18,warm,.22);
c.save();c.translate(x+286,y+shift);c.rotate(tilt);c.translate(-286,-512*scale);c.scale(scale,scale);
function part(l,u,w,h){sprite(c,bike,l*2,u*2,w*2,h*2,l,u,w,h)}
// Wind travels from the hood to the ends of the two fabric ears.
c.save();c.beginPath();c.moveTo(100,0);c.lineTo(360,0);c.lineTo(320,112);c.lineTo(308,149);c.lineTo(100,149);c.closePath();c.clip();
const stride=handheld?10:2;for(let i=145;i<360;i+=stride){
 const h=Math.max(0,(306-i)/180);
 c.save();c.translate(0,h*(7*sin(9*t+i*.036)+3*sin(15*t+i*.025)));part(i,0,stride+.05,150);c.restore()}
c.restore();
c.save();c.beginPath();c.moveTo(360,0);c.lineTo(768,0);c.lineTo(768,512);c.lineTo(0,512);c.lineTo(0,149);c.lineTo(308,149);c.lineTo(320,112);c.closePath();c.clip();part(0,0,768,512);c.restore();
function wheel(cx,cy,rad,back){
 c.save();c.beginPath();c.arc(cx,cy,rad,0,tau);c.clip();
 c.save();c.translate(cx,cy);c.rotate((d+x)/(scale*rad));c.translate(-cx,-cy);
 if(back){c.beginPath();c.arc(cx,cy,rad,0,tau);c.fillStyle='#211f23';c.fill();c.beginPath();c.arc(cx,cy,34,0,tau);c.strokeStyle='#afa197';c.lineWidth=5;c.stroke()}
 else part(cx-rad-1,cy-rad-1,rad*2+2,rad*2+2);
 for(let a=0;a<10;a++){c.beginPath();c.arc(cx,cy,rad-5,a*.628,a*.628+.32);c.strokeStyle='#85797445';c.lineWidth=2;c.stroke()}
 c.restore();c.restore()
}
// Rotate the visible rim beneath the fixed fork and rear exhaust.
c.save();c.beginPath();c.rect(130,474,139,42);c.clip();wheel(198,453,58,true);c.restore();
c.save();c.beginPath();c.arc(585,452,41,0,tau);c.clip();c.translate(585,452);c.rotate((d+x)/(scale*65));
for(let a=0;a<8;a++){c.rotate(PI/4);c.beginPath();c.arc(0,0,34,0,.58);c.lineWidth=10;c.strokeStyle='#28252b';c.stroke();c.fillStyle='#baab99';c.fillRect(28,-2,11,4)}
c.restore();c.save();c.beginPath();c.moveTo(556,404);c.lineTo(572,401);c.lineTo(598,455);c.lineTo(579,463);c.closePath();c.clip();part(545,393,62,78);c.restore();
c.save();c.translate(550,216);c.rotate(.125);let beam=c.createLinearGradient(0,0,355,0);beam.addColorStop(0,'#fff0c99a');beam.addColorStop(1,'#ffe5a900');c.fillStyle=beam;c.beginPath();c.moveTo(0,-16);c.lineTo(355,-56);c.lineTo(355,112);c.lineTo(0,16);c.fill();c.restore();
light(545,215,59,54,'255,230,178',.65);light(127,368,47,34,red,.65);light(93,370,83,5,red,.46);
c.restore();
for(let i=0;i<(handheld?14:43);i++){
 let a=(t*(2.6+i%4*.34)+i*.618)%1, u=(i%4?rear:front)-a*(57+i%8*12),v=y-(8+i%6*5)*4*a*(1-a);
 c.strokeStyle='rgba(179,213,245,'+(.5*(1-a))+')';c.lineWidth=1+i%2*.4;c.beginPath();c.moveTo(u,v);c.lineTo(u-4-a*6,v+a*2);c.stroke()
}
light(lamp,180,210,380,warm,.13);
}

function sky(c,[night,dawn,bike],sec,t){
function fade(a,b){let f=Math.max(0,Math.min(1,(sec-a)/(b-a)));return f*f*(3-2*f)}
function layer(src,h,y,H,w,dist,alpha){
 let k=Math.floor(dist/w);
 for(let x=-(dist%w);x<1280;x+=w,k++){
 c.save();c.translate(x+(k%2?w:0),0);if(k%2)c.scale(-1,1);
 const paint=im=>sprite(c,im,0,src,1672,h,0,y,w+.55,H,1672,941);
 paint(night);c.globalAlpha=alpha;if(alpha)paint(dawn);c.restore()}
}
layer(0,658,0,522,1280,t*32,fade(15,178));
layer(657,82,516,74,1350,t*225,fade(48,180));
layer(738,203,589,131,1280,t*400,fade(62,180));
c.fillStyle='rgba(5,11,32,'+(.23-.16*fade(20,180))+')';c.fillRect(0,0,1280,720);
}
function gates(c,beam,gate,x,cat){if(!cat){c.save();c.translate(x-640,22);c.rotate(Math.atan(.75));sprite(c,beam,52,592,1432,118,0,-20,505,22);c.restore();
sprite(c,beam,52,592,1432,118,x-242,300,440,23);}
for(let k=0;k<2;k++){
 let y=610-k*150;
 let glow=c.createRadialGradient(x,y-70,3,x,y-70,129);glow.addColorStop(0,k?'#ffec9cb0':'#ff321397');glow.addColorStop(1,'transparent');c.fillStyle=glow;c.fillRect(x-130,y-210,260,260);
 c.save();c.translate(x,y-72);c.transform(1,.09,0,1,0,0);sprite(c,gate,k?0:887,0,887,887,k?-85:-74,-68,168,136,1774,887);c.restore();
 c.save();c.textAlign='center';c.font='bold 24px "Noto Serif CJK JP",serif';c.fillStyle=k?'#4a2d10':'#fff9d8';c.shadowColor=k?'#fff':'#000';c.shadowBlur=5;c.fillText(k?'天国':'地獄',x,y-48);c.restore()
}
}
function portrait(i){return '<div class="photo">'+(i===12?'<canvas class="noise"></canvas>':'<img alt="" src="'+imgs[i]+'">')+'</div>'}
function noise(){document.querySelectorAll('.noise').forEach(c=>{c.width=105;c.height=150;let a=c.getContext('2d');for(let y=0;y<150;y++)for(let x=0;x<105;x++){let v=Math.random()*180|0;a.fillStyle='rgb('+v+','+v+','+(v+12)+')';a.fillRect(x,y,1,1)}})}
function draw(){let {points,p,extra,rank,routes}=progress();$('rank').textContent=rank;$('pts').textContent='信用度　'+p;$('grid').replaceChildren();
$('hint').textContent=p<30?'次の依頼受注まで　信用度 あと '+((p<12?12:30)-p):'配魂完了　'+points.slice(0,12).filter(Boolean).length+' / 12'+(extra?'':'　｜　'+(p<48?'信用度48まであと '+(48-p):'全員の配魂を終えると最後の依頼が届きます'));
data.slice(0,extra?13:12).forEach(([no,name,sex,age],i)=>{let req=i<4?0:i<8?12:30,locked=p<req,b=document.createElement('button');b.className='ticket';b.disabled=locked;b.innerHTML=portrait(i)+'<div class="info"><div class="id">No. '+no+'</div>'+(locked?'<b class="name">受注不可</b><span>必要信用度 '+req+'</span><span>あと '+(req-p)+'</span>':'<span class="name">'+name+'</span><span>享年 '+age+'歳</span><div class="stats">最高評価 '+(grades[points[i]]||'—')+'<span class="stamp '+routes[i]+'">'+routes[i]+'</span></div>')+'</div>';b.onclick=()=>openCard(i);$('grid').append(b)});noise()}
function openCard(i){sfx(3);let [no,name,sex,age,cause,bio,memo]=data[i],d=$('detail');d.innerHTML=portrait(i)+'<div class=paperHead><small>配魂依頼票　No. '+no+'</small><h2>'+name+'</h2><span>'+sex+'　享年 '+age+'歳　／　死因　'+cause+'</span></div><div class=paperBody><h3>経歴</h3><p>'+bio+'</p><h3>特記事項</h3><p>'+memo+'</p></div>' +(i===12?'': '<p class=destination style="clear:both;border-top:1px solid #958270;padding-top:.6em;margin:.6em 0 0;font-size:.9em">この人をどちらの門へ送るかは、あなたが決めてください。</p>')+'<div class="toolbar"><button id=start>配魂開始</button><button onclick="this.closest(\'dialog\').close()">一覧へ戻る</button></div><p id=status></p>';let rec=db.records[i];if(rec){let status=$('status');status.textContent='最高評価　'+grades[rec.pt]+(rec.course===5?'　／　最高評価点　'+fmt(rec.score):'')+'　／　前回　'+rec.route;d.querySelector('.toolbar').before(status)}$("start").onclick=()=>begin(i+1);d.showModal();d.scrollTop=0;noise()}