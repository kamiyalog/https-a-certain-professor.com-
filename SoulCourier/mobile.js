'use strict'
;(()=>{
 const touch=matchMedia('(pointer:coarse), (hover:none) and (any-pointer:coarse)')
 const vertical=matchMedia('(orientation:portrait)')
 const cover=document.createElement('dialog')
 cover.id='rotateHint'
 cover.innerHTML='<div aria-hidden="true">↻</div><h2>端末を横向きにしてください</h2><p>画面が回転しないときは、端末の縦向きロックを解除してください。</p><button>全画面で横向きにする</button>'
 document.body.append(cover)
 const button=cover.querySelector('button')
 const canLock=()=>!!(window.screen.orientation?.lock && document.fullscreenEnabled)
 async function lock(){
  try{
   if(!document.fullscreenElement)await document.documentElement.requestFullscreen()
   await window.screen.orientation.lock('landscape')
  }catch{
   button.hidden=true
   if(document.fullscreenElement && vertical.matches)document.exitFullscreen().catch(()=>{})
  }
 }
 button.onclick=lock
 cover.oncancel=e=>e.preventDefault()
 function update(){
  if(touch.matches && vertical.matches){
   if(mode==='run'&&!dlg.open&&!p.route)pause()
   if(!cover.open){button.hidden=!canLock();cover.showModal()}
  }else if(cover.open)cover.close()
 }
 vertical.addEventListener('change',update)
 touch.addEventListener('change',update)
 document.addEventListener('visibilitychange',update)
 window.addEventListener('keydown',e=>{if(cover.open)e.stopImmediatePropagation()},true)
 document.addEventListener('click',e=>{
  if(touch.matches && !cover.open && canLock() && !document.fullscreenElement &&
     (e.target.closest('#start') || e.target.closest('nav button')?.textContent.includes('エンドレス配魂')))lock()
 },true)
 document.addEventListener('error',e=>{
  const im=e.target
  if(im instanceof HTMLImageElement && im.closest('.photo')&&!im.dataset.retried){
   im.dataset.retried='1'
   setTimeout(()=>{if(im.isConnected)im.src=im.src.split('?')[0]+'?retry=1'},700)
  }
 },true)
 update()
})()
