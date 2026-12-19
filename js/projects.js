const page=document.body.dataset.page, items=catalog[page]
const grid=document.querySelector('.projects'), modal=document.querySelector('dialog'), box=modal.querySelector('.choices')
let visible=items,active
function el(tag,cls,label){
 const node=document.createElement(tag)
 node.className=cls
 if(label) node.textContent=label
 return node
}
function photo(src){
 const img=el('img','')
 img.alt=''; img.src=src
 return img
}
function detailURL(x){return 'presentation.html?detail='+encodeURIComponent(x.id)}
function render(group){
 visible=items.filter(x=>group==='전체'||x.group===group)
 grid.replaceChildren()
 for(const x of visible){
  const direct=page==='detail'&&!x.board
  const card=el(direct?'a':'button','project'), info=el('span','overlay',x.name), img=photo(x.cover)
  img.loading='lazy'
  info.append(el('small','',x.group))
  card.append(img,info)
  if(direct)card.href=detailURL(x)
  else card.onclick=()=>openWork(x)
  grid.append(card)
 }
}
const categories=[
 ['sns','SNS 콘텐츠','sns0','SNS Contents'],
 ['print','제품 소개서','print22','Product Brochure'],
 ['design','그래픽 디자인','castle','Personal Works']
]
function renderPersonal(group){
 grid.replaceChildren()
 visible=items.filter(x=>x.group===group)
 const works=[...visible.map(x=>({...x,discipline:x.id==='castle'?'Illustration':'Portrait Drawing'})),...catalog.studies]
 const intro=el('div','study-intro')
 const title=el('div','')
 title.append(el('h2','','Personal Works'),el('p','','Illustration · Poster · Editorial Design'))
 intro.append(title,el('p','','Adobe Photoshop 100% · AI 미사용'))
 grid.append(intro)
 const {light,display}=createLightbox(works,false,'Personal Works')
 light.classList.add('visual-view')
 window.addEventListener('hashchange',()=>{light.close();light.remove()},{once:true})
 works.forEach((x,i)=>{
  const btn=el('button','project study'),label=el('span','overlay',x.name)
  label.append(el('small','',x.discipline))
  if(x.wide)btn.classList.add('study-wide')
  btn.append(photo(x.parts[0]),label)
  btn.onclick=x.board ? ()=>openWork(visible[i]) : ()=>display(i)
  grid.append(btn)
 })
}
function navigate(){
 if(modal.open) modal.close()
 const current=categories.find(([id])=>location.hash==='#'+id)
 const heading=document.querySelector('h1')
 heading.replaceChildren()
 grid.classList.toggle('categories',!current)

 document.body.classList.toggle('brochure',current?.[0]==='print')
 document.body.classList.toggle('sns',['sns','print'].includes(current?.[0]))
 if(current){
  const back=el('a','back','← Graphic Design')
  back.href='graphic.html'
  heading.append(back,el('span','',current[0]==='design'?'개인 작업':current[1]))
  if(['sns','print'].includes(current[0])) renderGallery(grid,items.filter(x=>x.group===current[1]),current[0]==='print')
  else renderPersonal(current[1])
 }else{
  heading.textContent='Graphic Design'
  grid.replaceChildren()
  visible=catalog.featured
  function addCard(id,name,description,src,work){
   const link=el('a','category '+id)
   if(work)link.href=work.deck
   else link.href='#'+id
   const frame=el('span','project')
   frame.append(photo(src),el('span','overlay','VIEW →'))
   const title=el('span','caption',name)
   const arrow=el('span','','↗')
   arrow.setAttribute('aria-hidden','true')
   title.append(arrow)
   link.append(frame,title,el('span','category-note',description))
   grid.append(link)
  }
  for(const work of visible){
   addCard(work.id,work.name,work.id==='identity'?'로고 리디자인 및 전시 부스':'제품 패키지 디자인',work.cover,work)
  }
  for(const [id,label,cover,name] of categories){
   const count=items.filter(x=>x.group===label).length+(id==="design"?catalog.studies.length:0)
   const description=id==='design'?'개인 작업':label
   const src=id==='print'?'../art/print22-0.jpg':id==='design'?'../art/castle-0.jpg':items.find(x=>x.id===cover).cover
   addCard(id,name,description+' · '+count,src)
  }
 }
 window.scrollTo(0,0)
}
function option(x,src,label,url,action){
 const a=el(url?'a':'button','option'),title=el('strong','',label)
 title.append(el('span','',url?'↗':'→'))
 if(url){
  a.href=url
  modal.dataset.project=x.id
 }
 else a.onclick=action
 a.append(el('small','',x.name),photo(src),title);box.append(a)
}
function openWork(x,view=false){
 active=x;box.replaceChildren()
 modal.setAttribute('aria-label',x.name)
 const reader=view||(!x.site&&!x.board)
 modal.classList.toggle('reader',reader)
 modal.classList.toggle('with-visuals',Boolean(x.visuals&&!reader))
 if(reader){
  const top=el('div','toolbar'),paper=el('div','paper'),strip=el('div','strip')
  strip.style.setProperty('--width',x.parts.length===1?'min('+x.w+'px, calc((86dvh - 60px) * '+(x.w/x.h)+'))':x.w+'px')
  const zoom=el('button','','확대 ＋')
  zoom.onclick=()=>{zoom.textContent=paper.classList.toggle('zoom')?'축소 －':'확대 ＋'}
  if(x.board){
   const returnButton=el('button','return-choice','← 선택창')
   returnButton.onclick=closeLevel
   top.append(returnButton)
  }
  top.append(el('strong','',x.name),zoom)
  if(visible.includes(x)&&visible.length>1){
   for(const n of [-1,1]){
    const b=el('button','',n<0?'←':'→')
    b.setAttribute('aria-label',n<0?'이전 작업':'다음 작업')
    b.onclick=()=>step(n);top.append(b)
   }
  }else{
   const back=el('button','','목록')
   back.onclick=()=>openWork(items.find(v=>v.board===x)||x)
   top.append(back)
  }
  for(const [i,src] of x.parts.entries()){
   const img=photo(src);img.width=x.w;img.height=Math.min(2400,x.h-i*2400)
   if(i>1) img.loading='lazy'
   img.alt=x.name+' '+(i+1);strip.append(img)
  }
  strip.style.setProperty('--full',x.w+'px');paper.tabIndex=0;paper.append(strip);box.append(top,paper)
 }else{
  if(x.deck||x.parts)option(x,x.deckCover||x.board.cover,'장표 보기',x.deck,()=>openWork(x.board||x,true))
  if(x.site)option(x,x.webCover||x.cover,x.site.startsWith('https')?'Figma 프로토타입':x.site==='motion.html'?'모션 보기':'웹 구현 보기',x.site)
  else option(x,x.detailCover||x.cover,page==='detail'?'상세페이지 보기':'작업물 보기',page==='detail'?detailURL(x):null,()=>openWork(x,true))
 }
 if(x.visuals&&!reader){
  option(x,x.visuals[0].parts[0],'메인 비주얼 보기',null,()=>{
   const {light,display}=createLightbox(x.visuals,false,'DELL · Main Visual Design')
   light.classList.add('visual-view')
   light.addEventListener('close',()=>light.remove(),{once:true})
   display(0)
  })
 }
 if(!modal.open)modal.showModal()
 if(reader)box.lastChild.focus({preventScroll:true})
}
function step(n){openWork(visible[(visible.indexOf(active)+n+visible.length)%visible.length])}
function closeLevel(){
 if(modal.classList.contains('reader') && active?.board){
  openWork(active)
  box.querySelector('button.option')?.focus({preventScroll:true})
 }else modal.close()
}
modal.querySelector('.close').onclick=closeLevel
modal.addEventListener('cancel',e=>{
 if(modal.classList.contains('reader') && active?.board){
  e.preventDefault()
  closeLevel()
 }
})
modal.onclick=e=>{if(e.target===modal||e.target===box)closeLevel()}
modal.onkeydown=e=>{
 if(!box.querySelector('.zoom')&&visible.includes(active)&&visible.length>1&&['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();step(e.key==='ArrowRight'?1:-1)
 }
}
if(page==='graphic'){navigate();window.addEventListener('hashchange',navigate)}else render('전체')

// Keep return information on this history entry, including for external prototypes.
document.addEventListener('click',event=>{
 const link=event.target.closest('a.option,a.project,a.category,a.board-link')
 if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.hash && link.pathname===location.pathname)return
 const project=modal.open?active?.id:link.classList.contains('board-link')?new URL(link.href).searchParams.get('work'):null
 history.replaceState({project,y:scrollY},'',location.href)
})
const returning=performance.getEntriesByType('navigation')[0]?.type==='back_forward'?history.state:null
const selected=returning?.project || new URLSearchParams(location.search).get('select') || (page==='uiux' && location.hash==='#dell'?'dell':null)
if(selected){
 const work=visible.find(x=>(x.id||'gtm')===selected && (x.site||x.board))
 if(work)openWork(work)
 const clean=new URL(location.href)
 clean.searchParams.delete('select')
 history.replaceState(history.state,'',clean)
}

if(returning)requestAnimationFrame(()=>window.scrollTo({top:returning.y,behavior:'instant'}))
