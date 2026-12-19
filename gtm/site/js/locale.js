(() => {
  const box = document.querySelector('.gtm-footer .locale');
  const [trigger, list] = box.children;
  let timer;
  function show(open) {
    clearTimeout(timer);
    list.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }
  box.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') show(true);
  });
  box.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') timer = setTimeout(() => show(false), 150);
  });
  trigger.onclick = () => show(list.hidden);
  list.onclick = e => {
    const choice = e.target.closest('button');
    if (!choice) return;
    for (const item of list.children) item.setAttribute('aria-pressed', String(item === choice));
    trigger.textContent = choice.textContent;
    show(false);
    trigger.focus({preventScroll:true});
  };
  box.onkeydown = e => {
    if (e.key === 'Escape') {
      show(false);
      trigger.focus();
    } else if (['ArrowDown','ArrowUp'].includes(e.key)) {
      e.preventDefault();
      show(true);
      const next = e.key === 'ArrowDown';
      (next ? e.target.nextElementSibling?.closest('button') || list.firstElementChild :
        e.target.previousElementSibling || list.lastElementChild).focus();
    }
  };
  box.onfocusout = e => { if (!box.contains(e.relatedTarget)) show(false); };
  document.addEventListener('pointerdown', e => { if (!box.contains(e.target)) show(false); });
})();
