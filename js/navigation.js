;(()=>{
 const icons={
  home:'M3 10L12 3l9 7v11h-6v-7H9v7H3Z',
  back:'M20 12H4m7-7-7 7 7 7',
  top:'M12 21V6m-7 7 7-7 7 7M4 3h16'
 }
 function decorate(node,key,text){
  node.classList.add('jump', 'jump-'+key)
  node.setAttribute('aria-label',text)
  node.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg><span>'+text+'</span>'
  return node
 }
 const nav=document.createElement('nav')
 nav.className='quick-nav'
 nav.setAttribute('aria-label','빠른 이동')
 const up=decorate(document.createElement('button'),'top','맨 위로')
 const links=document.createElement('div')
 for(const [key,url,label] of [['back','graphic.html','Graphic Design'],['home','../index.html#works','HOME']]){
  const a=decorate(document.createElement('a'),key,label)
  a.href=url
  a.title=label
  links.append(a)
 }
 nav.append(up,links)
 document.body.append(nav)
 const header=document.querySelector('header')
 function refresh(){
  for(const key of ['home','back']){
   const a=header.querySelector('a.'+key+':not(.jump)')
   if(a)decorate(a,key,key==='home'?'HOME':'Graphic Design')
  }
  links.querySelector('.jump-back').hidden=!header.querySelector('a.back')
  nav.hidden=document.documentElement.scrollHeight<=innerHeight+1
  up.hidden=scrollY<2
 }
 up.onclick=()=>{
  document.querySelector('header a,header button')?.focus({preventScroll:true})
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 new ResizeObserver(refresh).observe(document.body)
 addEventListener('hashchange',refresh)
 addEventListener('resize',refresh)
 addEventListener('scroll',()=>{up.hidden=scrollY<2},{passive:true})
 refresh()
})()
