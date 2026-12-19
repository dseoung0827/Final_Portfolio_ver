(() => {
  const viewer = document.querySelector('.record-view');
  if (viewer) {
    document.querySelectorAll('.record').forEach(button => {
      button.addEventListener('click', () => {
        const image = button.querySelector('img').cloneNode(true);
        image.loading = 'eager';
        viewer.querySelector('div').replaceChildren(image);
        viewer.querySelector('h3').textContent = button.textContent.trim();
        viewer.showModal();
      });
    });
    viewer.querySelector('button').onclick = () => viewer.close();
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }
  document.querySelectorAll('.gallery').forEach(gallery => {
    const reel = gallery.querySelector('.reel');
    const controls = gallery.querySelectorAll('.arrows button');
    controls.forEach((button,index) => button.onclick = () => {
      const step = reel.children[1].offsetLeft - reel.children[0].offsetLeft;
      const max = reel.scrollWidth - reel.clientWidth;
      const pos = reel.scrollLeft;
      const left = index ? (pos >= max-2 ? 0 : pos + step) : (pos <= 2 ? max : pos - step);
      reel.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
    });
  });
})();
