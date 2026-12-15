// On phones, open Instagram and Facebook links in their apps instead of the browser.
// Android: an intent with the app's package; Chrome opens the website itself if the app is missing.
// iPhone: the app's URL scheme, then the website if the page is still visible after 1.5 s.
(() => {
  const ua = navigator.userAgent;
  const android = /Android/i.test(ua);
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!android && !ios) return;

  const apps = [
    { host: /(^|\.)instagram\.com$|^ig\.me$/, pkg: 'com.instagram.android',
      // ig.me (direct message) is already a universal link that iOS hands to the app.
      ios: u => u.hostname === 'ig.me' ? null : 'instagram://user?username=' + u.pathname.split('/')[1] },
    { host: /(^|\.)facebook\.com$/, pkg: 'com.facebook.katana',
      ios: u => 'fb://facewebmodal/f?href=' + encodeURIComponent(u.href) },
  ];

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="http"]');
    if (!a) return;
    const u = new URL(a.href);
    const app = apps.find(x => x.host.test(u.hostname));
    if (!app) return;
    if (android) {
      e.preventDefault();
      location.href = `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=${app.pkg};S.browser_fallback_url=${encodeURIComponent(u.href)};end`;
      return;
    }
    const scheme = app.ios(u);
    if (!scheme) return;
    e.preventDefault();
    const fallback = setTimeout(() => { location.href = u.href; }, 1500);
    document.addEventListener('visibilitychange', () => clearTimeout(fallback), { once: true });
    location.href = scheme;
  });
})();
