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
    .from(".hero__kicker", { y: 20, opacity: 0, duration: .6 }, "-=1.1")
    .from(".hero__title .line > span", { yPercent: 110, duration: 1, stagger: .12 }, "-=.9")
    .from(".hero__road", { scaleX: 0, duration: 1, ease: "power2.inOut" }, "-=.6")
    .from(".hero__sub, .hero__actions", { y: 24, opacity: 0, duration: .7, stagger: .1 }, "-=.6");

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

  // Ride photo opens from a narrow band to the full frame.
  gsap.fromTo(".reveal", { clipPath: "inset(18% 22% 18% 22%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".reveal", start: "top 90%", end: "center 55%", scrub: true } });
  gsap.fromTo(".reveal img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".reveal", start: "top bottom", end: "bottom top", scrub: true } });

});

// Gallery: on wide screens the photos run sideways while the section is pinned; elsewhere it is a native swipe row.
mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
  const gallery = document.querySelector(".gallery");
  const track = gallery.querySelector(".gallery__track");
  const distance = () => track.scrollWidth - innerWidth;
  gallery.classList.add("is-pinned");
  gsap.to(track, {
    x: () => -distance(), ease: "none",
    scrollTrigger: { trigger: gallery, start: "center center", end: () => "+=" + distance(), pin: true, scrub: 1, invalidateOnRefresh: true },
  });
  return () => gallery.classList.remove("is-pinned");
});

// Countdown to the next Sunday ride (nextRide from next-ride.js).
const cd = document.querySelector("[data-countdown]");
const pad = n => String(n).padStart(2, "0");
const target = () => nextRide(new Date());
let next = target();
cd.querySelector("[data-countdown-text]").textContent =
  "Próxima saída: " + next.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" }) + " às 9h00";
function tick() {
  let ms = next - new Date();
  if (ms <= 0) { next = target(); ms = next - new Date(); }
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
