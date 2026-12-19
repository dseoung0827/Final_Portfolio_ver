(() => {
  const controls = document.querySelector('.page-jump');
  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const top = button.dataset.edge === 'top' ? 0 : document.scrollingElement.scrollHeight;
    window.scrollTo({top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
})();

// Show the portfolio shortcut only in a preview tab launched from GTM's project card.
(() => {
  const key = 'gtm-portfolio-preview';
  const entry = new URLSearchParams(location.search).get('portfolio') === 'gtm';
  let preview = entry;
  try {
    if (entry) sessionStorage.setItem(key, '1');
    preview = preview || sessionStorage.getItem(key) === '1';
  } catch {}
  if (!preview) return;
  const back = document.createElement('a');
  back.href = '../../html/uiux.html?select=gtm';
  back.textContent = '← GTM 선택창';
  back.setAttribute('aria-label','GTM COSMETICS 작품 선택창으로 돌아가기');
  back.style.cssText = 'position:fixed;left:clamp(12px,2vw,32px);bottom:calc(18px + env(safe-area-inset-bottom));z-index:30;display:inline-flex;align-items:center;height:42px;padding:0 15px;background:#191919ed;color:white;border:1px solid #fff5;border-radius:24px;font:600 13px/1 sans-serif;white-space:nowrap;text-decoration:none;box-shadow:0 3px 12px #0002';
  back.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const from = document.referrer && new URL(document.referrer);
    if(from && from.origin===location.origin && from.pathname===back.pathname && history.length>1) history.back();
    else location.replace(back.href);
  });
  document.body.append(back);
})();
