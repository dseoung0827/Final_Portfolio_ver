(() => {
  const list = document.querySelector('#fp-list');
  const button = document.querySelector('.fp-head button');
  const cards = Array.from(list.children);
  cards.slice(3).forEach(card => card.classList.add('fp-bold'));
  let timer, animation, start;
  const counter = document.querySelector('.fp-count');
  function syncPage() {
    const perPage = Math.round(list.clientWidth / list.firstElementChild.getBoundingClientRect().width);
    const total = Math.ceil(cards.length / perPage);
    const page = Math.floor(cards.indexOf(list.firstElementChild) / perPage) + 1;
    counter.textContent = [page, total].map(n => String(n).padStart(2, '0')).join(' / ');
    counter.setAttribute('aria-label', '대표 제품 전체 ' + total + '페이지 중 ' + page + '페이지');
  }
  syncPage();
  window.addEventListener('resize', syncPage);
  function schedule() {
    clearInterval(timer);
    if (document.hidden || list.matches(':focus-within') ||
        (matchMedia('(hover:hover)').matches && list.querySelector('.fp-photo:hover'))) return;
    timer = setInterval(() => slide(1), 4000);
  }
  function slide(direction) {
    if (animation) return;
    const step = list.children[1].getBoundingClientRect().left -
                 list.children[0].getBoundingClientRect().left;
    const count = Math.round(list.clientWidth / step);
    const forward = direction > 0;
    function rotate() {
      for (let i = 0; i < count; i++) {
        if (forward) list.append(list.firstElementChild);
        else list.prepend(list.lastElementChild);
      }
    }
    if (!forward) rotate();
    const frames = [{transform:'translateX(0)'}, {transform:'translateX(-' + step * count + 'px)'}];
    animation = list.animate(forward ? frames : frames.reverse(), {
      duration: 850,
      easing: 'cubic-bezier(.45,0,.2,1)', fill:'forwards'
    });
    animation.onfinish = () => {
      if (forward) rotate();
      animation.cancel();
      animation = null;
      syncPage();
    };
  }
  function manual(direction) {
    slide(direction);
    schedule();
  }
  button.onclick = () => location.assign('shop.html');
  let tapped;
  cards.forEach((card,i)=>{
    const photo = card.querySelector('.fp-photo');
    photo.addEventListener('pointerenter', schedule);
    photo.addEventListener('pointerleave', schedule);
    card.tabIndex=0;
    card.setAttribute('role','link');
    card.setAttribute('aria-label',card.querySelector('h3').textContent+' 제품 보기');
    card.addEventListener('keydown',e=>{
      if(e.key==='Enter') location.assign('product.html?item='+[661,522,663,666,667,681][i]);
    });
    card.dataset.item=[661,522,663,666,667,681][i];
  });
  list.addEventListener('focusin', schedule);
  list.addEventListener('focusout', () => queueMicrotask(schedule));
  list.onkeydown = event => {
    if (['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      manual(event.key === 'ArrowRight' ? 1 : -1);
    }
  };
  list.ondragstart = () => false;
  list.onpointerdown = event => {
    tapped = event.target.closest('article');
    list.setPointerCapture(event.pointerId);
    start = event.clientX;
    clearInterval(timer);
  };
  list.onpointerup = event => {
    const delta = event.clientX - start;
    if (tapped && Math.abs(delta)<9 && event.button===0) location.assign('product.html?item='+tapped.dataset.item);
    if (Math.abs(delta) > 40) slide(delta < 0 ? 1 : -1);
    schedule();
  };
  list.onpointercancel = schedule;
  document.addEventListener('visibilitychange', schedule);
  schedule();
})();
