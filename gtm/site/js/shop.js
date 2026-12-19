(() => {
  const byIngredient = document.body.classList.contains('ingredients-page');
  const route = byIngredient ? 'ingredients.html' : 'shop.html';
  const categories = byIngredient ? {
    all:['전체','All Products',shopProducts.map(p=>p[0]),''],
    ...ingredientGroups
  } : {
    all:['전체','All Products',shopProducts.map(p=>p[0]),''],
    skin:['스킨케어 / 홈 케어','Skin & Home Care',[661,522,15,662,663,664,525,665,666,667,668,669,670,699,671,672,690,691,692,17,689,693],'skincare '],
    serum:['세럼 / 앰플','Serum & Ampoule',[661,15,668,662,670,17]],
    cream:['크림 / 마스크','Cream & Mask',[522,666,669,662,665,671,672,663,664,525]],
    booster:['스킨부스터','Skin Booster',[...Array.from({length:16},(_,i)=>673+i),698,700,701]],
    cleansing:['클렌징','Cleansing',[690,691,692,693,689]],
    mts:['MTS','Microneedle Therapy System',[700,701,697],'MTS '],
    professional:['전문의','Professional',[695,696,694]]
  };
  const params=new URLSearchParams(location.search);
  const key=Object.hasOwn(categories,params.get('category'))?params.get('category'):'all';
  const [label,title,ids,tagline=title.toLowerCase()+' ']=categories[key];
  const find=id=>shopProducts.find(p=>p[0]===id);
  const el=s=>document.querySelector('#shop '+s);
  document.title=(byIngredient?'성분별 · ':'')+label+' | GTM Cosmetics';
  el('.crumb span').textContent=key==='all'?'':'　/　'+label;
  el('h1').textContent=title;
  el('.shop-title span').textContent='GTM '+tagline+'collection.';
  el('.categories').innerHTML=Object.entries(categories).map(([k,[name]])=>
    '<a href="'+route+(k==='all'?'':'?category='+k)+'" '+(k===key?'aria-current="page"':'')+'>'+name+'</a>').join('');
  const grid=el('.shop-grid'),more=el('#more'),sort=el('#sort');
  let page=1;
  const matchesFilters=createProductFilters(el('#filters'),()=>render());
  const price=p=>Number(p[4].replace(/\D/g,''))||0;
  function content([id,tags,name,sub,cost]){
    return '<div class="shop-photo"><img width="810" height="810" src="'+productImages[id]+'" alt="'+name+'"></div>'+
      '<div class="shop-tags">'+tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'+
      '<h2>'+name+'</h2><p>'+sub+'</p><strong>'+cost+'</strong>';
  }
  function addButton(p) {
    return '<button type="button" class="bag-add" data-add="'+p[0]+'" aria-label="'+p[2]+' 장바구니 담기" aria-haspopup="dialog">'+
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3"/></svg>'+
      '</button>';
  }
  function render(reset=true){
    if(reset)page=1;
    const items=ids.filter(matchesFilters).map(find);
    if(sort.value==='name')items.sort((a,b)=>a[2].localeCompare(b[2]));
    if(['low','high'].includes(sort.value))items.sort((a,b)=>!price(a)||!price(b)?Number(!!price(b))-Number(!!price(a)):(price(a)-price(b))*(sort.value==='low'?1:-1));
    el('#product-count').textContent=items.length+' PRODUCTS';
    grid.innerHTML=items.slice(0,page*16).map(p=>'<article><button type="button" data-id="'+p[0]+'" aria-label="'+p[2]+' 보기">'+content(p)+'</button>'+addButton(p)+'</article>').join('')||'<p class="no-result">일치하는 제품이 없습니다. 필터를 초기화해 주세요.</p>';
    more.hidden=items.length<=page*16;
    more.textContent='더보기 '+page+'/'+Math.ceil(items.length/16);
  }
  sort.onchange=()=>render();
  more.onclick=()=>{page++;render(false);grid.querySelectorAll('[data-id]')[(page-1)*16].focus({preventScroll:true})};
  const selected=find(+params.get('item'));
  if(selected){location.replace('product.html?item='+selected[0]);return}
  render(false);
  grid.onclick=e=>{
    const item=e.target.closest('[data-id]');
    if(item)location.assign('product.html?item='+item.dataset.id);
  };
})();

// Let the page become visible before running a linked demonstration.
if(location.hash==='#filters'){
  const button=document.getElementById('filters');
  history.replaceState(null,'',location.pathname+location.search);
  let touched=false;
  const cancelDemo=()=>{touched=true};
  window.addEventListener('pointerdown',cancelDemo,{once:true});
  window.addEventListener('keydown',cancelDemo,{once:true});
  async function startDemo(){
    if(document.hidden){
      document.addEventListener('visibilitychange',startDemo,{once:true});
      return;
    }
    if(touched)return;
    button.scrollIntoView({block:'center'});
    const images=[...document.querySelectorAll('.shop-grid img')];
    await Promise.race([
      Promise.allSettled([document.fonts.ready,...images.map(img=>img.decode?.())]),
      new Promise(resolve=>setTimeout(resolve,1500))
    ]);
    requestAnimationFrame(()=>setTimeout(()=>{
      if(document.hidden)return startDemo();
      if(!touched && !document.querySelector('dialog[open]'))button.click();
      window.removeEventListener('pointerdown',cancelDemo);
      window.removeEventListener('keydown',cancelDemo);
    },850));
  }
  if(document.readyState==='complete')startDemo();
  else window.addEventListener('load',startDemo,{once:true});
}
