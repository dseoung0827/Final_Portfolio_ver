(() => {
  const join = q("#join"),
    cart = q("#cart"),
    form = join.querySelector("form");
  const empty = cart.querySelector(".empty"),
    basket = cart.querySelector(".basket");
  let animation,
    closing = false;
  function slide(out) {
    const start = getComputedStyle(cart).transform;
    animation?.cancel();
    animation = cart.animate(
      [
        { transform: out ? start : "translateX(100%)" },
        { transform: out ? "translateX(100%)" : "translateX(0)" },
      ],
      { duration: out ? 340 : 550, easing: out ? "ease-in" : "cubic-bezier(.22,.7,.22,1)", fill: "both" },
    );
    const current = animation;
    current.onfinish = () => {
      if (out) cart.close();
      current.cancel();
      animation = null;
      closing = false;
    };
  }
  document.querySelectorAll("[data-panel]").forEach(
    (b) =>
      (b.onclick = () => {
        show(false);
        motion?.finish();
        const panel = document.getElementById(b.dataset.panel);
        if (panel === cart) render();
        panel.showModal();
        panel.scrollTop = 0;
        if (panel === cart) slide(false);
      }),
  );
  for (const panel of [cart, join]) {
    function dismiss() {
      if (panel === join) join.close();
      else if (!closing) {
        closing = true;
        slide(true);
      }
    }
    panel.querySelector(".dismiss").onclick = dismiss;
    panel.oncancel = (e) => {
      e.preventDefault();
      dismiss();
    };
    panel.onclick = (e) => {
      const r = panel.getBoundingClientRect();
      if (
        e.target === panel &&
        (e.clientX < r.left || e.clientX >= r.right || e.clientY < r.top || e.clientY >= r.bottom)
      )
        dismiss();
    };
  }
  const fields = [...form.querySelectorAll(".password input")],
    status = form.querySelector("output");
  function reveal(field, on) {
    field.type = on ? "text" : "password";
    const eye = field.nextElementSibling;
    eye.querySelector("img").src = on ? "images/아이콘-비밀번호-보기.png" : "images/아이콘-비밀번호-숨기기.png";
    eye.setAttribute("aria-label", field.getAttribute("aria-label") + (on ? " 숨기기" : " 표시"));
  }
  fields.forEach(
    (field) => (field.nextElementSibling.onclick = () => reveal(field, field.type === "password")),
  );
  form.oninput = () => {
    status.value = "";
    fields[1].setCustomValidity("");
  };
  function reset() {
    form.reset();
    fields[1].setCustomValidity("");
    fields.forEach((field) => reveal(field, false));
    status.value = "";
  }
  join.onclose = reset;
  form.onsubmit = (e) => {
    e.preventDefault();
    if (fields[0].value !== fields[1].value) {
      fields[1].setCustomValidity("비밀번호가 일치하지 않습니다.");
      fields[1].reportValidity();
      return;
    }
    reset();
    status.value = "입력 확인 완료. 포트폴리오 시연용으로 실제 계정은 생성되지 않습니다.";
  };
  form
    .querySelectorAll(".social button")
    .forEach(
      (b) => (b.onclick = () => (status.value = "시연 화면에서는 소셜 회원가입을 지원하지 않습니다.")),
    );
  form.querySelector(".to-login").onclick = () => {
    join.close();
    q("[data-login]").click();
  };
  const key = 'gtm.cart.v1';
  const catalog = new Map(shopProducts.map(p=>[p[0],p]));
  for(const [id,options] of purchaseOptions){
    const base=catalog.get(id);
    options.forEach(([label,cost],i)=>catalog.set(id+':'+i,[id,base[1],base[2].split(' [')[0]+' · '+label,base[3],cost]));
  }
  const money = value => value.toLocaleString('ko-KR')+'원';
  const triggers = document.querySelectorAll('[data-panel="cart"]');
  let quantities = new Map();
  function load() {
    try {
      const entries = JSON.parse(localStorage.getItem(key)||'[]');
      quantities = new Map(entries.filter(([id,n])=>catalog.has(id)&&Number.isSafeInteger(n)&&n>0&&n<=99));
    } catch {}
    badge();
  }
  function badge(){
    const count = [...quantities.values()].reduce((a,b)=>a+b,0);
    triggers.forEach(b=>b.textContent='장바구니'+(count?' ('+count+')':''));
  }
  function change(id,n){
    if(n>0) quantities.set(id,Math.min(n,99));
    else quantities.delete(id);
    saveCart();
  }
  function saveCart(){
    try {localStorage.setItem(key,JSON.stringify([...quantities]))} catch {}
    badge();
  }
  function render(review=false,items=quantities){
    empty.querySelector('.undo-clear')?.remove();
    empty.hidden=items.size>0;
    basket.hidden=!empty.hidden;
    basket.replaceChildren();
    if(basket.hidden)return;
    if(review)basket.innerHTML='<div class="review-title" tabindex="-1"><strong>주문 상품 확인</strong><small>포트폴리오용 미리보기입니다. 실제 주문이나 결제는 진행되지 않습니다.</small></div>';
    let total=0,unknown=0;
    for(const [id,count] of [...items].reverse()){
      const [,,name,,cost]=catalog.get(id);
      const amount=/^[\d,]+원$/.test(cost)?Number(cost.replace(/\D/g,'')):null;
      if(amount===null && review)continue;
      if(amount===null)unknown++;
      else total+=amount*count;
      const row=document.createElement('div');
      row.className='bag-line';
      row.innerHTML=`<img src="${productImages[catalog.get(id)[0]]}" alt="">
        <div><strong>${name}</strong><div class="bag-controls">
        <button aria-label="${name} 수량 줄이기" data-action="minus" ${count===1?'disabled':''}>−</button>
        <span>${count}</span><button aria-label="${name} 수량 늘리기" data-action="plus" ${count===99?'disabled':''}>+</button>
        <button aria-label="${name} 삭제" data-action="remove">삭제</button></div></div>
        <b>${amount===null?'가격 문의':money(amount*count)}</b>`;
      if(review)row.querySelector('.bag-controls').textContent=count+'개';
      row.querySelectorAll('button').forEach(button=>button.onclick=()=>{
        const action=button.dataset.action;
        const index=[...basket.querySelectorAll('.bag-line')].indexOf(row);
        change(id,action==='remove'?0:count+(action==='plus'?1:-1));
        render();
        const lines=basket.querySelectorAll('.bag-line');
        const next=lines[Math.min(index,lines.length-1)];
        (next?.querySelector('[data-action="'+action+'"]:enabled')||next?.querySelector('button:enabled')||empty.querySelector('button')).focus({preventScroll:true});
      });
      basket.append(row);
    }
    basket.insertAdjacentHTML('beforeend',`<div class="total"><strong>상품 합계</strong>${unknown===items.size?'가격 문의':money(total)}</div>
      ${unknown?'<small>가격 문의 상품 '+unknown+'종은 합계와 구매 대상에서 제외됩니다.</small>':''}
      ${review?'<button class="choose back">장바구니로 돌아가기</button>':
        '<div class="cart-actions"><button type="button" class="choose clear-cart" aria-label="초기화 (장바구니 전체 비우기)">초기화</button><button type="button" class="choose continue-shopping">쇼핑 계속하기</button>'+
        (unknown===items.size?'<a class="choose buy" href="inquiry.html">가격 문의하기</a>':'<button class="choose buy">구매하기</button>')+'</div>'}`);
    if(review){
      basket.querySelector('.review-title').focus();
      if(items!==quantities){
        const back=basket.querySelector('.back');
        back.textContent='상품으로 돌아가기';
        back.onclick=()=>cart.querySelector('.dismiss').click();
        return;
      }
      basket.querySelector('.back').onclick=()=>{render();basket.querySelector('.buy').focus()};
      return;
    }
    basket.querySelector('.clear-cart').onclick=()=>{
      const previous=quantities;
      quantities=new Map();
      saveCart();
      render();
      const undo=document.createElement('button');
      undo.type='button';
      undo.className='undo-clear';
      undo.textContent='초기화 되돌리기';
      undo.onclick=()=>{
        quantities=previous;
        saveCart();
        render();
        basket.querySelector('.continue-shopping').focus();
      };
      empty.append(undo);
      cart.scrollTop=0;
      undo.focus();
    };
    basket.querySelector('.continue-shopping').onclick=()=>cart.querySelector('.dismiss').click();
    const buy=basket.querySelector('button.buy');
    if(buy)buy.onclick=()=>render(true);
  }
  document.addEventListener('gtm-order',event=>{
    const {lines,direct}=event.detail;
    if(!lines.length||lines.some(([id,n])=>!catalog.has(id)||!Number.isInteger(n)||n<1||n>99))return;
    if(!direct)for(const [id,n] of lines)change(id,(quantities.get(id)||0)+n);
    triggers[0].click();
    if(direct)render(true,new Map(lines));
    else basket.insertAdjacentHTML('afterbegin','<p class="bag-notice">장바구니에 담았어요. 상품별 최대 수량은 99개입니다.</p>');
  });
  document.addEventListener('click',event=>{
    const button=event.target.closest('button[data-add]');
    if(!button)return;
    const id=Number(button.dataset.add);
    if(!catalog.has(id))return;
    if(purchaseOptions.has(id)){location.assign('product.html?item='+id+'#product-options');return}
    const count=quantities.get(id)||0;
    change(id,count+1);
    triggers[0].click();
    const note=document.createElement('p');
    note.className='bag-notice';
    note.textContent=count>=99?'상품별 최대 수량은 99개입니다.':catalog.get(id)[2]+' 1개를 담았어요.';
    basket.prepend(note);
  });
  empty.querySelector('button').onclick=()=>location.assign('shop.html');
  window.addEventListener('storage',e=>{if(e.key===key||!e.key){load();render()}});
  window.addEventListener('pageshow',()=>{load();render()});
  load();
})();
