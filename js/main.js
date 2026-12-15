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

  // Closing headline rises line by line.
  gsap.from(".socios .line > span", { yPercent: 110, duration: 1, ease: "power4.out", stagger: .12, scrollTrigger: { trigger: ".socios", start: "top 70%", once: true } });
});

// Reading progress bar (a position indicator, kept under reduced motion too).
gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: "body", start: 0, end: "max", scrub: true } });
