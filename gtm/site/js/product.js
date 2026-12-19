(()=>{
 const root=document.querySelector('#purchase'), $=s=>root.querySelector(s);
 const products=new Map(shopProducts.map(p=>[p[0],p]));
 const item=products.get(Number(new URLSearchParams(location.search).get('item')||661));
 if(!item){root.innerHTML='<p>상품을 찾을 수 없습니다. <a href="shop.html">제품 목록으로 돌아가기</a></p>';return}
 const [id,tags,name,sub,cost]=item;
 document.title=name+' | GTM Cosmetics';
 const options=purchaseOptions.get(id);
 let optionIndex=0;
 const price=k=>Number((k===id&&options?options[optionIndex][1]:products.get(k)[4]).replace(/\D/g,''))||0;
 const money=v=>v.toLocaleString('ko-KR')+'원';
 const main=k=>galleryFiles[k][0]||productImages[k];
 const files=galleryFiles[id],cover=main(id);
 const photos=id===661?files.slice(1):files.length>1?files:[];
 const family=[[661,663,522,662,15],[664,525,665],[668,669,666,670],[671,672,17],[690,691,692,693,689],[685,686,687],[700,701,697],[699,695,667],[673,674,675],[676,677,678],[679,680,681],[682,683,684],[694,696,688,698]];
 const related=(family.find(g=>g.includes(id))||[]).filter(k=>k!==id&&k!==667&&!!price(k)===!!price(id)).slice(0,2);
 const short=k=>({663:'PDRÉNZA MASK',522:'PDRÉNZA CREAM',661:'PDRÉNZA SERUM'}[k]||products.get(k)[2]);
 const selected=new Map([[id,1]]);
 const specs=id===661?'PDRN X NMN X PEARL TOMATO®<br>피부 컨디션을 깨우는 첫 순간, 인텐시브 리쥬비네이션 세럼':sub+'<br>'+tags.join(' · ');
 const ask='<a class="solid" href="inquiry.html">가격 문의하기</a>';
 root.innerHTML=`
 <nav class="path" aria-label="현재 위치"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / ${name}</nav>
 <section class="purchase-top">
  <div class="gallery">
    <div class="photo"><img src="${cover}" alt="${name} 대표 이미지" fetchpriority="high"></div>
    <div class="thumbs">${photos.map((src,i)=>`<button type="button" aria-label="${name} 사진 ${i+1}" aria-pressed="${src===cover}"><img src="${src}" alt=""></button>`).join('')}</div>
  </div>
  <div class="summary">
   <h1>${name}</h1><strong class="amount">${cost}</strong>
   <p class="specs">${specs}</p>
   ${id===661?'<div class="meta reward"><b>적립</b><strong>395 리뷰 적립금 적립예정</strong></div>':''}
   <div class="meta delivery"><b>배송</b><span>택배 · 기본 무료<br>10,000원 이상 구매 시 무료배송</span></div>
   ${options?`<label class="option-field" id="product-options"><b>구매 옵션</b><select>${options.map(([label,cost],i)=>`<option value="${i}">${label}　·　${cost}</option>`).join("")}</select></label>`:""}
   ${related.length?`<div class="meta extra"><b>${price(id)?'추가 상품':'관련 상품'}</b><div>${related.map(k=>{
     const inner=`<img src="${main(k)}" alt=""><strong>${short(k)}</strong><span>${products.get(k)[4]}</span>`;
     return price(id)?`<button type="button" data-extra="${k}" aria-pressed="false" aria-label="${short(k)} 추가">${inner}</button>`:`<a href="product.html?item=${k}">${inner}</a>`
   }).join('')}</div></div>`:''}
   ${price(id)?`<div class="qty"><b>수량</b><div class="lines"></div></div><div class="sum" aria-live="polite"></div>
    <div class="purchase-actions"><button class="solid" data-order="now">구매하기</button><button data-order="bag">장바구니</button></div>`:`<div class="purchase-actions">${ask}</div>`}
  </div>
 </section>
 <div class="info-tabs" role="tablist" aria-label="상품 정보">${['상세정보','리뷰(0)','Q&A(0)'].map((v,i)=>`<button id="tab-${i}" role="tab" aria-selected="${i===0}" aria-controls="info-${i}">${v}</button>`).join('')}</div>
 <section id="info-0" role="tabpanel" aria-labelledby="tab-0" class="detail-sheet"></section>
 <section role="tabpanel" id="info-1" aria-labelledby="tab-1" hidden>아직 등록된 리뷰가 없습니다.</section>
 <section role="tabpanel" id="info-2" aria-labelledby="tab-2" hidden>아직 등록된 문의가 없습니다.<a href="inquiry.html">1:1 문의하기 →</a></section>`;
 const thumbs=root.querySelectorAll('.thumbs button');
 thumbs.forEach((btn,i)=>btn.onclick=()=>{
   const restore=id===661&&btn.getAttribute('aria-pressed')==='true';
   $('.photo img').src=restore?cover:photos[i];
   $('.photo img').alt=restore?name:btn.getAttribute('aria-label');
   thumbs.forEach(b=>b.setAttribute('aria-pressed',!restore&&b===btn));
 });
 const tabs=[...root.querySelectorAll('[role=tab]')];
 tabs.forEach((btn,i)=>{
   btn.onclick=()=>tabs.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);$('#info-'+j).hidden=i!==j});
   btn.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){const b=tabs[(i+(e.key==='ArrowLeft'?2:1))%3];b.focus();b.click()}};
 });
 if(options){
   const select=$('.option-field select');
   function choose(){
     optionIndex=Number(select.value);
     $('.amount').textContent=options[optionIndex][1];
     if(price(id)){
       if(id===667)thumbs[optionIndex===0?1:0]?.click();
       update();
     }else $('.purchase-actions a').href='inquiry.html?item='+id+'&option='+optionIndex;
   }
   const requested=new URLSearchParams(location.search).get('option');
   if(requested==='0'||requested==='1')select.value=requested;
   select.onchange=choose;
   choose();
 }
 if(!price(id))return;
 function update(){
   let count=0,total=0;
   $('.lines').innerHTML=[...selected].map(([k,n])=>{
    count+=n;total+=price(k)*n;
    return `<div class="unit" data-key="${k}">${selected.size>1?`<div>${short(k)}${k===id?'':`<button data-step="0" aria-label="${short(k)} 취소">×</button>`}</div>`:''}
     <span><button data-step="-1" aria-label="${short(k)} ${k!==id && n===1?'추가 상품 삭제':'수량 감소'}" ${k===id && n<=1?'disabled':''}>−</button>${n}<button data-step="1" aria-label="${short(k)} 수량 증가" ${n>=99?'disabled':''}>+</button></span>
     <span>${money(price(k)*n)}</span></div>`
   }).join('');
   $('.sum').innerHTML=`총 상품금액(${count}개)<strong>${money(total)}</strong>`;
   root.querySelectorAll('[data-extra]').forEach(b=>b.setAttribute('aria-pressed',selected.has(+b.dataset.extra)));
 }
 update();
 $('.summary').onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   const {extra,step,order}=b.dataset;
   if(extra){if(selected.has(+extra))selected.delete(+extra);else selected.set(+extra,1);update()}
   if(step){
    const k=+b.closest('.unit').dataset.key;
    const next=selected.get(k)+Number(step);
    if(k!==id && (step==='0' || next===0))selected.delete(k);
    else if(next>=1 && next<=99)selected.set(k,next);
    update();
    const row=$('[data-key="'+k+'"]');
    (row?.querySelector('[data-step="'+step+'"]:enabled')||row?.querySelector('button[data-step]:enabled')||$('[data-extra="'+k+'"]'))?.focus({preventScroll:true});
   }
   if(order)document.dispatchEvent(new CustomEvent('gtm-order',{detail:{lines:[...selected].map(([k,n])=>[k===id&&options?id+':'+optionIndex:k,n]),direct:order==='now'}}));
 };
})();
