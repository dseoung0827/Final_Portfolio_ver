const query=new URLSearchParams(location.search)
const routes=[
 ['uiux','uiux.html','UI / UX Design'],
 ['detail','detail.html','Product Detail Design'],
 ['graphic','graphic.html#design','Graphic Design'],
 ['featured','graphic.html','Graphic Design']
]
const main=document.querySelector('main')
const source=document.querySelector('#source')
const back=document.querySelector('#back')
const detail=query.has('detail')
const id=query.get(detail?'detail':'work')
const kind=detail?'상세페이지':'장표'
const route=routes.find(([key])=>catalog[key].some(x=>x.id===id && x.id && (detail?key==='detail':x.deck)))
if(!route){
 main.textContent=kind+' 정보를 찾을 수 없습니다.'
 source.hidden=true
}else{
 const [key,url,label]=route
 const project=catalog[key].find(x=>x.id===id)
 const deck=detail?project:(project.board||project)
 const fitURL=detail?'presentation.html?detail='+encodeURIComponent(id):project.deck
 document.body.classList.toggle('detail',detail)
 document.title=project.name+' — '+kind
 const destination=new URL(url,location.href)
 if(project.site||project.board){
  destination.searchParams.set('select',id)
  back.dataset.project=id
 }
 back.href=destination.href
 back.textContent='← '+label
 main.setAttribute('aria-label',project.name+' '+kind)
 main.style.setProperty('--width',deck.w+'px')
 const original=query.has('original')
 document.body.classList.toggle('original',original)
 source.href=fitURL+'&original=1'
 if(original){
  source.textContent='화면에 맞추기'
  source.href=fitURL
  source.removeAttribute('target')
  main.onclick=()=>location.assign(fitURL)
 }
 deck.parts.forEach((src,i)=>{
  const img=new Image()
  img.width=deck.w
  img.height=Math.min(2400,deck.h-2400*i)
  img.alt=project.name+' '+kind+' '+(i+1)+'/'+deck.parts.length
  if(i)img.loading='lazy'
  img.src=src
  main.append(img)
 })
}
