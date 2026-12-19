const groups = {
  제품: ["스킨케어 / 홈 케어", "세럼 / 앰플", "크림 / 마스크", "스킨부스터", "클렌징", "MTS", "전문의"],
  브랜드: ["브랜드 스토리", "히스토리 / 인증", "글로벌 비즈니스", "파트너"],
  성분별: Object.values(ingredientGroups).map(group=>group[0]),
  "고객 센터": ["뉴스", "카탈로그", "FAQ", "1:1 문의"],
};
const q = (s) => document.querySelector(s),
  header = q(".gtm"),
  small = matchMedia("(max-width:1023px)");
function syncHeaderBackground() {
  header.classList.toggle("is-scrolled", window.scrollY > 0);
}
window.addEventListener("scroll", syncHeaderBackground, {passive:true});
window.addEventListener("pageshow", syncHeaderBackground);
syncHeaderBackground();
q(".mobile").innerHTML = q(".account").innerHTML;
for (const [title, items] of Object.entries(groups)) {
  q(".bar nav").insertAdjacentHTML("beforeend", "<button>" + title + "</button>");
  const section = document.createElement("section");
  section.className = "col";
  section.innerHTML =
    `<h2><span>${title}</span><button aria-expanded="false">${title}</button></h2>` +
    items.map((x) => "<a>" + x + "</a>").join("");
  q(".promos").before(section);
  const b = section.querySelector("button");
  b.onclick = () => {
    if (small.matches) b.setAttribute("aria-expanded", section.classList.toggle("active"));
  };
}
const triggers = header.querySelectorAll("nav button,.burger");
const drawer = q(".drawer"),
  reduce = matchMedia("(prefers-reduced-motion: reduce)");
let motion;
function show(on) {
  if (on && document.querySelector("dialog[open]")) return;
  if (header.classList.contains("open") === on) return;
  const slide = !reduce.matches;
  const hidden = { opacity: 0, transform: slide ? "translateY(-100%)" : "translateY(0)" };
  const visible = { opacity: 1, transform: "translateY(0)" };
  const css = getComputedStyle(drawer);
  const start = motion ? { opacity: css.opacity, transform: css.transform } : on ? hidden : visible;
  if (motion) motion.cancel();
  header.classList.toggle("open", on);
  header.classList.toggle("leaving", !on);
  triggers.forEach((b) => b.setAttribute("aria-expanded", on));
  drawer.inert = !on;
  if (on) drawer.scrollTop = 0;
  function done() {
    header.classList.remove("leaving");
    motion = null;
  }
  if (!drawer.animate) {
    done();
    return;
  }
  const desktop = !small.matches;
  const duration = desktop ? (on ? 720 : 440) : (on ? 1000 : 550);
  motion = drawer.animate([start, on ? visible : hidden], {
    duration: slide ? duration : 350,
    easing: desktop && slide && on ? "cubic-bezier(0.25, 0.45, 0.25, 1)" : "ease-in-out",
    fill: "both",
  });
  const current = motion;
  current.onfinish = () => {
    if (current === motion) {
      done();
      current.cancel();
    }
  };
}
drawer.inert = true;
triggers.forEach((b) => {
  b.setAttribute("aria-controls", "menu");
  b.setAttribute("aria-expanded", "false");
  b.onclick = () =>
    show(!header.classList.contains("open") || (!small.matches && matchMedia("(hover:hover)").matches));
});
show(false);
// Only controls open the menu. Keep it open while crossing the gap to the drawer.
header.querySelectorAll(".bar nav button").forEach((control) => {
  control.addEventListener("pointerenter", (e) => {
    if (!small.matches && e.pointerType === "mouse") show(true);
  });
});
header.querySelectorAll('.bar .logo, .bar .tools').forEach(control=>{
  control.addEventListener('pointerenter',event=>{
    if (!small.matches && event.pointerType==='mouse') show(false);
  });
});
header.onpointerleave = (e) => {
  if (!small.matches && e.pointerType === "mouse") show(false);
};
document.addEventListener("pointerdown", (e) => {
  if (!header.contains(e.target)) show(false);
});
document.onkeydown = (e) => {
  if (e.key === "Escape") show(false);
};
small.onchange = () => show(false);

const productMenu = header.querySelector('.col');
const productKeys = ['skin','serum','cream','booster','cleansing','mts','professional'];
productMenu.querySelectorAll('a').forEach((a,i)=>a.href='shop.html?category='+productKeys[i]);
productMenu.querySelector('h2 span').innerHTML = '<a href="shop.html">제품</a>';
productMenu.querySelector('h2').insertAdjacentHTML('afterend','<a class="all-products" href="shop.html">전체 제품</a>');
const productTrigger = header.querySelector('nav button');
productTrigger.onclick = () => location.assign('shop.html');
productTrigger.removeAttribute('aria-controls');
header.querySelectorAll('.promos a').forEach((a,i)=>a.href='product.html?item='+[666,668][i]);

const ingredientMenu = header.querySelectorAll('.col')[2];
ingredientMenu.querySelectorAll('a').forEach((link,i) => {
  link.href = 'ingredients.html?category=' + Object.keys(ingredientGroups)[i];
});
ingredientMenu.querySelector('h2 span').innerHTML = '<a href="ingredients.html">성분별</a>';
ingredientMenu.querySelector('h2').insertAdjacentHTML('afterend','<a class="all-products" href="ingredients.html">전체 성분</a>');
const ingredientTrigger = header.querySelectorAll('nav button')[2];
ingredientTrigger.onclick = () => location.assign('ingredients.html');
ingredientTrigger.removeAttribute('aria-controls');

const brandMenu = header.querySelectorAll('.col')[1];
const brandPages = ['brand.html','history.html','global.html','partner.html'];
brandMenu.querySelectorAll('a').forEach((link, index) => link.href = brandPages[index]);
brandMenu.querySelector('h2 span').innerHTML = '<a href="brand.html">브랜드</a>';
const brandTrigger = header.querySelectorAll('nav button')[1];
brandTrigger.onclick = () => location.assign('brand.html');
brandTrigger.removeAttribute('aria-controls');

const serviceMenu = header.querySelectorAll('.col')[3];
const servicePages = ['news.html',null,'faq.html','inquiry.html'];
serviceMenu.querySelectorAll('a').forEach((a,i) => {
  if (servicePages[i]) a.href = servicePages[i];
  else {
    a.setAttribute('role','link');
    a.setAttribute('aria-disabled','true');
  }
});
serviceMenu.querySelector('h2 span').innerHTML = '<a href="news.html">고객 센터</a>';
const serviceTrigger = header.querySelectorAll('nav button')[3];
serviceTrigger.onclick = () => location.assign('news.html');
serviceTrigger.removeAttribute('aria-controls');
