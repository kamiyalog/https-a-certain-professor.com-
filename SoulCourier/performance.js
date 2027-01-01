'use strict'
// Keep the logical 1280 x 720 stage and fixed 120 Hz simulation independent of pixels.
const handheld = matchMedia('(pointer:coarse), (hover:none) and (any-pointer:coarse)').matches
let pixels=handheld?896:1280, sampleTime=0, frameCount=0, slowFrames=0, rate=0, worst=0, maxDelay=0
function surface(canvas){
 if(handheld){canvas.width=pixels;canvas.height=pixels*9/16}
 const g=canvas.getContext('2d',{alpha:false})
 if(handheld)g.setTransform(pixels/1280,0,0,pixels/1280,0,0)
 return g
}
function sampleFrame(delta){
 if(!handheld||delta<=0)return
 sampleTime+=delta;frameCount++;maxDelay=Math.max(maxDelay,delta)
 if(delta>41)slowFrames++
 if(sampleTime<1500)return
 rate=Math.round(frameCount*1000/sampleTime);worst=Math.round(maxDelay)
 if(pixels>640 && (rate<27 || slowFrames>frameCount*.18)){
  pixels=pixels===896?768:640
  ctx=surface($('road'))
 }
 frameCount=slowFrames=sampleTime=maxDelay=0
}
function stats(){
 return handheld&&rate?'<small>直近の描画　'+rate+' fps　最長間隔 '+worst+' ms　'+pixels+'×'+pixels*9/16+'</small>':''
}
// Reduce source sizes once, keeping all sprite source coordinates in the original units.
function shrink(im,w,h){
 if(!handheld)return im
 const a=document.createElement('canvas');a.width=w;a.height=h
 const c=a.getContext('2d')
 if(!c)return im
 c.imageSmoothingQuality='high'
 c.drawImage(im,0,0,w,h)
 return a
}
let rider
function prepareArt(){
 rider=images[2]
 if(!handheld)return
 rider=shrink(images[2],196,130)
 const sizes=[[896,504],[896,504],[768,512],[768,512],[480,320],[336,168],[216,72],[114,114]]
 sizes.forEach(([w,h],i)=>{images[i]=shrink(images[i],w,h)})
}
function sprite(c,img,x,y,w,h,X,Y,W,H,ow=1536,oh=1024){
 const sx=img.width/ow,sy=img.height/oh
 c.drawImage(img,x*sx,y*sy,w*sx,h*sy,X,Y,W,H)
}
// Short, frequently replayed sounds use decoded buffers on mobile HTTPS.
let fxContext
const fxBuffers=[],fxPlaying=[]
function initFx(){
 if(!handheld||location.protocol==='file:')return
 try{
  if(fxContext){if(fxContext.state==='suspended'||fxContext.state==='interrupted')fxContext.resume().catch(()=>{});return}
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  const ac=fxContext=new AC()
  ac.resume().catch(()=>{})
  for(let i=7;i<=19;i++){
   fetch(assets.se[i-1]).then(res=>res.arrayBuffer()).then(bytes=>ac.decodeAudioData(bytes,buf=>{fxBuffers[i]=buf},()=>{})).catch(()=>{})
  }
 }catch{}
}
function bufferedSound(i,gain){
 if(!fxBuffers[i]||fxContext.state!=='running')return false
 try{
  const src=fxContext.createBufferSource(),vol=fxContext.createGain()
  src.buffer=fxBuffers[i];vol.gain.value=gain
  src.connect(vol);vol.connect(fxContext.destination)
  src.onended=()=>{src.disconnect();vol.disconnect();if(fxPlaying[i]===src)fxPlaying[i]=null}
  fxPlaying[i]?.stop();src.start();fxPlaying[i]=src;return true
 }catch{return false}
}
