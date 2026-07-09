const PANELS = [
  { num:"01", name:"Roasted Pistachio", img:"assets/h1-pistachio.jpg",
    alt:"Roasted pistachio gelato in a Gelateria Dodo cup" },
  { num:"02", name:"Peach Yogurt", img:"assets/h2-peach.jpg",
    alt:"Peach yogurt gelato in a green Gelateria Dodo cup between fresh peaches" },
  { num:"03", name:"Fig & Cream", img:"assets/h3-fig.jpg",
    alt:"Fig gelato crowned with fresh fig slices" },
  { num:"04", name:"Lemon Sorbet", img:"assets/h4-lemon.jpg",
    alt:"Lemon sorbet in a silver coupe beside limoncello and an Amalfi lemon" },
  { num:"05", name:"Valrhona Dark Chocolate", img:"assets/h5-chocolate.jpg",
    alt:"Dark chocolate gelato with raspberry confiture in a silver coupe" },
  { num:"06", name:"Isfahan Rose & Raspberry", img:"assets/h6-rose.jpg",
    alt:"Rose and raspberry sorbet beside a garden rose" },
];

const CASE_CARDS = [
  { img:"assets/c1-sampler.jpg", name:"The Dodo Dozen",
    note:"Twelve small scoops, one tray.",
    alt:"Tray of twelve gelato scoops in different flavors" },
  { img:"assets/c2-case.jpg", name:"Straight from the churner",
    note:"Minutes after the paddle stops.",
    alt:"Four fresh gelato trays seen from above" },
  { img:"assets/c3-raspberry.jpg", name:"Cheesecake & Raspberry",
    note:"Confiture folded in at the last turn.",
    alt:"Raspberry confiture on cream cheese gelato" },
  { img:"assets/c4-quattro.jpg", name:"Four to a tray",
    note:"The afternoon line-up, side by side.",
    alt:"Four gelato flavors sharing one tray" },
  { img:"assets/c5-peanut.jpg", name:"Udo Peanut & Caramel",
    note:"Island peanuts, soft caramel.",
    alt:"Peanut gelato tray scattered with roasted peanuts" },
  { img:"assets/c6-vanilla.jpg", name:"French Vanilla, dressed",
    note:"Compotes cooked in our own pot.",
    alt:"Vanilla gelato with strawberry and pear compote" },
  { img:"assets/c7-layers.jpg", name:"Where batches meet",
    note:"Peach, vanilla and milk, one tray.",
    alt:"Close-up of peach, vanilla and milk gelato layers" },
  { img:"assets/c8-stracciatella.jpg", name:"Stracciatella",
    note:"Dark chocolate torn through by hand.",
    alt:"Stracciatella gelato on a scoop" },
];

const MENU = [
  ["Riso","리조 · 쌀",1], ["Roasted Pistachio","구운 피스타치오",1], ["Stracciatella","스트라차뗄라",1],
  ["Jeju Green Tea & Red Bean","제주녹차와 단팥"], ["Plain Yogurt","플레인 요거트"], ["Simple Milk","순수우유"],
  ["Isfahan — Rose & Lychee","이스파한 · 장미"], ["Udo Peanut & Caramel","우도 땅콩과 카라멜"],
  ["Lemon Sorbet","레몬 소르베"], ["Cheesecake & Cream Cheese","치즈케이크 크림치즈"],
  ["Mango Coconut","망고 코코넛"], ["Strawberry Milk","딸기 우유"],
  ["Passionfruit Sorbet","패션후르츠 소르베"], ["Peach Yogurt","복숭아 요거트"],
  ["Apple Crumble","사과 크럼블"], ["Roasted Green Tea","호지차"],
  ["French Vanilla","프렌치 바닐라"], ["Earl Grey","얼그레이"],
  ["Strawberry Sorbet","딸기 소르베"], ["Chestnut Tiramisu","밤 티라미수"],
  ["Valrhona Dark Chocolate","발로나 다크 초콜릿"], ["Brie Cheese & Apple Jam","브리치즈와 사과잼"],
  ["Korean Wormwood & Soybean","쑥과 인절미 콩고물"],
];

const BG_PHOTOS = [
  "assets/banner-triptych.jpg",
  "assets/g1-pints.jpg",
  "assets/g3-melon.jpg",
  "assets/g6-basil.jpg",
  "assets/g7-lemonpot.jpg",
  "assets/g8-figtop.jpg",
];

function panel(p, eager){
  return `
  <figure class="panel">
    <img src="${p.img}" alt="${p.alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    <figcaption><span>N°${p.num}</span><span class="name">${p.name}</span></figcaption>
  </figure>`;
}

/* ---- hero carousel ---- */
const carousel = document.getElementById("carousel");
const heroIndex = document.getElementById("heroIndex");
const N = PANELS.length;
let active = 0;
let suppressClick = false;

PANELS.forEach((p, i) => {
  const item = document.createElement("div");
  item.className = "car-item";
  item.innerHTML = panel(p, i === 0);
  item.addEventListener("click", () => {
    if (suppressClick) return;
    if (i !== active){ active = i; layout(); restart(); }
  });
  carousel.appendChild(item);
});

function layout(){
  [...carousel.children].forEach((el, i) => {
    let off = ((i - active) % N + N) % N;
    if (off > N / 2) off -= N;
    const d = Math.abs(off);
    el.style.setProperty("--off", off);
    el.style.setProperty("--s", d === 0 ? 1 : d === 1 ? .58 : .48);
    el.style.setProperty("--o", d === 0 ? 1 : d === 1 ? .95 : d === 2 ? .35 : 0);
    el.style.setProperty("--b", d === 0 ? 1 : d === 1 ? .85 : .72);
    el.style.setProperty("--z", 10 - d);
    el.classList.toggle("is-active", d === 0);
    if (d > 2) el.setAttribute("data-hidden",""); else el.removeAttribute("data-hidden");
  });
  const p = PANELS[active];
  heroIndex.textContent = `N°${p.num} — ${p.name}`;
}
layout();

let timer = null;
const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function step(dir){ active = (active + dir + N) % N; layout(); }
function restart(){
  if (!motionOK) return;
  clearInterval(timer);
  timer = setInterval(() => step(1), 4200);
}
restart();
carousel.addEventListener("mouseenter", () => clearInterval(timer));
carousel.addEventListener("mouseleave", restart);
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight"){ step(1); restart(); }
  if (e.key === "ArrowLeft"){ step(-1); restart(); }
});

/* touch swipe */
let swipeX = null;
carousel.addEventListener("pointerdown", e => { swipeX = e.clientX; clearInterval(timer); }, { passive:true });
carousel.addEventListener("pointerup", e => {
  if (swipeX === null) return;
  const dx = e.clientX - swipeX;
  swipeX = null;
  if (Math.abs(dx) > 40){
    suppressClick = true;
    step(dx < 0 ? 1 : -1);
    setTimeout(() => { suppressClick = false; }, 350);
  }
  restart();
}, { passive:true });
carousel.addEventListener("pointercancel", () => { swipeX = null; restart(); }, { passive:true });

/* ---- case strip ---- */
document.getElementById("strip").innerHTML = CASE_CARDS.map(c => `
  <div class="card">
    <div class="frame">
      <figure class="panel">
        <img src="${c.img}" alt="${c.alt}" loading="lazy" decoding="async">
      </figure>
    </div>
    <h3>${c.name}</h3>
    <p class="note">${c.note}</p>
  </div>`).join("");

/* desktop drag-to-scroll */
const strip = document.getElementById("strip");
let dragX = null, dragScroll = 0, dragged = false;
strip.addEventListener("pointerdown", e => {
  if (e.pointerType !== "mouse") return;
  dragX = e.clientX; dragScroll = strip.scrollLeft; dragged = false;
});
window.addEventListener("pointermove", e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX;
  if (Math.abs(dx) > 4){ dragged = true; strip.classList.add("dragging"); }
  strip.scrollLeft = dragScroll - dx;
});
window.addEventListener("pointerup", () => {
  dragX = null;
  strip.classList.remove("dragging");
});
strip.addEventListener("click", e => { if (dragged){ e.preventDefault(); dragged = false; } }, true);

/* ---- menu list ---- */
document.getElementById("menuList").innerHTML = MENU.map(([en, ko, best]) => `
  <li>
    <span class="en">${en}${best ? '<span class="tag">Best</span>' : ''}</span>
    <span class="ko">${ko}</span>
  </li>`).join("");

/* ---- scroll pill ---- */
document.getElementById("scrollPill").addEventListener("click", () =>
  document.getElementById("statement").scrollIntoView({ behavior: motionOK ? "smooth" : "auto" })
);

/* ---- background crossfade ---- */
const bgFade = document.getElementById("bgFade");
const bgSlides = BG_PHOTOS.map(src => {
  const el = document.createElement("div");
  el.className = "bg-slide";
  el.style.backgroundImage = `url("${src}")`;
  bgFade.appendChild(el);
  return el;
});
let bgActive = 0;
bgSlides[0].classList.add("on");
if (motionOK && bgSlides.length > 1){
  setInterval(() => {
    bgSlides[bgActive].classList.remove("on");
    bgActive = (bgActive + 1) % bgSlides.length;
    bgSlides[bgActive].classList.add("on");
  }, 7000);
}

/* ---- reveals & staggered reveals ---- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
document.querySelectorAll(".stagger").forEach(c => {
  [...c.children].forEach((el, i) => el.style.setProperty("--i", Math.min(i, 10)));
  io.observe(c);
});
