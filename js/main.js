// Motion layer. Content is visible without JS; every hidden start state is set here, only when motion is allowed.
gsap.registerPlugin(ScrollTrigger);

// Split the statement into words for the scroll highlight.
const statement = document.querySelector("[data-words]");
const words = statement.textContent.trim().split(/\s+/);
statement.textContent = "";
words.forEach((w, i) => {
  const s = document.createElement("span");
  s.className = "w";
  s.textContent = w;
  statement.append(s, i < words.length - 1 ? " " : "");
});

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  // Hero entrance: the emblem rolls in like a wheel, the title rises, the road line paints.
  gsap.timeline({ defaults: { ease: "power4.out" } })
    .from(".hero__wheel", { xPercent: -140, rotation: -540, opacity: 0, duration: 1.8 })
    .from(".hero__chips li", { y: 20, opacity: 0, duration: .6, stagger: .08 }, "-=1.1")
    .from(".hero__badge", { scale: 0, opacity: 0, duration: 1.2, ease: "back.out(1.6)" }, "-=.8")
    .from(".hero__title .line > span", { yPercent: 110, duration: 1, stagger: .12 }, "-=.9")
    .from(".hero__road", { scaleX: 0, duration: 1, ease: "power2.inOut" }, "-=.6")
    .from(".hero__sub, .hero__actions", { y: 24, opacity: 0, duration: .7, stagger: .1 }, "-=.6");

  // Tyre mark draws under each section heading once.
  gsap.utils.toArray(".big").forEach(el => ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => el.classList.add("is-skid") }));

  // Round badge turns with the scroll.
  gsap.to(".hero__badge-ring", { rotation: 720, svgOrigin: "60 60", ease: "none", scrollTrigger: { trigger: "body", start: 0, end: "max", scrub: .5 } });

  // The chain ring turns with the scroll, the emblem with it a little.
  gsap.to(".hero__chain", { rotation: 360, ease: "none", scrollTrigger: { trigger: "body", start: 0, end: "max", scrub: .6 } });
  gsap.to(".hero__logo", { scale: .9, rotation: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Marquee slides only while the page scrolls (no endless loop, so no pause control needed).
  gsap.fromTo(".marquee__track", { xPercent: 0 }, { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: .8 } });

  // Statement: words light up in gold-cream as it scrolls through the screen.
  gsap.fromTo(".statement .w", { opacity: .18 }, { opacity: 1, stagger: .05, ease: "none", scrollTrigger: { trigger: ".statement", start: "top 80%", end: "bottom 45%", scrub: true } });

  // Value icons draw their strokes once.
  document.querySelectorAll(".value svg path").forEach(p => {
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", scrollTrigger: { trigger: ".values", start: "top 80%", once: true } });
  });


});

// Carousel: always advances by itself in an endless loop; arrows, swipe and arrow keys also move it.
// Endless: the photos are cloned before and after; when the view lands in a clone set it jumps to the same photo in the real set.
(() => {
  const root = document.querySelector("[data-carousel]");
  const track = root.querySelector("[data-track]");
  const originals = [...track.children];
  const n = originals.length;
  const clone = el => { const c = el.cloneNode(); c.alt = ""; c.setAttribute("aria-hidden", "true"); return c; };
  track.prepend(...originals.map(clone));
  track.append(...originals.map(clone));
  const slides = [...track.children];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = n, visible = false, timer, settle;

  const left = k => slides[k].offsetLeft - (track.clientWidth - slides[k].offsetWidth) / 2;
  const mark = k => {
    slides.forEach((s, j) => s.classList.toggle("is-active", j === k));
    root.querySelector("[data-cur]").textContent = (k % n) + 1;
  };
  const jump = k => { // instant, no fade, to the same photo in another set
    track.classList.add("is-jumping");
    i = k; mark(k);
    track.scrollTo({ left: left(k), behavior: "auto" });
    requestAnimationFrame(() => track.classList.remove("is-jumping"));
  };
  const go = k => {
    i = k; mark(k);
    track.scrollTo({ left: left(k), behavior: still ? "auto" : "smooth" });
    restart();
  };
  const restart = () => { // wall-clock timer, so it keeps time even when frames are throttled
    clearTimeout(timer);
    if (visible) timer = setTimeout(() => go(i + 1), 4000);
  };

  track.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(() => { // scroll has stopped: find the middle photo, leave the clone sets
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, d = Infinity;
      slides.forEach((s, k) => { const e = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (e < d) { d = e; best = k; } });
      if (best < n) jump(best + n);
      else if (best >= 2 * n) jump(best - n);
      else if (best !== i) { i = best; mark(best); restart(); }
    }, 120);
  });

  root.querySelector("[data-prev]").addEventListener("click", () => go(i - 1));
  root.querySelector("[data-next]").addEventListener("click", () => go(i + 1));
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) jump(i); restart(); }, { threshold: .4 }).observe(track);
  addEventListener("resize", () => jump(i));
  addEventListener("load", () => jump(i));
  jump(i);
})();

// Countdown to the next Sunday ride (nextRide from next-ride.js).
const cd = document.querySelector("[data-countdown]");
const pad = n => String(n).padStart(2, "0");
const target = () => nextRide(new Date());
let next = target();
const showDate = () => {
  const d = next.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" });
  const label = d.charAt(0).toUpperCase() + d.slice(1); // "Domingo, 20 de dezembro"
  cd.querySelector("[data-countdown-date]").textContent = label;
  cd.querySelector("[data-countdown-text]").textContent = "Próxima saída: " + label + " às 9h00";
};
showDate();
function tick() {
  let ms = next - new Date();
  if (ms <= 0) { next = target(); ms = next - new Date(); showDate(); }
  const s = Math.floor(ms / 1000);
  cd.querySelector("[data-d]").textContent = Math.floor(s / 86400);
  cd.querySelector("[data-h]").textContent = pad(Math.floor(s / 3600) % 24);
  cd.querySelector("[data-m]").textContent = pad(Math.floor(s / 60) % 60);
  cd.querySelector("[data-s]").textContent = pad(s % 60);
}
tick();
setInterval(tick, 1000);

// Reading progress bar (a position indicator, kept under reduced motion too).
gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: "body", start: 0, end: "max", scrub: true } });
// The little bike rides the road to the finish flag.
gsap.to(".road__bike", { x: () => innerWidth - 44, ease: "none", scrollTrigger: { trigger: "body", start: 0, end: "max", scrub: true, invalidateOnRefresh: true } });

// Forecast for the ride hour at Sobreira (Open-Meteo, free, no key). Hidden if it cannot load.
(async () => {
  const day = `${next.getFullYear()}-${pad(next.getMonth() + 1)}-${pad(next.getDate())}`;
  const url = "https://api.open-meteo.com/v1/forecast?latitude=41.1484&longitude=-8.3842&timezone=Europe%2FLisbon"
    + "&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&start_date=" + day + "&end_date=" + day;
  try {
    const res = await fetch(url);
    if (!res.ok) return;
    const h = (await res.json()).hourly;
    const i = h.time.indexOf(day + "T09:00");
    if (i < 0) return;
    const [icon, desc] = weatherLabel(h.weather_code[i]);
    const w = document.querySelector("[data-weather]");
    w.querySelector("[data-w-icon]").textContent = icon;
    w.querySelector("[data-w-temp]").textContent = Math.round(h.temperature_2m[i]) + "°";
    w.querySelector("[data-w-desc]").textContent = desc;
    w.querySelector("[data-w-rain]").textContent = h.precipitation_probability[i] + "%";
    w.querySelector("[data-w-wind]").textContent = Math.round(h.wind_speed_10m[i]) + " km/h";
    cd.querySelector("[data-countdown-text]").textContent += `. Previsão: ${desc}, ${Math.round(h.temperature_2m[i])} graus, ${h.precipitation_probability[i]}% de probabilidade de chuva.`;
    w.hidden = false;
  } catch { /* offline or blocked: the countdown stands alone */ }
})();

// Events filter: show all, ours, or ones we took part in.
(() => {
  const btns = document.querySelectorAll("[data-filter]");
  const items = document.querySelectorAll(".event");
  const empty = document.querySelector("[data-empty]");
  btns.forEach(b => b.addEventListener("click", () => {
    const f = b.dataset.filter;
    btns.forEach(x => x.setAttribute("aria-pressed", x === b));
    let shown = 0;
    items.forEach(li => { li.hidden = f !== "all" && li.dataset.type !== f; if (!li.hidden) shown++; });
    if (empty) empty.hidden = shown > 0;
  }));
})();
