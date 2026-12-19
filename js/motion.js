(()=>{
const $=s=>document.querySelector(s),each=(s,f)=>document.querySelectorAll(s).forEach(f)
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),touch=matchMedia('(hover:none)')
const groups=['.portrait','.info article','.grid>a']
const observe=new IntersectionObserver(entries=>{for(const e of entries){
 if(e.isIntersecting&&intro.hidden)e.target.classList.add('shown')
 else if(!e.isIntersecting&&e.boundingClientRect.top>=innerHeight)e.target.classList.remove('shown')
}},{threshold:[0,.12]})
function reveal(){
 each('.rise',el=>{if(!intro.hidden)el.classList.remove('shown');else if(el.getBoundingClientRect().top<innerHeight)el.classList.add('shown')})
}
groups.forEach(s=>each(s,(el,i)=>{el.style.setProperty('--delay',(touch.matches?0:i*80)+'ms');el.classList.add('rise');observe.observe(el)}))
root.classList.add('ready');new MutationObserver(reveal).observe(intro,{attributes:true,attributeFilter:['hidden']});reveal()

each('.arrow',el=>{
 el.onpointermove=e=>{if(touch.matches||reduced.matches)return
 const r=el.getBoundingClientRect();el.style.translate=(e.clientX-r.left-25)*.3+'px '+(e.clientY-r.top-25)*.3+'px'}
 el.onpointerleave=()=>el.style.translate=''
})
each('.grid>a',(link,i)=>{
 const tile=link.querySelector('.tile'),peek=document.createElement('div')
 peek.className='peek';peek.setAttribute('aria-hidden','true')
 const media=document.createElement('img')
 media.src=tile.dataset.preview
 peek.append(media);tile.append(peek)
 function show(){link.classList.add('inspect')}
 function hide(){link.classList.remove('inspect')}
 function point(e){
 const r=tile.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
 if(!link.classList.contains('inspect')){peek.style.setProperty('--x',u*100+'%');peek.style.setProperty('--y',v*100+'%')}
 if(reduced.matches)return
 tile.style.setProperty('--rx',(0.5-v)*7+'deg');tile.style.setProperty('--ry',(u-.5)*9+'deg')
 }
 link.onpointerenter=e=>{if(e.pointerType==='mouse'){point(e);show()}}
 link.onpointermove=e=>{if(e.pointerType==='mouse')point(e)}
 link.onpointerleave=hide
 link.onfocus=()=>{if(link.matches(':focus-visible'))show()};link.onblur=hide

})
})()

