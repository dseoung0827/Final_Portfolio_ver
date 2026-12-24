const root=document.documentElement,intro=document.querySelector('#intro'),logo=document.querySelector('.replay img')
let raf,anim
function finish(){
 cancelAnimationFrame(raf)
 if(anim)anim.cancel()
 anim=null
 intro.hidden=true
 root.classList.remove('playing','landing')
}
function play(){
 finish()
 root.classList.add('playing')
 window.scrollTo(0,0)
 cv.style.width='100%'
 cv.style.height='100%'
 cv.style.clipPath='none'
 intro.style.background='black'
 intro.hidden=false
 draw(0)
 const start=performance.now()
 function tick(now){
 const t=Math.max(0,(now-start)/1000)
 draw(t)

 if(t<2.5){raf=requestAnimationFrame(tick);return}
 const rect=logo.getBoundingClientRect(),base=cv.getBoundingClientRect()
 const factor=rect.width/(980*frameScale)
 cv.style.clipPath='inset('+Math.max(0,base.height/2-76*frameScale)+'px '+Math.max(0,base.width/2-500*frameScale)+'px)'
 const dx=rect.left+rect.width/2-innerWidth/2,dy=rect.top+rect.height/2-innerHeight/2+6*rect.width/980
 root.classList.add('landing')
 root.classList.remove('playing')
 intro.style.background='transparent'
 anim=cv.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale('+factor+')'}],{duration:500,easing:'cubic-bezier(.68,0,.18,1)',fill:'forwards'})
 anim.onfinish=finish
 }
 raf=requestAnimationFrame(tick)
}
document.querySelectorAll('.replay').forEach(el=>el.onclick=play)
intro.onclick=finish
document.addEventListener('keydown',e=>{if(!intro.hidden&&['Escape','Enter',' ','Tab'].includes(e.key)){if(e.key!=='Tab')e.preventDefault();finish()}})
window.addEventListener('wheel',()=>{if(!intro.hidden)finish()},{passive:true})
window.addEventListener('touchmove',()=>{if(!intro.hidden)finish()},{passive:true})
// Play on direct visits and refreshes. Keep section links and history navigation intact.
const replay = new URLSearchParams(location.search).has('replay')
const returning = performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
if (!location.hash && (replay || (!returning && !matchMedia('(prefers-reduced-motion: reduce)').matches))) play()
