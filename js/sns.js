function createLightbox(works,printMode,label){
 const light=el('dialog','lightbox')
 light.setAttribute('aria-label',label)
 const figure=el('figure','lightbox-figure'),caption=el('figcaption','lightbox-caption')
 const count=el('span','lightbox-counter')
 count.setAttribute('aria-live','polite')
 const image=printMode?el('div','spread'):el('img','lightbox-image')
 figure.append(image,caption)
 light.append(figure,count)
 document.body.append(light)

 let pos=0
 const number=i=>String(i+1).padStart(2,'0')+' / '+works.length
 function display(i){
  pos=(i+works.length)%works.length
  const x=works[pos]
  count.textContent=number(pos)
  if(printMode){
   figure.style.setProperty('--ratio',x.w/x.h)
   image.replaceChildren(...x.parts.map((src,index)=>{
    const part=photo(src)
    part.width=x.w;part.height=Math.min(2400,x.h-index*2400)
    if(!index)part.alt=x.name+' 제품 소개서'
    return part
   }))
  }else{image.src=x.parts[0];image.alt=x.name}
  caption.replaceChildren(el('span','',x.name),el('span','',printMode?'PROJECT':x.category))
  if(x.board){
   const board=el('a','board-link','장표 보기 ↗')
   board.href=x.deck
   caption.lastChild.replaceWith(board)
  }
  if(!light.open)light.showModal()
  if(!light.contains(document.activeElement))light.querySelector(".lightbox-close").focus({preventScroll:true})
 }
 for(const [cls,icon,label,n] of [['close','×','닫기',0],['nav lightbox-prev','‹','이전 작업',-1],['nav lightbox-next','›','다음 작업',1]]){
  const b=el('button','lightbox-'+cls,icon)
  b.setAttribute('aria-label',label)
  b.onclick=()=>n?display(pos+n):light.close()
  light.append(b)
 }
 light.onclick=e=>{if(e.target===light)light.close()}
 light.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();display(pos+(e.key==='ArrowLeft'?-1:1))
  }
 }
 let start
 light.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 light.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  if(Math.abs(dx)>Math.max(50,Math.abs(e.changedTouches[0].clientY-start.clientY)))display(pos+(dx<0?1:-1))
  start=null
 }
 return {light,display,number}
}
function renderGallery(grid,works,printMode){
 grid.replaceChildren()
 const {light,display,number}=createLightbox(works,printMode,printMode?'제품 소개서':'SNS 콘텐츠')
 window.addEventListener('hashchange',()=>{light.close();light.remove()},{once:true})
 function appendCard(x,i){
  const card=el('button','card'),face=el('span','card-visual'),img=photo(x.cover)
  const shade=el('span','card-overlay'),top=el('span','overlay-top'),bottom=el('span','overlay-bottom')
  shade.setAttribute('aria-hidden','true')
  img.loading=i<4?'eager':'lazy'
  img.style.objectFit=printMode?'contain':x.fit||'cover'
  top.append(el('span','',number(i)),el('span','',printMode?'PROJECT':x.category))
  bottom.append(el('span','overlay-title',printMode?'소개서 보기':x.name),el('span','open-mark','↗'))
  shade.append(top,bottom);face.append(img,shade)
  const meta=el('span','card-meta')
  meta.append(el('span','card-title',x.name),el('span','card-category',x.label))
  card.append(face,meta);card.onclick=()=>display(i);grid.append(card)
 }
 const limit=8
 works.slice(0,limit).forEach(appendCard)
 if(works.length<=limit)return
 const more=el('button','gallery-more','VIEW MORE')
 more.append(el('span','',String(limit).padStart(2,'0')+' / '+works.length))
 more.onclick=()=>{
  more.remove()
  for(let i=limit;i<works.length;i++)appendCard(works[i],i)
  grid.children[limit].focus({preventScroll:true})
 }
 grid.append(more)
}

