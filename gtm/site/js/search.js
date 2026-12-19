(() => {
  const panel = document.querySelector("#product-search");
  const input = panel.querySelector("input");
  const list = panel.querySelector(".terms");
  const heading = panel.querySelector("h2");
  const popular = ["피디렌자 세트", "피디렌자 세럼", "피디렌자 크림", "멜라 듀얼 크림", "멜라셀 NMN"];
  const koNames={
661:'피디렌자 세럼',522:'피디렌자 크림',15:'콜라겐 세럼',662:'피디렌자 세트',663:'피디렌자 크리스탈 마스크',
664:'비타케이 NMN 더 프리미엄 마스크',525:'비타케이 리페어 마스크',665:'비타케이 리페어 크림',666:'멜라 듀얼 크림',667:'스노우필 라하샷',668:'펩티큘 앰플',669:'펩티큘 골드 크림',670:'액티브 프로텍션 선세럼',671:'밸런스 모이스처 크림 150ml',672:'밸런스 모이스처 크림 500ml',17:'밸런스 컨트롤 세럼',
673:'엑소샤인 NMN 더 프리미엄',674:'엑소스칼프 NMN 더 프리미엄',675:'엑소멜라 NMN 더 프리미엄',676:'엑소샤인',677:'엑소스칼프',678:'엑소멜라',679:'골드셀 8% NMN 더 프리미엄',680:'골드셀 플러스 NMN 더 프리미엄',681:'골드셀 플러스 더 프리미엄',682:'멜라셀 플러스 NMN 더 프리미엄',683:'멜라셀 플러스 더 프리미엄',684:'멜라셀 더 프리미엄',685:'슬림라인 유어 NMN 더 프리미엄',686:'슬림라인 레몬',687:'슬림라인 레드',688:'릴리샷',698:'스칼프 랩',699:'티톡스 필',700:'멜라셀 디큐샷',701:'릴리 디큐샷',697:'디큐 핀 메조 니들 64',695:'리쥬아이 리바이탈라이징 부스터',696:'모노필 위드 리도카인',694:'디큐필 프리미엄',690:'밸런스 클렌징 젤 150ml',691:'밸런스 클렌징 젤 500ml',692:'밀크 클렌징 500ml',693:'알로에 수딩 젤 500ml',689:'클렌징 젤 500ml'
  };
  const clean=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').normalize('NFC')
    .replace(/[^a-z0-9가-힣+]/g,'').replace(/피디렌자|피드렌자/g,'pdrenza').replace(/스노우필|스노필/g,'snowpeel')
    .replace(/세럼/g,'serum').replace(/크림/g,'cream').replace(/마스크/g,'mask').replace(/앰플/g,'ampoule')
    .replace(/라하샷/g,'lhashot').replace(/엑소좀|엑소솜|exosomes/g,'exosome').replace(/비타케이|비타k/g,'vitak')
    .replace(/엔엠엔/g,'nmn').replace(/디큐/g,'dq').replace(/플러스/g,'+').replace(/세트|셋트|sets/g,'set')
    .replace(/단품|singleitem/g,'single').replace(/외박스|외부박스/g,'outerbox').replace(/내박스|내부박스/g,'innerbox');
  let index;
  function render(){
    const raw=input.value.trim(), term=clean(raw);
    list.replaceChildren();
    list.classList.toggle('matches',!!raw);
    if(!raw){
      heading.textContent='인기 검색어';
      for(const name of popular){
        const button=document.createElement('button');
        button.textContent=name;
        button.onclick=()=>{input.value=name;render();input.focus()};
        list.append(button);
      }
      return;
    }
    index ||= shopProducts.map(([id,tags,name,sub,cost])=>{
      const ko=koNames[id]||name,en=name.split(' [')[0],options=purchaseOptions.get(id)||[];
      const groups=Object.values(ingredientGroups).filter(g=>g[2].includes(id)).flatMap(g=>g.slice(0,2));
      const names=[ko,en,...(id===663?['피디렌자 마스크','pdrenza mask']:[])].map(clean);
      const fields=[...names,...[sub,...tags,...groups,...options.map(o=>o[0])].map(clean)];
      return {id,ko,en,cost,options,names,fields};
    });
    const parts=raw.split(/\s+|(?<=[가-힣])(?=[a-zA-Z])|(?<=[a-zA-Z])(?=[가-힣])/).map(clean).filter(Boolean);
    const exact=index.filter(p=>p.names.includes(term));
    const results=[];
    for(const product of exact.length?exact:index){
      const {names,fields,options}=product;
      const option=options.findIndex(([label])=>term.includes(clean(label)));
      const base=option<0?term:term.replace(clean(options[option][0]),'');
      const match=q=>fields.some(f=>f.includes(q));
      if(!term||!(match(term)||(option>=0&&match(base))||(parts.length&&parts.every(match))))continue;
      const score=names.includes(base)?0:names.some(n=>n.startsWith(base))?1:names.some(n=>n.includes(base))?2:3;
      results.push({...product,option,score});
    }
    heading.textContent='검색 결과 '+results.length+'개';
    for(const {id,ko,en,cost,options,option} of results.sort((a,b)=>a.score-b.score)){
      const link=document.createElement('a');
      link.href='product.html?item='+id+(option<0?'':'&option='+option);
      link.innerHTML='<img alt="" loading="lazy"><strong></strong><small></small><span></span>';
      const [photo,title,english,price]=link.children;
      photo.src=productImages[id];
      title.textContent=ko+(option<0?'':' · '+options[option][0]);
      english.textContent=en;
      price.textContent=option<0?cost:options[option][1];
      list.append(link);
    }
    if(!results.length)list.append('일치하는 제품이 없습니다.');
  }
  input.oninput = render;
  panel.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    render();
  };
  let animation,
    closing = false;
  function slide(out) {
    const from = getComputedStyle(panel).transform;
    animation?.cancel();
    const outside = "translateX(100%)";
    animation = panel.animate(
      [{ transform: out ? from : outside }, { transform: out ? outside : "translateX(0)" }],
      { duration: out ? 340 : 550, easing: out ? "ease-in" : "cubic-bezier(.22,.7,.22,1)", fill: "both" },
    );
    const active = animation;
    active.onfinish = () => {
      if (out) panel.close();
      active.cancel();
      animation = null;
      closing = false;
    };
  }
  document.querySelector('[aria-controls="product-search"]').onclick = () => {
    show(false);
    motion?.finish();
    input.value = "";
    render();
    panel.showModal(); input.focus();
    panel.scrollTop = 0;
    slide(false);
  };
  function closeSearch() {
    if (!closing) {
      closing = true;
      slide(true);
    }
  }
  panel.oncancel = (e) => {
    e.preventDefault();
    closeSearch();
  };
  panel.querySelector(".search-close").onclick = closeSearch;
  panel.onclick = (e) => {
    if (e.target === panel && e.clientX < panel.getBoundingClientRect().left) closeSearch();
  };
})();
