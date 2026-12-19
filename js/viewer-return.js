(()=>{
 const back=document.getElementById('back')
 const close=document.createElement('a')
 close.href=back.href
 close.setAttribute('aria-label','닫기')
 close.title='닫기'
 close.textContent='×'
 close.style.cssText='display:grid;place-items:center;width:40px;height:40px;margin:-12px -8px -12px 0;font:24px Arial;text-decoration:none'
 const header=back.parentElement
 header.style.justifyContent='flex-start'
 header.style.alignItems='center'
 header.style.gap='clamp(6px,2vw,24px)'
 header.children[1].style.marginLeft='auto'
 header.append(close)
 function returnToWork(event){
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  const previous=document.referrer && new URL(document.referrer)
  if(previous && previous.origin===location.origin && previous.pathname===back.pathname && history.length>1){
   event.preventDefault()
   history.back()
  }else if(event.type==='keydown')location.assign(back.href)
 }
 back.addEventListener('click',returnToWork)
 close.addEventListener('click',returnToWork)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')returnToWork(e)})
 document.querySelector('footer a')?.addEventListener('click',e=>{
  e.preventDefault()
  window.scrollTo(0,0)
 })
 const sheet=document.querySelector('main')
 const link=header.children[1]
 function zoom(e){
  e.preventDefault()
  const relative=scrollY/sheet.offsetHeight
  const full=document.body.classList.toggle('original')
  link.textContent=full?'화면에 맞추기':'원본 보기 ↗'
  window.scrollTo((sheet.offsetWidth-innerWidth)/2,relative*sheet.offsetHeight)
 }
 link.onclick=zoom
 sheet.onclick=e=>{if(document.body.classList.contains('original'))zoom(e)}
})()
