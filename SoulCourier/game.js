'use strict'
const $=id=>document.getElementById(id),main=document.querySelector('main'),dlg=$('detail'),grades=['—','D','C','B','A','S','SS'],key='Haikonin.v1'
const imgs=data.map(r=>'images/characters/'+r[0]+'/normal.png')
const images=['background/night','background/dawn','player/scooter','player/scooter_cat','stage/obstacles','stage/gates','stage/souls','stage/dash'].map(path=>{let i=new Image;i.src='images/'+path+'.png';return i})
let db,mode,p,ctx,last=0,acc=0,selection=0,locked=false,required='',cancelAction,stamp=0
function blank(){return {game:key,records:Array(13).fill(null),best:0,strictBest:0,vol:[.3,.3,1],seen:[],intro:false}}
function validate(d){
 let int=x=>Number.isSafeInteger(x)&&x>=0
 if(d.game!==key||!Array.isArray(d.records)||d.records.length!==13||!d.records.every((r,i)=>r===null||int(r.score)&&int(r.pt)&&r.pt>=1&&r.pt<=6&&['天国','地獄',i===12?'配魂中':'天国'].includes(r.route))||!int(d.best)||(d.strictBest!==undefined&&!int(d.strictBest))||!Array.isArray(d.vol)||d.vol.length!==3||!d.vol.every(x=>Number.isFinite(x)&&x>=0&&x<=1)||!Array.isArray(d.seen)||typeof d.intro!=='boolean')throw Error()
 return d
}
function notice(s){$('msg').textContent=s;clearTimeout(stamp);stamp=setTimeout(()=>$('msg').textContent='',3500)}
try{db=validate(JSON.parse(localStorage.getItem(key)))}catch{db=blank()}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{notice('自動保存できません。データを書き出してください。')}}
function progress(){
 let points=db.records.map(r=>r?.pt||0),p=points.slice(0,12).reduce((a,b)=>a+b),extra=p>=48&&points.slice(0,12).every(Boolean)
 return {p,points,extra,rank:(p>=48?'至高の':p>=30?'凄腕の':p>=12?'一般':'見習い')+'配魂人',routes:db.records.map(r=>r?.route||'未配魂')}
}
function dump(){let a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(db));a.download='配魂人_save.json';a.click()}
$('load').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value=''
 try{let d=validate(JSON.parse(await f.text()));ask('現在の記録を読み込んだデータで上書きしますか？',()=>{db=d;save();home()},closePanel)}catch{notice('このファイルを読み込めませんでした。')}
}
const music=new Audio,engine=new Audio(assets.se[5]),sounds=assets.se.map(s=>new Audio(s))
music.loop=engine.loop=true
let track=0,enabled=false
function play(a){a.play().catch(()=>{})}
function volumes(){music.volume=db.vol[0]*.55;engine.volume=db.vol[1]*.16}
function bgm(i){if(track!==i){track=i;music.src=assets.bgm[i-1]}volumes();if(enabled)play(music)}
function enable(){initFx();if(!enabled){enabled=true;play(music)}}
addEventListener('pointerdown',enable);addEventListener('keydown',enable)
function sfx(i){if(!db.vol[1]||bufferedSound(i,db.vol[1]*(i===10?.55:1)))return;let a=sounds[i-1];a.volume=db.vol[1]*(i===10?.55:1);a.currentTime=0;play(a)}
const voiceFiles=[] // 01–03 jump, 04 hit, 05 fall, 06 restart, 07 finish
let line
function voice(i){if(!voiceFiles[i-1])return;line?.pause();line=new Audio(voiceFiles[i-1]);line.volume=db.vol[2];play(line)}
// One reusable player so later practice prompts can use the same audio element on mobile.
const reaperAudio=new Audio()
let reaperGain=null,reaperId='',resumeReaper=false
function stopReaper(){
 if(reaperId)reaperAudio.pause()
 reaperId='';resumeReaper=false
}
function speakReaper(id){
 if(!db.vol[2])return
 reaperId=id
 // On iOS the element volume may be read-only. Use the existing mobile audio context.
 if(!reaperGain&&fxContext?.state==='running'&&fxContext.createMediaElementSource){
  try{
   const gain=fxContext.createGain()
   gain.connect(fxContext.destination)
   fxContext.createMediaElementSource(reaperAudio).connect(gain)
   reaperGain=gain
  }catch{}
 }
 if(reaperGain)reaperGain.gain.value=db.vol[2]
 else reaperAudio.volume=db.vol[2]
 reaperAudio.src='audio/voice/reaper/'+id.replace('SHI_','SHI1_')+'.mp3'
 if(document.hidden)resumeReaper=true
 else play(reaperAudio)
}
function closePanel(){stopReaper();dlg.close();dlg.className='';dlg.innerHTML='';cancelAction=null;last=0}
function panel(title,body,actions,back,cls=''){
 closePanel();dlg.className='panel '+cls;dlg.innerHTML=(title?'<h2>'+title+'</h2>':'')+body
 let box=dlg.querySelector('article')||dlg,bar=document.createElement('div');box.append(bar)
 for(let [name,fn] of actions){let b=document.createElement('button');b.textContent=name;b.onclick=()=>{sfx(name.includes('戻')?2:1);fn()};bar.append(b)}
 cancelAction=back;dlg.showModal();dlg.scrollTop=0
 const cue=body.match(/<p data-reaper="(SHI_00[1-8])">/)
 if(cue)speakReaper(cue[1])
}
dlg.oncancel=e=>{e.preventDefault();if(dlg.className==='')closePanel();else cancelAction?.()}
function ask(q,yes,no){panel('確認','<p>'+q+'</p>',[['はい',yes],['いいえ',no]],no)}
function settings(){
 let back=mode==='run'?pause:closePanel
 let controls=['BGM','SE','ボイス'].map((n,i)=>'<label>'+n+'<input type=range min=0 max=100 value="'+Math.round(db.vol[i]*100)+'"><span>'+Math.round(db.vol[i]*100)+'%</span></label>').join('')
 panel('オプション',controls,[['戻る',back],...mode==='run'?[]:[['練習依頼',practice],['データ初期化',()=>ask('すべての記録と設定を消去しますか？',()=>{db=blank();save();home()},settings)]]],back)
 dlg.querySelectorAll('input').forEach((a,i)=>a.oninput=()=>{a.nextElementSibling.textContent=a.value+'%';db.vol[i]=a.value/100;volumes();save()})
}
function showScene(m,html,css=''){
 closePanel();engine.pause();main.style.background='';mode=m;document.body.className=m;$('theme').textContent=css;main.innerHTML=html;window.scrollTo(0,0);last=acc=0
 if(m!=='run')bgm(1)
}
function select(i){selection=(i+6)%6;document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',selection===j))}
function endlessMenu(){
 if(!db.records[12]){
  panel('エンドレス配魂','<p>最後の依頼（No.13）を完了すると、<br>「通常」と「一魂入魂」を受けられます。</p>',[['戻る',closePanel]],closePanel)
  return
 }
 panel('エンドレス配魂','<div class="modes"><b>通常　／　最高評価点 '+fmt(db.best)+'</b><p>命の灯は3つ。残滓を逃しても続行できます。</p><b>一魂入魂　／　最高評価点 '+fmt(db.strictBest||0)+'</b><p>命の灯は3つ。残滓を1つでも逃すと、その場で終了。<br>そこまでの配魂評価点を競います。</p></div>',[['通常',()=>begin(0)],['一魂入魂',()=>begin(0,true)],['戻る',closePanel]],closePanel)
}
function home(){
 showScene('home',topHTML,topCSS);ctx=surface(main.querySelector('canvas'))
 let actions=[()=>db.intro?board():intro(),endlessMenu,settings,dump,()=>$('load').click(),()=>panel('配魂人','<p>配送する。ただそれだけ。</p><div class="credits"><div>CV</div><dl><dt>配魂人</dt><dd>氷上 あゆむ</dd><dt>死神くん</dt><dd>佐倉亮</dd></dl><div>制作</div>高無メイ</div><p class=caption>本作はフィクションです。<br>v0.6.26</p>',[['戻る',closePanel]],closePanel)]
 '通常配魂 エンドレス配魂 オプション データ書き出し データ読み込み クレジット'.split(' ').forEach((n,i)=>{let b=document.createElement('button');b.textContent=i===1&&!db.records[12]?n+'　🔒':n;b.onpointerenter=b.onfocus=()=>select(i);b.onclick=()=>{sfx(1);actions[i]()};main.querySelector('nav').append(b)});select(0)
}
function ssStatus(){
 const n=db.records.filter(r=>r?.pt===6).length
 return (n===13?'全依頼 最高評価達成':'SS')+'　'+n+' / 13'
}
function totalScore(){return db.records.reduce((sum,r)=>sum+(r?.score||0),0)}
function board(){
 showScene('board',boardHTML,boardCSS)
 let button=document.createElement('button');button.id='guideBtn'
 button.innerHTML='<img src="images/guide/reaper.png" alt=""><span><small>死神くん</small>練習依頼</span>'
 button.title='練習依頼をもう一度受ける';button.onclick=()=>{sfx(1);intro()}
 main.querySelector('h1').after(button)
 $('back').onclick=home;$('save').onclick=dump;draw()
 const report=document.createElement('button')
 report.className='ledger'
 report.textContent=ssStatus()+'　｜　配魂業務の手引き'
 report.onclick=()=>panel('配魂業務の手引き','<div class="modes"><b>'+ssStatus()+'　／　最高評価点の合計 '+fmt(totalScore())+'</b><p>道に浮かぶ光は、行き場を失った魂の残滓です。<br>残滓を拾い集め、依頼人と一緒に門まで運ぶことで、配魂人としての評価が上がります。</p><p><b>配魂評価点</b><br>残滓ごとに回収点が異なります。障害物に触れたり道から落ちたりすると事故となり、配魂評価点が下がります。</p><p><b>業務評価</b>　満点に対する配魂評価点の割合が評価達成率です。<br><b>SS</b>　評価達成率97％以上・無事故<br><b>S</b>　評価達成率90％以上・事故2回以内<br>無事故で満点を収めると、SS に「✦ 完全配魂」が付きます。</p><p><b>配魂先</b>　配魂先によって、依頼人が迎える結末は異なります。No.01〜12では、どちらの門を選んでも評価は変わりません。依頼票には直近の配魂先と、これまでの最高評価・最高評価点が残ります。</p><p><b>信用度</b>　最初の12件の最高評価を、DからSSまで順に1〜6として合計します。信用度が12、30に達するたびに新たな依頼が4件届きます。12件すべての配魂を終え、信用度が48以上になると、最後の依頼が届きます。</p><p>すべての依頼で最高評価を得た配魂人の実績が記録されます。</p></div>',[['戻る',closePanel]],closePanel)
 $('hint').after(report)
}
// Locked to 配魂人_死神くん収録台本.xlsx. Keep interface guidance separate.
const reaperScript=Object.freeze({
 "SHI_001": "……あー、新人さんか。説明、いる？",
 "SHI_002": "……口で言うても、よう分からんやろ。ほな、俺、運んで。",
 "SHI_003": "そこらへんに浮いとる魂、拾っとき。評価、上がるで。",
 "SHI_004": "上が天国、下が地獄。どっちに送るかは、お前が決めたらええ。",
 "SHI_005": "ああ、せや。どっちかの門は、ちゃんと通ってや。……後始末、俺やねん。",
 "SHI_006": "……まぶしっ。やっぱ、ここ苦手やわ。",
 "SHI_007": "……お前、よう初対面のやつ、地獄に送れるなあ。",
 "SHI_008": "ま、こんなもんや。あとは勝手にやっといて。"
})
function reaperLine(id){return '<p data-reaper="'+id+'">「'+reaperScript[id]+'」</p>'}
function guideNote(text){return '<div class="caption">配魂の手引き</div><p>'+text+'</p>'}
const ghost='<img class=ghost src="images/guide/reaper.png">'
function intro(){board();panel('死神くん',ghost+reaperLine('SHI_001'),[['説明を聞く',practice],['スキップ',()=>{db.intro=true;save();closePanel()}]])}
function practice(){
 board();panel('練習依頼',ghost+reaperLine('SHI_002'),[['依頼票を開く',()=>{
 panel('練習依頼票　死神くん','<p>享年　不明　／　死因　不明</p><p>経歴　配魂の案内役<br>特記事項　今回の練習相手</p><p>依頼票の経歴や特記事項を読んで、<br>どちらに送るか考えよう。</p>',[['基本操作を見る',controlsGuide],['一覧へ戻る',board]],board,'practiceCard')
 }]],board)
}
function controlsGuide(){
 const icon=body=>'<svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+body+'</svg>'
 const finger='<path d="M14 32 6 21Q6 17 10 19L14 23V10a2.5 2.5 0 0 1 5 0v8l8 2q3 1 2 6l-2 6Z" fill="#233c51"/>'
 const touch=down=>icon((down?'<path d="M29 3v13m-5-5 5 5 5-5"/>':'<circle cx="16.5" cy="10" r="8"/>')+finger)
 const mouse=right=>icon('<rect x="7" y="2" width="22" height="32" rx="11"/><path d="M7 15h22M18 2v13"/><path fill="currentColor" d="'+(right?'M20 5q7 1 7 8h-7Z':'M16 5q-7 1-7 8h7Z')+'"/>')
 const action=down=>'<figure><img width="920" height="384" src="images/guide/'+(down?'drop':'jump')+'.webp" alt="'+(down?'降下。足場から下の道へ。空中では急降下。':'ジャンプ。空中でもう一度押すと２段ジャンプ。')+'"><figcaption><span>'+touch(down)+(down?'下フリック':'タップ')+'</span><span>'+mouse(down)+(down?'右クリック':'左クリック')+'</span><span>'+(down?'<kbd>↓</kbd>':'<kbd>Space</kbd> <kbd>↑</kbd>')+'</span></figcaption></figure>'
 const pauseHint='<div class="pauseHint">一時停止　右上の <kbd>Ⅱ</kbd> / <kbd>Esc</kbd></div>'
 const hints='<div class="guideHints"><i aria-hidden="true"></i>残滓は踏み切りと着地の目印<span>最初の4課題は<b>「今！」</b>の合図で操作</span></div>'
 panel('基本操作',pauseHint+'<div class="motions">'+action(false)+action(true)+'</div>'+hints,[['練習開始',()=>{db.intro=true;save();begin(-1)}],['一覧へ戻る',board]],board,'controls')
}
function begin(id,strict=false){
 if(id===0&&!db.records[12]){endlessMenu();return}
 showScene('run','<canvas id=road width=1280 height=720></canvas><button id=pause aria-label="一時停止">Ⅱ</button>')
 p=course(id);p.available=p.endless?0:p.items.filter(o=>o.type==='soul').length;p.strict=id===0&&strict;ctx=surface($('road'));frameCount=slowFrames=sampleTime=0;required='';locked=false
 bgm(id===0?4:id===13?5:id<=4?2:id<=8?3:4);sfx(4);engine.currentTime=0;play(engine);sfx(5)
 $('pause').onclick=pause;let finger=null,c=$('road')
 c.oncontextmenu=e=>e.preventDefault()
 c.onpointerdown=e=>{if(e.pointerType==='mouse')input(e.button===2?-1:1);else{finger={y:e.clientY,id:e.pointerId};c.setPointerCapture(e.pointerId)}}
 c.onpointermove=e=>{
  if(finger&&e.pointerId===finger.id&&e.clientY-finger.y>=14){finger=null;input(-1)}
 }
 c.onpointerup=e=>{
  if(finger&&e.pointerId===finger.id){input(e.clientY-finger.y>=14?-1:1);finger=null}
 }
 c.onpointercancel=()=>finger=null
 if(p.practice)p.hints.push([14,'soul'],[24,'loss'],[55,'gate'],[56,'both'])
}
function pause(){
 if(mode!=='run'||p.route)return
 engine.pause();line?.pause()
 let resume=()=>{closePanel();if(!required)play(engine)}
 panel('一時停止','<p>タップ・Space・↑　ジャンプ（空中でもう一度）<br>下フリック・右クリック・↓　降下</p>',[['再開',resume],['最初からやり直す',()=>begin(p.id,p.strict)],['オプション',settings],['配魂を中断する',()=>ask('今回の走行を中断しますか？',p.endless?home:board,pause)]],resume)
}
const tips={jump:'ジャンプ　／　タップ・左クリック・Space・↑',double:'もう一度ジャンプ　／　タップ・Space・↑',down:'下段へ降下　／　下フリック・右クリック・↓',dive:'空中から急降下　／　下フリック・右クリック・↓',soul:'道に浮かぶ光は、行き場を失った魂の残滓です。\n残滓を拾い集め、依頼人と一緒に門まで運ぶことで、配魂人としての評価が上がります。',loss:'障害物に触れたり道から落ちたりすると、連続回収が途切れ、配魂評価点が下がります。\n再出発後は、しばらく加護に守られます。\n薄く光る残滓は回収済みです。',gate:'上の門は天国、下の門は地獄。\n配魂先によって、依頼人が迎える結末は異なります。\nどちらを選んでも配魂評価点と業務評価は同じです。',weak:'赤くひび割れた足場は、乗ってしばらくすると崩れます。',dash:'最初の棘は1回だけジャンプ。降り際に青い矢印を取ると、鬼火の壁から先を一気に突破できます。自力で壁を越えるなら、早めに2段ジャンプ。'}
function hintKey(k){if(k==='M'||k==='dash')return 'v613_'+k;return ['B','T','P'].includes(k)?'hazard3_'+k:k}
function lesson(k){return ['jump','double','down','dive'].includes(k)}
function guide(){
 if(p.hit)return
 let h=p.hints[0];if(!h||p.u<h[0]-1e-6)return
 let [,k]=p.hints.shift()
 if(lesson(k)){required=k;engine.pause()}
 else if(p.practice||!db.seen.includes(hintKey(k))){
 if(!p.practice){db.seen.push(hintKey(k));save()}
 const id=p.practice&&({soul:'SHI_003',gate:'SHI_004',both:'SHI_005'})[k]
 const note=features[k]?.[1]||tips[k]
 const title=id?'死神くん':p.practice?'配魂の手引き':features[k]?.[0]||(k==='dash'?'空中疾走':'崩れる足場')
 const body=id?reaperLine(id)+(note?guideNote(note):''):'<p>'+note+'</p>'
 engine.pause();panel(title,body,[['続ける',()=>{closePanel();play(engine)}]])
 }
}
function input(d){if(mode!=='run'||dlg.open||p.route)return
 if(p.practice&&!required&&p.hints.length&&lesson(p.hints[0][1]))return
 if(required){if((d>0)!==['jump','double'].includes(required))return;required='';last=0;play(engine)}
 act(p,d)
}
onkeydown=e=>{
 if(dlg.open||e.repeat)return
 if(mode==='home'&&['ArrowUp','ArrowDown','Enter'].includes(e.code)){e.preventDefault();if(e.code==='Enter')main.querySelector('button.on').click();else select(selection+(e.code==='ArrowUp'?-1:1))}
 if(mode==='run'){if(e.code==='Escape'){e.preventDefault();pause()};if(['Space','ArrowDown','ArrowUp'].includes(e.code)){e.preventDefault();input(e.code==='ArrowDown'?-1:1)}}
}
document.onvisibilitychange=()=>{
 if(document.hidden){
  music.pause();if(mode==='run'&&!dlg.open)pause();engine.pause()
  if(reaperId&&!reaperAudio.ended){reaperAudio.pause();resumeReaper=true}
 }else{
  if(enabled)play(music)
  if(resumeReaper&&dlg.open&&reaperId){resumeReaper=false;play(reaperAudio)}
 }
}
const endings=['安らかに眠ってね…','絶対許さない。','ずっと、一緒だよ。']
const fmt=x=>x.toLocaleString('en-US'),clock=t=>Math.floor(t/60)+'分'+String(Math.floor(t%60)).padStart(2,'0')+'秒'
function post(s){window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(s+'\n#配魂人　#WEBブラウザゲーム\nhttps://note.com/mei_takanashi/n/n2be9d79c3a0b'),'_blank','noopener')}
// Compare exact points. Only truncate percentages for display.
function gradeRun(run){
 const {score,total,misses}=run
 if(misses===0&&score*100>=total*97)return 6
 if(misses<=2&&score*100>=total*90)return 5
 return clamp(Math.floor(6*score/total),1,4)
}
// Finalize from the actual pickups, including runs from older course scripts
// that do not maintain the live picked/earned counters.
function tallyPickups(run){
 let picked=0,earned=0,available=0
 for(const o of run.items){
  if(o.type!=='soul')continue
  available++
  if(!o.got)continue
  picked++
  earned+=o.value+(o.bonus||0)
 }
 run.picked=picked;run.available=available;run.earned=earned
}
function runStats(run){
 const rate=Math.floor(run.score*1000/run.total)/10
 const balance=run.earned===run.score?'残滓回収点　'+fmt(run.earned):'残滓回収点 '+fmt(run.earned)+'　事故減点 −'+fmt(run.earned-run.score)
 return '<div class="history"><span>残滓　'+run.picked+' / '+run.available+'</span><span>'+balance+'</span></div>'+
 '<div class="history"><span>評価達成率　'+rate.toFixed(1)+'%</span><span>事故　'+run.misses+'回</span></div>'
}
function result(){
 locked=true;engine.pause();$('pause').hidden=true
 let i=p.id-1,dest=p.route,j=dest==='天国'?0:dest==='地獄'?1:2
 if(p.endless){
 const field=p.strict?'strictBest':'best',previous=db[field]||0
 let fresh=p.score>previous;db[field]=Math.max(p.score,previous);save();sfx(fresh?23:22)
 panel(p.strict?'一魂入魂':'エンドレス配魂',(p.missed?'<p>残滓を取り逃しました</p>':'')+'<div class=score>'+(fresh?'自己記録更新<br>':'')+'配魂評価点　'+fmt(p.score)+'</div><p>最高評価点　'+fmt(db[field])+'<br>最多連続回収　'+p.max+'<br>走行時間　'+clock(p.time)+'</p>',[['X ポスト',()=>post((p.strict?'一魂入魂　':'')+'配魂評価点：'+p.score+'達成！')],['再挑戦',()=>begin(0,p.strict)],['タイトルへ',home]],home);return
 }
 tallyPickups(p)
 const perfect=p.score===p.total&&p.misses===0
 let pt=gradeRun(p),old=db.records[i],prior=old?.course===5?old.score:0,fresh=!old||p.score>prior,best=Math.max(old?.pt||0,pt)
 let score='<div class=score>配魂評価点　'+fmt(p.score)+'　'+grades[pt]+'</div>'+runStats(p)+(perfect?'<div class=verdict>✦ 完全配魂</div>':'')
 if(p.practice){
 panel('練習配魂　'+dest,ghost+reaperLine(j?'SHI_007':'SHI_006')+score,[['次へ',()=>panel('練習完了',reaperLine('SHI_008')+guideNote('今回の評価は '+grades[pt]+'（信用度 '+pt+' 相当）。通常配魂では、依頼ごとの最高評価に応じて信用度が上がり、新しい依頼が届きます。練習の評価は記録に含みません。'),[['掲示板へ',board]],board)]])
 return
 }
 const before=progress()
 db.records[i]={score:Math.max(p.score,prior),pt:best,route:dest,course:5,previousScore:old?.course===5?old.previousScore:old?.score};save()
 const after=progress(),gain=after.p-before.p
 const unlocked=p.cat&&!old?'エンドレス配魂の「通常」と「一魂入魂」を受けられるようになりました':after.extra&&!before.extra?'最後の依頼が届きました':(before.p<30&&after.p>=30)||(before.p<12&&after.p>=12)?'新たな依頼が届きました':''
 const record=!old?'初回配魂':old.course!==5?'配魂完了':fresh?'自己記録更新':pt>old.pt?'最高評価更新':'配魂完了'
 score=`<div class="receipt">
 <div class="verdict ${record==='自己記録更新'?'updated':''}">${record}${perfect?'　✦ 完全配魂':''}</div>
 <div class="tally"><span>配魂評価点</span><strong>${fmt(p.score)}</strong><b>${grades[pt]}</b></div>
 ${runStats(p)}
 <div class="history"><span>最高評価点　${fmt(db.records[i].score)}</span><span>最高評価　${grades[best]}</span></div>
 ${p.cat?'<div class="history"><span>全13件の最高評価点の合計　'+fmt(totalScore())+'</span><span>'+ssStatus()+'</span></div>':`<div class="history"><span>信用度　${after.p}</span><span>${gain?'＋'+gain:'信用度据え置き'}</span></div>`}
 ${unlocked?'<div class="arrival">'+unlocked+'</div>':''}</div>`
 if(p.cat){
 mode='ending';let art=new Image;art.className='endart';art.src='images/ending/'+['heaven','hell','together'][j]+'.png'
 if(j===2){play(engine);engine.volume=db.vol[1]*.52}else music.pause()
 main.style.background=j===0?'#fff':'black';main.replaceChildren(art)
 if(j===1){let doors=document.createElement('div');doors.className='shut';main.append(doors)}
 if(j!==1)setTimeout(()=>{sfx(24);let text=document.createElement('div');text.style='position:absolute;bottom:10%;width:100%;text-align:center;text-shadow:0 1px 6px black;font-size:clamp(16px,2vw,32px)';text.textContent='「にゃあ。」';main.append(text)},1900)
 setTimeout(()=>{art.style.animation='none';art.style.transition='opacity 1.5s';art.style.opacity=0},3650)
 setTimeout(()=>{engine.pause();panel('END ― '+endings[j],score,[['X ポスト',()=>post(endings[j])],['掲示板へ',board]],board)},5350);return
 }
 board();sfx(old?.course===5&&fresh?23:22)
 panel('','<div class="scene '+(j?'red':'')+'"><img src="images/characters/'+data[i][0]+'/'+(j?'hell':'heaven')+'.png"><article><div class=caption>配魂先　'+dest+'</div><h2>'+data[i][1]+'</h2><p>「'+data[i][7+j]+'」</p>'+score+'</article></div>',[['掲示板へ',closePanel],['再挑戦',()=>begin(i+1)]],closePanel,'result')
}
// Only the camera and rider drawing move during recovery. Physics resumes at the checkpoint.
function paint(p){
 const r=p.rewind,back=r&&p.hit>0
 let f=0
 if(back){
  const t=clamp((1-p.hit/r.duration-.18)/.74)
  f=t*t*(3-2*t)
  p={...p,u:r.from+(r.to-r.from)*f,distance:r.start+(r.finish-r.start)*f,
     h:p.h*(1-f),pitch:p.pitch*(1-f)}
 }
 const returning=r&&p.u<r.from&&!p.route

 let c=ctx,[,,bike,,beam,gate,souls,dash]=images,s=p.speed(),X=256-(p.route==="配魂中"?p.end*240:0),Y=610-p.h,D=(p.T-p.u)*s
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function label(str,x,y,size,color='#fff5dc',align='center'){c.fillStyle=color;c.textAlign=align;c.font='bold '+size+'px "Yu Mincho","Noto Serif CJK JP",serif';c.fillText(str,x,y)}
 sky(c,images,p.cat?15+165*(p.far-15)/(p.T-15):0,(p.distance||0)/400)
 let near=p.visible||(p.visible=[])
 near.length=0
 for(const o of p.items){
  if(o.u>=p.u+3.4)break
  if(o.u+o.len>p.u-1.3&&o.u<p.u+3.4)near.push(o)
 }
 for(let o of near){
 let x=X+(o.u-p.u)*s,y=610-o.h,w=o.len*s
 if(['chains','fire','slit'].includes(o.type)){
 if(x+w>=-10&&x<=1290)drawTrap(c,o.type,x,w,p.time)
 }else if(o.type==='gap'){
 let grad=c.createLinearGradient(0,589,0,710);grad.addColorStop(0,'#101726');grad.addColorStop(.58,'#02020c')
 rect(x,589,w,131,grad);for(const edge of [x,x+w]){
  rect(edge-2,589,4,131,'#9d6860')
  rect(edge-2,589,4,29,'#ffc187')
 }
 }else if(o.type==='seal'){
 let color='#de90ff'
 c.save();c.strokeStyle=color;c.lineWidth=3;c.shadowColor=color;c.shadowBlur=handheld?0:9
 if(o.broken){
 let f=(p.time-o.at)*2
 if(f<1)for(let i=0;i<26;i++)rect(x+i*w/26,y+f*f*(60+i%6*23),8,6,color)
 }else{
 {
 rect(x,y,w,17,'#40265e')
 for(let j=12;j<w-15;j+=45){c.beginPath();c.moveTo(x+j,y);c.lineTo(x+j+10,y+14);c.lineTo(x+j+22,y);c.stroke()}
 label('↓   ↓   ↓',x+w/2,y+49,28,color)
 }
 c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.stroke()
 }
 c.restore()
 }else if(o.type==='deck'||o.type==='weak'){
 let weak=o.type==='weak'
 if(o.timer>=.77)continue
 if(o.timer)y+=Math.sin(55*o.timer)*o.timer*6
 for(let a=0;a<w;a+=340){let width=Math.min(340,w-a);sprite(c,beam,52,weak?833:592,1432*width/340,weak?136:118,x+a,y-2,width+.4,weak?23:19)}
 if(weak)rect(x,y,w,2,'#ff8c62ac')
 }
 }
 if(D<1500)gates(c,beam,gate,X+D,p.cat)
 for(let o of near){
 let x=X+(o.u-p.u)*s,y=610-o.h
 if(x>1390||x< -110)continue
 if(o.type==='halo'||o.type==='ember'){skySign(c,o,x,y-(o.type==='halo'?58:0),p.time);continue}
 if(o.type==='rain'){fallingIron(c,p,o,x,beam);continue}
 if(o.type==='M'&&!o.got)charm(c,o.type,x,y-58,p.time);if(o.type==='thorn')sprite(c,beam,173,20,454,470,x-47,y-85,94,88)
 if(o.type==='air')sprite(c,beam,900,36,464,460,x-45,y-80,90,90)
 if(o.type==='dash'&&!o.got){
  c.drawImage(dash,x-57,y-112,114,114)
  if(x>X+120){rect(x-56,y-151,112,30,'#071d34e8');label('疾走',x,y-129,20,'#a0f6ff')}
 }
 if(o.type!=='soul')continue
 let k=o.value===100?0:o.value===500?1:2,r=[26,30,35][k]
 y-=58+Math.sin(p.time*4+o.u*2)*3
 if(o.got){
 if((back||returning||p.immune>0)&&p.rewind&&o.u>=p.rewind.to-.12&&o.u<=p.rewind.from+.2&&x>=X-36){
  c.save();c.globalAlpha=.4;c.drawImage(souls,k*souls.height,0,souls.height,souls.height,x-r,y-r,2*r,2*r);c.restore();continue
 }
 let f=(p.time-o.at)*5;if(f<1){c.save();c.globalAlpha=1-f;c.strokeStyle=['#95edff','#ffcb74','#ffb3ee'][k];c.lineWidth=3;c.beginPath();c.arc(x,y,13+f*25,0,7);c.stroke();c.restore()}continue
 }
 if(p.flight||p.magnet>p.u){
  const reach=o.remote?430:290
  const pull=clamp((reach-x+X)/(reach-75))
  y+=(Y-60-y)*pull*pull
 }
 c.drawImage(souls,k*souls.height,0,souls.height,souls.height,x-r,y-r,2*r,2*r)
 }
 if(p.flight){
 for(let i=0;i<17;i++){
 let length=100+110*Math.sin(i*45+p.time*26),y=Y-24-i*1.8
 let grad=c.createLinearGradient(X-240,y,X-43,y);grad.addColorStop(0,'transparent');grad.addColorStop(1,'#85eeff');rect(X-58-length,y,length,2.5,grad)
 }
 }
 if(p.flight){
  // A short ripple on each obstacle crossed, behind the rider.
  const pulse=clamp(1-(p.time-(p.breakAt??-1))/.26)
  c.save();c.translate(X,Y-64)
  c.strokeStyle='#91efff';c.lineWidth=3;c.globalAlpha=.6
  c.beginPath();c.ellipse(0,0,111,81,0,0,Math.PI*2);c.stroke()
  if(pulse>0){
   c.globalAlpha=pulse;c.lineWidth=3+5*pulse;c.strokeStyle='#e2ffff'
   c.beginPath();c.ellipse(0,0,111+48*(1-pulse),81+44*(1-pulse),0,0,Math.PI*2);c.stroke()
  }
  c.restore()
 }
 if(p.diveAt!=null&&!p.route&&!p.hit&&!p.flight)drawDive(c,p,X,Y)
 c.save();c.translate(X+(p.route==="配魂中"?p.end*415:p.route?p.end*105:0),Y+(p.floor===null?0:Math.sin(p.time*42)*.9));c.rotate(p.pitch)
 c.globalAlpha=p.route&&p.route!=='配魂中'?clamp(1-p.end*3):p.hit?.38:p.immune&&Math.sin(p.time*24)>0?.58:1
 c.drawImage(rider||bike,-98,-130,196,130);c.restore()
 if(p.magnet>p.u&&!p.flight){
 c.save();c.lineWidth=3;c.strokeStyle='#63dfff';c.shadowColor=c.strokeStyle;c.shadowBlur=handheld?0:13;c.beginPath();c.ellipse(X,Y-67,94,78,0,0,Math.PI*2);c.stroke();c.restore()
 }
 if(p.hit){
 rect(0,0,1280,720,back&&f>0?'rgba(11,30,60,.22)':'#aa152337')
 c.save();c.globalAlpha=1-f;label(p.endless?'♥ −1':'−'+fmt(p.loss),X,350,34,'#ffbba7');c.restore()
 }
 if(returning||back){
  // Mark the original contact point below the road, clear of the obstacle silhouettes.
  const x=X+(r.from-p.u)*s
  if(x<1325){
   c.save();c.translate(x,610);c.globalAlpha=back?.98:clamp((x-X)/82)
   c.fillStyle='#ff967f';c.beginPath();c.moveTo(0,9);c.lineTo(-10,23);c.lineTo(10,23);c.fill()
   rect(-65,28,130,38,'#180e17ed');label('事故地点',0,55,21,'#ffbba7');c.restore()
  }
 }
 let grad=c.createLinearGradient(0,0,0,122);grad.addColorStop(0,'#020617ed');grad.addColorStop(1,'transparent');rect(0,0,1280,122,grad)
 label('配魂評価点 '+fmt(p.score),32,49,25,undefined,'left')
 if(p.endless)label('♥ '.repeat(p.life),33,87,23,'#ff987f','left')
 if(!p.endless&&Number.isFinite(p.picked))label('残滓　'+p.picked+' / '+p.available,32,85,22,'#a9e8f7','left')
 if(p.combo)label('連続回収 '+p.combo,366,48,p.pulse>0?22:20,p.pulse>0?'#fff':'#bfe6ed')
 if(!p.endless){
 let ratio=clamp(p.u/p.T)
 rect(460,36,360,5,'#a5a7bc77');rect(460,36,360*ratio,5,'#efc88d')
 if(returning||back){
  let marker=460+360*r.from/p.T
  rect(460+360*ratio,36,marker-460-360*ratio,5,'#ff947e');rect(marker-2,26,4,10,'#ff947e')
 }
 c.save();c.translate(460+360*ratio,38);c.rotate(Math.PI/4);rect(-5,-5,10,10,'#fff1d3');c.restore()
 label(Math.floor(ratio*100)+'%',846,46,19,'#eadac1','left')
 }
 if((back||returning)&&r.from>r.to){
  let k=clamp((p.u-r.to)/(r.from-r.to))
  c.save()
  if(back){
   rect(411,76,458,94,'#04091aea')
   label('◀◀　巻き戻し　'+(r.from-r.to).toFixed(1)+' 秒',640,110,25,'#fff2d6')
   rect(453,129,374,4,'#9dacbd79');rect(453+374*k,129,374*(1-k),4,'#f79780')
   rect(451,123,4,16,'#91ebff');rect(825,123,4,16,'#ff947e')
   rect(449+374*k,124,9,14,'#fff3d5')
   label('再出発',454,159,17,'#91ebff');label('事故',827,159,17,'#ffaf98')
  }else{
   c.globalAlpha=clamp((r.from-p.u)*5)
   rect(494,61,292,36,'#05091ad9')
   label('事故地点まで　'+(r.from-p.u).toFixed(1)+' 秒',640,87,21,'#ffd4c2')
  }
  c.restore()
 }
 if(p.immune>0&&!p.hit){
  label('加護 '+p.immune.toFixed(1)+' 秒',111,133,20,'#a9edff')
  rect(X-52,Y+10,104,4,'#101929');rect(X-52,Y+10,104*clamp(p.immune/p.guard),4,'#91ebff')}
 label(p.endless?clock(p.time):p.practice?'練習依頼':'配魂依頼　'+data[p.id-1][0],1090,48,22)
 const next=p.practice&&p.hints[0],preview=next&&lesson(next[1])&&next[0]-p.u<.95
 let tip=required?'今！　'+tips[required]:preview?'まもなく　'+tips[next[1]]:p.u<0?'魂の残滓を拾い、門まで運ぼう':D<1220?(p.cat?'上の門は天国　／　下の門は地獄':'上は天国　／　下は地獄　　どちらへ送る？'):p.flight?'空中疾走　／　'+(p.cleared?p.cleared+' 個突破！':'加護'):p.magnet>p.u?'魂寄せ　'+(p.magnet-p.u).toFixed(1)+' 秒'+(p.pulled&&p.time-p.pullAt<1.2?'　遠くの残滓 ×'+p.pulled:''):p.strict?'一魂入魂　／　取り逃しで終了':p.id===1&&p.time<3?'タップ・Space でジャンプ　／　↓ で降下':''
 if(tip&&!p.hit&&!returning&&!p.route&&(required||p.h<365)){
  rect(265,78,750,58,required?'#512919fa':'#04091ae0')
  label(tip,640,116,required?27:23,required?'#ffe199':'#fff5dc')
 }
 if(p.route&&p.route!=='終了'){
 let f=clamp(p.end/(p.route==='配魂中'?1.75:.62));rect(0,0,1280,720,p.route==='天国'?'rgba(255,250,238,'+f+')':'rgba(0,0,0,'+f+')')
 if(p.route==='配魂中'){music.volume=db.vol[0]*.55*(1-f);engine.volume=db.vol[1]*(.16+.35*f)}
 }
}
let ready=false,homeFrame=-100
function loop(ms){
 requestAnimationFrame(loop)
 if(!ready||dlg.open){last=0;return}
 if(mode==='home'){if(handheld&&ms-homeFrame<31)return;homeFrame=ms;ride(ctx,images[0],images[db.records[12]?.route==='配魂中'?3:2],false,ms/1000);return}
 if(mode!=='run'||locked)return
 if(last&&!required)sampleFrame(ms-last)
 acc+=last?clamp((ms-last)/1000,0,.05):0;last=ms
 while(acc>=dt&&!required&&!dlg.open){guide();if(required||dlg.open)break;tick(p);acc-=dt}
 if(required||dlg.open)acc=0
 paint(p)
 if(p.route&&p.end>(p.route==='配魂中'?1.8:.78)){
  try{result()}catch(error){
   // Do not leave the player locked behind a completed fade.
   console.error('配魂結果の表示に失敗しました',error)
   locked=true
   const exit=p.endless?home:board
   panel('結果を表示できませんでした','<p>走行は終了しました。<br>再読み込みしてから、もう一度お試しください。</p>',[[p.endless?'タイトルへ':'掲示板へ',exit]],exit)
  }
 }
}
home();Promise.all(images.map(im=>im.decode())).then(()=>{prepareArt();ready=true;requestAnimationFrame(loop)}).catch(()=>notice('画像を読み込めません。ZIPを展開してから開いてください。'))
// Use simulation time so pause freezes the cue and short drops still register.
function drawDive(c,p,x,y){
 const age=p.time-p.diveAt
 const fade=p.diveLand==null?1:clamp(1-(p.time-Math.max(p.diveLand,p.diveAt+.12))/.14)
 if(!fade)return
 c.save()
 c.translate(x,y)
 c.globalAlpha=.78*fade
 c.fillStyle='#88edff'
 c.beginPath()
 for(let i=0;i<6;i++){
  const dx=(i-2.5)*31, bottom=-68-((age*530+i*47)%92)
  c.moveTo(dx-3,bottom);c.lineTo(dx,bottom-58-12*(i%3));c.lineTo(dx+3,bottom);c.closePath()
 }
 c.fill()
 // Keep the two arrowheads behind the rear wheel, clear of the road ahead.
 c.lineJoin='round';c.lineCap='round'
 c.globalAlpha=fade
 c.beginPath()
 for(let i=0;i<2;i++){
  const dy=-108+31*clamp(age/.18)+i*19
  c.moveTo(-137,dy);c.lineTo(-121,dy+12);c.lineTo(-105,dy)
 }
 c.lineWidth=10;c.strokeStyle='#06263f';c.stroke()
 c.lineWidth=5;c.strokeStyle='#a0f6ff';c.stroke()
 c.restore()
}
function charm(c,k,x,y,t){
 let color='#61d5ff',mark='渦'
 c.save();c.translate(x,y);c.shadowBlur=handheld?0:16;c.shadowColor=color;c.strokeStyle=color;c.fillStyle='#080e24ed';c.lineWidth=2.4
 c.beginPath()
 c.arc(0,0,32,0,Math.PI*2)
 c.fill();c.stroke()
 if(k==='M'){for(let i=0;i<3;i++){c.beginPath();let z=i*2.094+t*2;c.arc(0,0,40,z,z+1.32);c.stroke()}}
 c.font='bold 31px "Yu Mincho",serif';c.textAlign='center';c.fillStyle=color;c.fillText(mark,0,10)
 c.restore()
}
function skySign(c,o,x,y,time){
 c.save()
 c.translate(x,y)
 if(o.type==='halo'){
  const burst=clamp(1-(time-(o.flashAt??-1))/.33)
  c.scale(.76,1)
  for(let i=0;i<3;i++){
   c.beginPath();c.arc(0,0,61+burst*20-i*5,0,Math.PI*2)
   c.strokeStyle=['#713514','#ffe8a0','#e99737'][i];c.lineWidth=i===0?9:4;c.stroke()
  }
  c.fillStyle='#ffc55a35';c.fill()
  c.lineWidth=6
  for(let i=0;i<2;i++){
   const h=i*22+5*Math.sin(time*6)
   c.beginPath();c.moveTo(-23,h-3);c.lineTo(0,h-24);c.lineTo(23,h-3)
   c.strokeStyle='#fff3be';c.stroke()
  }
  c.rotate(time*1.8)
  for(let i=0;i<4;i++){c.fillStyle='#fff9d5';c.fillRect(63,-4,8,8);c.rotate(Math.PI/2)}
 }else{
  c.beginPath();c.arc(0,0,33,0,Math.PI*2);c.fillStyle='#fe381f4a';c.fill()
  for(let i=0;i<3;i++){
   const r=26-i*7,k=6*Math.sin(time*8+o.u*4)
   c.beginPath();c.moveTo(-r,0)
   c.quadraticCurveTo(-r,-r*.6,k,-r*1.7)
   c.quadraticCurveTo(k+3,-r*.65,r,-r*.96)
   c.lineTo(r,0);c.arc(0,0,r,0,Math.PI)
   c.fillStyle=['#ae1521','#ff5323','#ffe083'][i];c.fill()
  }
  c.strokeStyle='#721413';c.lineWidth=4;c.beginPath()
  c.moveTo(-7,-7);c.lineTo(7,7);c.moveTo(7,-7);c.lineTo(-7,7);c.stroke()
 }
 c.restore()
}
function drawTrap(c,type,x,w,t){
 c.save();c.translate(x,610)
 function bar(y,h,color){c.fillStyle=color;c.fillRect(0,y,w,h)}
 function line(points,color,width){
 c.beginPath();points.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 function points(y,dir){
 let n=Math.ceil(w/23),u=w/n
 for(let i=0;i<n;i++){
 let a=i*u;c.beginPath();c.moveTo(a,y);c.lineTo(a+u*.5,y+dir*13);c.lineTo(a+u,y);c.closePath();c.fillStyle='#bb2844';c.fill();c.strokeStyle='#ff8768';c.lineWidth=1.5;c.stroke()
 }}
 if(type==='chains'){
 let shade=c.createLinearGradient(0,-538,0,-120)
 shade.addColorStop(0,'#140d2000');shade.addColorStop(1,'#470d23b0')
 bar(-538,394,shade)
 let n=Math.ceil(w/45)
 // Batch links by colour instead of stroking every link separately.
 for(let layer=0;layer<3;layer++){
  c.beginPath()
  for(let j=0;j<=n;j++){
   let a=j*w/n
   for(let i=layer===2?1:0;i<23;i+=layer?2:1){
    let y=-151-17*i,r=i%2?4:8
    c.moveTo(a+r,y);c.ellipse(a,y,r,11,0,0,Math.PI*2)
   }
  }
  c.strokeStyle=layer===0?'#180a19':layer===1?'#ed7368':'#ae4353'
  c.lineWidth=layer?2.6:6;c.stroke()
 }
 bar(-158,16,'#240f1b');bar(-158,3,'#cd5251');points(-143,1)
 }else if(type==='fire'){
 let g=c.createLinearGradient(0,0,0,-252)
 g.addColorStop(0,'#ffcd65');g.addColorStop(.35,'#ec3d25');g.addColorStop(1,'#bd0939a0')
 for(let k=0;k<3;k++){
 c.beginPath();c.moveTo(0,0)
 for(let i=0;i<=24;i++){
 let a=w*i/24,h=246-74*k-(i%2?36:0)-10*Math.sin(i*2.3+t*6+k)
 c.lineTo(a,-h)
 }
 c.lineTo(w,0);c.closePath();c.fillStyle=[g,'#ff793590','#ffdf84ba'][k];c.fill()
 }
 for(let i=0;i<16;i++){let z=(i*.618+t*.48)%1;c.fillStyle='#ffba70';c.fillRect(w*((i*.73)%1),-160-z*116,3,4)}
 bar(-6,6,'#fff3b6')
 }else{
 for(let [a,b] of [[-542,-305],[-134,0]]){
 bar(a,b-a,'#200f23da')
 c.save();c.beginPath();c.rect(0,a,w,b-a);c.clip()
 for(let j=-400;j<w+400;j+=45){
 for(let side of [-1,1])line([[j,a],[j+side*(b-a),b]],'#923048aa',2)
 }
 c.restore()
 for(let edge of [0,w-6]){c.fillStyle='#e86863';c.fillRect(edge,a,6,b-a)}
 }
 points(-305,1);points(-134,-1)
 }
 c.restore()
}
// The warning, impact and hitbox share course time so pausing and retrying remain deterministic.
function fallingIron(c,p,o,x,beam){
 const before=o.u-p.u,landing=610-o.h
 if(before>1.65||before<-.55)return
 const left=before-o.lead,h=rainHeight(o,p.u),y=610-h-38
 c.save();c.translate(x,0)
 if(left>0){
  let blink=.73+.22*Math.cos(before*26)
  c.globalAlpha=blink
  let g=c.createLinearGradient(0,90,0,landing)
  g.addColorStop(0,'#ff324500');g.addColorStop(1,'#ff344553')
  c.fillStyle=g;c.fillRect(-38,90,76,landing-90)
  c.strokeStyle='#ff8e79';c.lineWidth=2;c.setLineDash([6,9])
  for(let dx of [-38,38]){c.beginPath();c.moveTo(dx,104);c.lineTo(dx,landing);c.stroke()}
  c.setLineDash([]);c.fillStyle='#ff3c37';c.shadowColor='#fa2415';c.shadowBlur=handheld?0:10
  c.beginPath();c.ellipse(0,landing-4,46,6,0,0,Math.PI*2);c.fill()
  c.strokeStyle='#ffe2ae';c.lineWidth=5
  for(let i=0;i<2;i++){let u=landing-73+i*19+6*Math.cos(left*18);c.beginPath();c.moveTo(-16,u);c.lineTo(0,u+12);c.lineTo(16,u);c.stroke()}
  c.globalAlpha=1
 }
 c.shadowColor='#ff281a';c.shadowBlur=handheld?0:15
 if(left<.53){
  if(left>0){let g=c.createLinearGradient(0,y-142,0,y);g.addColorStop(0,'#f4321200');g.addColorStop(1,'#ff4822bd');c.fillStyle=g;c.fillRect(-19,y-142,38,142)}
  sprite(c,beam,900,36,464,460,-45,y-45,90,90)
  if(left<=0&&left>-.29){
   let f=-left/.29;c.globalAlpha=1-f;c.fillStyle='#ffbe70'
   for(let j=-6;j<=6;j++)c.fillRect(j*f*15,landing-4-(33+15*Math.sin(j*17))*4*f*(1-f),5,3)
  }
 }
 c.restore()
}
