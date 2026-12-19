(() => {
  const heading = document.querySelector('#shop .shop-title, #solution .cover .row');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!heading || !heading.animate || reduced.matches) return;

  const parts = [...heading.querySelectorAll('h1, p')];
  let inView = true;
  let pending = true;
  let animations = [];
  function reveal() {
    if (!pending || !inView || document.hidden || reduced.matches) return;
    pending = false;
    animations.forEach(animation => animation.cancel());
    animations = parts.map((part, i) => part.animate(
      [{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],
      {duration:620,delay:i*110,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'}
    ));
    animations.forEach(animation => animation.pause());
    const current = animations;
    Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,350))])
      .then(()=>{if (current === animations) current.forEach(animation=>animation.play())});
  }
  if ('IntersectionObserver' in window) {
    inView = false;
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      reveal();
    }).observe(heading);
  }
  document.addEventListener('visibilitychange',reveal);
  window.addEventListener('pageshow',event=>{
    if (event.persisted) pending = true;
    reveal();
  });
  reveal();
})();
