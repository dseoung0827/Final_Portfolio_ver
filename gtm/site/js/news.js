(() => {
  const sources=[
  {
    "id": "172891314",
    "url": "https://www.gtmcosmetics.com/68/?bmode=view&idx=172891314&q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&t=board",
    "imgs": [
      "a9866eb0ebb07.jpeg",
      "c8ecb24482d12.jpeg",
      "00830cca3e5d6.jpeg"
    ]
  },
  {
    "id": "172891271",
    "url": "https://www.gtmcosmetics.com/68/?bmode=view&idx=172891271&q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&t=board",
    "imgs": [
      "6899ca25341d6.jpeg",
      "afdf5ad4827fe.jpeg",
      "c1f10e5a4cd3b.jpeg"
    ]
  },
  {
    "id": "171683716",
    "url": "https://www.gtmcosmetics.com/68/?bmode=view&idx=171683716&q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&t=board",
    "imgs": []
  },
  {
    "id": "171683661",
    "url": "https://www.gtmcosmetics.com/68/?bmode=view&idx=171683661&q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&t=board",
    "imgs": [
      "2f691f2e75595.png",
      "fc43cf5ec0bb4.png",
      "d1462c7092ba6.png"
    ]
  },
  {
    "id": "171683633",
    "url": "https://www.gtmcosmetics.com/68/?bmode=view&idx=171683633&q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&t=board",
    "imgs": [
      "e5708a824b60e.png",
      "839a4a7cbf673.png",
      "ae9e122138973.png"
    ]
  },
  {
    "id": "171683598",
    "url": "https://www.gtmcosmetics.com/68/?bmode=view&idx=171683598&q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&t=board",
    "imgs": [
      "967a6be161216.png",
      "84c300e8f0704.png",
      "85f043bd3fa40.png"
    ]
  }
];
  const posts = [
    ['베트남 코스모뷰티 전시 현장','2026.08.05','2026년 7월, 씨메드가 베트남 코스모뷰티 전시회에 참가했습니다. 현장에서 만난 방문객들과 부스의 모습을 사진으로 소개합니다.'],
    ['씨메드, INTERCHAM 전시회 참가','2026.08.05','씨메드가 INTERCHAM 전시회에 참가했습니다. 이번 전시 현장을 담은 사진을 공개합니다.'],
    ['피부 과학으로 넓혀가는 씨메드의 K-뷰티','2026.06.08','위이코노미가 피부 과학을 중심으로 사업을 넓혀가는 씨메드를 조명했습니다. 화장품과 메디컬 뷰티를 아우르는 씨메드의 이야기를 공식 게시글에서 만나보세요.'],
    ['2026 코스모뷰티 전시 현장','2026.06.08','지난 5월, 씨메드가 코스모뷰티에 참가했습니다. 전시 기간 동안 촬영한 현장 사진을 모았습니다.'],
    ['베트남 하노이에서 열린 뷰티 케어 전시회','2026.06.08','2026년 4월, 씨메드가 베트남 하노이에서 열린 BEAUTY CARE HANOI에 참가했습니다. 현장의 모습을 사진으로 전합니다.'],
    ['3월 전시 소식 · KMES 참가 현장','2026.06.08','씨메드가 2026년 3월 전시회 참가 사진을 공개했습니다. 전체 사진은 GTM 공식 게시글에서 확인할 수 있습니다.']
  ].map(([title,date,text],i)=>({...sources[i],title,date,text,type:i===2?'언론 보도':'전시 소식'}));
  const root=document.getElementById('news');
  const params=new URLSearchParams(location.search);
  const active=posts.findIndex(p=>p.id===params.get('id'));
  const url=p=>'news.html?id='+p.id;
  const arrow='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>';
  const meta=p=>`<div class="news-meta"><span>${p.type}</span><time datetime="${p.date.replaceAll('.','-')}">${p.date}</time></div>`;
  const src=file=>'https://cdn.imweb.me/upload/S20210929830f678ab3e67/'+file;
  function media(p){
    const press=p.type==='언론 보도';
    const fallback=press?'images/experience/스킨케어-03-피디렌자-세럼과크림.png':'images/브랜드-전시회-부스.png';
    return `<figure class="news-photo"><img src="${fallback}" alt="${press?'GTM 제품 이미지':'씨메드 전시 부스 자료 사진'}"><figcaption>${press?'GTM 제품 이미지':'씨메드 전시 자료 사진'}</figcaption></figure>`;
  
  }
  if(active===-1){
    const lead=posts[0];
    root.innerHTML=`<a class="news-lead" href="${url(lead)}">${media(lead)}<div>${meta(lead)}<h2>${lead.title}</h2><p>${lead.text}</p><span class="read-story">자세히 보기 ${arrow}</span></div></a>
    <div class="news-controls"><div role="group" aria-label="뉴스 분류">${['전체','전시 소식','언론 보도'].map((s,i)=>`<button aria-pressed="${i===0}">${s}</button>`).join('')}</div>
    <label><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="뉴스 제목 검색" placeholder="제목 검색"></label></div>
    <div class="news-list" aria-live="polite"></div>`;
    const search=root.querySelector('input'),buttons=root.querySelectorAll('button');
    let category='전체';
    function render(){
      const items=posts.filter(p=>(category==='전체'||p.type===category)&&p.title.toLowerCase().includes(search.value.trim().toLowerCase()));
      root.querySelector('.news-list').innerHTML=items.map(p=>`<a href="${url(p)}"><span>${p.type}</span><strong>${p.title}</strong><time>${p.date}</time>${arrow}</a>`).join('')||'<p>검색 결과가 없습니다. 다른 제목이나 분류를 선택해 주세요.</p>';
    }
    buttons.forEach(btn=>btn.onclick=()=>{category=btn.textContent;buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));render()});
    search.oninput=render;
    render();
  }else{
    const p=posts[active];
    document.title=p.title+' | GTM 뉴스';
    const adjacent=(item,label)=>item?`<a href="${url(item)}"><span>${label}</span>${item.title}${arrow}</a>`:'';
    root.innerHTML=`<article class="news-story"><header>${meta(p)}<h2>${p.title}</h2></header>
      <div class="news-copy"><p>${p.text}</p>${media(p)}
      ${p.type==='전시 소식'?`<div class="news-gallery"></div>`:''}
      <a class="original" href="${p.url}" target="_blank" rel="noopener noreferrer">GTM 공식 게시글 보기 ↗</a></div></article>
      <nav class="news-neighbors" aria-label="다른 게시글">${adjacent(posts[active-1],'다음 글')}${adjacent(posts[active+1],'이전 글')}</nav>
      <a class="news-back" href="news.html">목록으로</a>`;
  }

  const article = posts[Math.max(0,active)];
  if(article.type==='전시 소식'){
    window.addEventListener('load',()=>{
      const figure=root.querySelector('.news-photo');
      const photos=article.imgs.slice(0,active===-1?1:3).map((file,i)=>{
        const image=new Image();
        image.alt=article.title+' 사진 '+(i+1);
        image.referrerPolicy='no-referrer';
        image.src=src(file);
        return image;
      });
      photos[0].decode().then(()=>figure.replaceChildren(photos[0])).catch(()=>{});
      if(active!==-1) Promise.all(photos.slice(1).map(img=>img.decode().then(()=>img).catch(()=>null)))
        .then(images=>root.querySelector('.news-gallery').replaceChildren(...images.filter(Boolean)));
    },{once:true});
  }
})();
