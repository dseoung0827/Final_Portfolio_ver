(() => {
  const hero = document.querySelector(".hero"),
    scenes = [...hero.querySelectorAll(".scene")],
    dots = [...hero.querySelectorAll(".pager button")];
  let index = 0,
    start,
    fade;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const play = hero.querySelector(".hero-play");
  const track = hero.querySelector(".hero-track i");
  let paused = reduced.matches;
  const progress = track.animate(
    [{transform:"scaleX(0)"},{transform:"scaleX(1)"}],
    {duration:5000,fill:"both"}
  );
  progress.onfinish = () => select(index + 1);
  function syncPlayback() {
    play.classList.toggle("paused",paused);
    play.setAttribute("aria-label",paused ? "자동 재생 시작" : "자동 재생 일시 정지");
    if (paused || document.hidden) progress.pause();
    else progress.play();
  }
  play.onclick = () => { paused = !paused; syncPlayback(); };
  document.addEventListener("visibilitychange",syncPlayback);
  reduced.addEventListener("change",() => {
    paused = reduced.matches;
    resetDrift();
    syncPlayback();
  });
  syncPlayback();

  function resetDrift() {
    hero.style.removeProperty("--drift-x");
    hero.style.removeProperty("--drift-y");
  }
  hero.addEventListener("pointermove", e => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const box = hero.getBoundingClientRect();
    hero.style.setProperty("--drift-x", (0.5 - (e.clientX-box.left)/box.width)*0.95+"%");
    hero.style.setProperty("--drift-y", (0.5 - (e.clientY-box.top)/box.height)*1.6+"%");
  });
  hero.addEventListener("pointerleave",resetDrift);

  function select(n) {
    progress.currentTime = 0;
    syncPlayback();
    const next = (n + scenes.length) % scenes.length;
    if (index === next) return;
    const old = scenes[index],
      target = scenes[next];
    fade?.cancel();
    for (const scene of scenes) {
      scene.inert = scene !== target;
      scene.classList.toggle("current", scene === target);
      scene.classList.toggle("outgoing", scene === old);
    }
    const active = (fade = target.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: reduced.matches ? 0 : 750,
      easing: "ease-in-out",
    }));
    active.onfinish = () => {
      if (fade !== active) return;
      old.classList.remove("outgoing");
      fade = null;
    };
    index = next;
    hero.dataset.index = index;
    document.body.classList.toggle("light", index !== 1);
    dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === index)));
    hero.querySelector(".count").textContent = "0" + (index + 1) + " / 03";
  }
  dots.forEach((dot, i) => (dot.onclick = () => select(i)));
  hero.querySelector(".prev").onclick = () => select(index - 1);
  hero.querySelector(".next").onclick = () => select(index + 1);
  hero.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      select(index + (e.key === "ArrowLeft" ? -1 : 1));
      dots[index].focus({ preventScroll: true });
    }
  };
  hero.addEventListener("touchstart", (e) => (start = e.touches.length === 1 ? e.touches[0] : null), {
    passive: true,
  });
  hero.addEventListener("touchend", (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX,
      dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) select(index + (dx < 0 ? 1 : -1));
    start = null;
  });
  scenes.forEach((scene,i)=>scene.querySelector('button').onclick=()=>location.assign('product.html?item='+[522,666,668][i]));
})();
