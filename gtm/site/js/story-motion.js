(() => {
  const story = document.querySelector('.brand-content');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!story || reduced.matches || !window.IntersectionObserver || !story.animate) return;

  // Start each entrance once. Content remains visible without JS or on direct anchor visits.
  const observer = new IntersectionObserver(entries => {
    let index = 0;
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reduced.matches || target.matches(':target, :focus-within') ||
          target.closest(':target') || target.getBoundingClientRect().bottom < 100) continue;
      const photo = target.matches('img');
      const frames = photo
        ? [{clipPath:'inset(0 0 12% 0)',opacity:.45},{clipPath:'inset(0)',opacity:1}]
        : [{transform:'translateY(20px)',opacity:0},{transform:'translateY(0)',opacity:1}];
      const animation = target.animate(frames, {
        duration:photo ? 850 : 620, delay:Math.min(index++, 3)*80,
        easing:'cubic-bezier(.2,.75,.25,1)', fill:'backwards'
      });
      animation.id = 'story-enter';
    }
  }, {rootMargin:'0px 0px -28px 0px'});
  story.querySelectorAll([
    '#texture', '.materials>div', '.promise>*', '.values .chapter',
    '.values>div+div>div', '.brand-lead>div', '#lifestyle', '.brand-contact'
  ].join(',')).forEach(el => observer.observe(el));
  function finish(el) {
    el.getAnimations().filter(a => a.id === 'story-enter').forEach(a => a.finish());
  }
  story.addEventListener('focusin', e => {
    for (let el=e.target; el!==story; el=el.parentElement) finish(el);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      observer.disconnect();
      story.getAnimations({subtree:true}).filter(a => a.id === 'story-enter').forEach(a => a.finish());
    }
  });
})();
