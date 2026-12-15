// Easter egg: the footer horn plays a two-tone "fon-fon" with Web Audio (no sound file).
document.querySelectorAll("[data-horn]").forEach(btn => btn.addEventListener("click", () => {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (Ctx) {
    const ac = new Ctx();
    [0, .32].forEach(t => {
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0, ac.currentTime + t);
      gain.gain.linearRampToValueAtTime(.18, ac.currentTime + t + .02);
      gain.gain.setValueAtTime(.18, ac.currentTime + t + .2);
      gain.gain.linearRampToValueAtTime(0, ac.currentTime + t + .26);
      gain.connect(ac.destination);
      [415, 523].forEach(f => {
        const o = ac.createOscillator();
        o.type = "sawtooth"; o.frequency.value = f;
        o.connect(gain); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + .28);
      });
    });
    setTimeout(() => ac.close(), 900);
  }
  btn.classList.remove("is-honking"); void btn.offsetWidth; btn.classList.add("is-honking");
}));
