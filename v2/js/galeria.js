// Gallery page: galeria.html lists every event with photos; galeria.html?evento=<id> shows one.
(() => {
    const root = document.documentElement;

    // Same headlight switch as the main page, sharing the saved choice.
    const hlBtn = document.getElementById('headlight-toggle');
    const hlLabel = document.getElementById('headlight-label');
    const setLight = light => {
        root.classList.toggle('dark', !light);
        hlLabel.textContent = light ? 'Máximos' : 'Médios';
        hlBtn.setAttribute('aria-pressed', light);
    };
    setLight(localStorage.getItem('mcs-light') === '1');
    hlBtn.addEventListener('click', () => {
        const light = root.classList.contains('dark');
        setLight(light);
        localStorage.setItem('mcs-light', light ? '1' : '0');
    });

    const box = document.querySelector('[data-gallery]');
    const withPhotos = EVENTS.filter(e => e.photos).sort((a, b) => toDate(b.date) - toDate(a.date));
    const ev = withPhotos.find(e => e.id === new URLSearchParams(location.search).get('evento'));
    const eyebrow = text => h('div', { class: 'inline-flex items-center gap-2 text-headlight-600 dark:text-headlight-500 font-display font-bold uppercase tracking-widest text-sm mb-2' },
        h('span', { class: 'w-8 h-[2px] bg-headlight-500' }), text);
    const src = (e, n, big) => `${e.photos.dir}${n}${big ? '' : '-sm'}.jpg`;

    if (!ev) {
        // Index of galleries, newest first.
        document.title = 'Galerias | Moto Clube de Sobreira';
        box.append(
            eyebrow('Galeria • Na Estrada'),
            h('h1', { class: 'font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight mb-10' }, 'Galerias de ', h('span', { class: 'text-headlight-600 dark:text-headlight-500' }, 'Fotos')),
            h('div', { class: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' },
                withPhotos.map(e => h('a', { href: `galeria.html?evento=${e.id}`, class: 'card-corner-lean group block rounded-3xl overflow-hidden bg-white dark:bg-asphalt-800 border border-slate-200 dark:border-asphalt-700 hover:border-headlight-500/70 shadow-xl' },
                    h('div', { class: 'aspect-[4/3] overflow-hidden' },
                        h('img', { src: src(e, e.photos.cover), alt: '', loading: 'lazy', class: 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]' })),
                    h('div', { class: 'p-5' },
                        h('span', { class: 'font-mono text-xs font-semibold text-slate-500 dark:text-slate-400' }, longDate(e.date)),
                        h('h2', { class: 'font-display font-bold text-2xl uppercase tracking-wide mt-1' }, e.title),
                        h('span', { class: 'text-sm text-headlight-600 dark:text-headlight-400 font-bold uppercase tracking-wider' }, `${e.photos.list.length} fotos →`))))));
        return;
    }

    // One event: cover photo in full width, the rest in columns at their real proportions.
    document.title = `${ev.title} | Galeria | Moto Clube de Sobreira`;
    const [cover, ...rest] = [ev.photos.list.find(p => p[0] === ev.photos.cover), ...ev.photos.list.filter(p => p[0] !== ev.photos.cover)];
    const tile = (p, i, big) => h('button', {
        type: 'button', 'data-i': i, 'aria-label': `Ampliar foto ${i + 1} de ${ev.title}`,
        class: `gal-item group block w-full overflow-hidden ${big ? 'mb-4 rounded-3xl border-2 border-slate-300 dark:border-headlight-500/40 shadow-2xl' : 'mb-4 break-inside-avoid rounded-2xl border border-slate-200 dark:border-asphalt-700 hover:border-headlight-500/70 shadow-lg'} focus:outline-none focus-visible:ring-2 focus-visible:ring-headlight-500 cursor-zoom-in`,
    }, h('img', { src: src(ev, p[0]), srcset: big ? `${src(ev, p[0])} 900w, ${src(ev, p[0], true)} 1600w` : null, sizes: big ? '(max-width: 1152px) 100vw, 1104px' : null,
        width: p[1], height: p[2], loading: big ? 'eager' : 'lazy', decoding: 'async',
        alt: `${ev.title}, foto ${i + 1}`, class: 'w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]' }));
    const order = [cover, ...rest];
    box.append(
        h('a', { href: 'galeria.html', class: 'inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold uppercase tracking-wider text-headlight-600 dark:text-headlight-400 hover:underline mb-4' },
            h('span', { 'aria-hidden': 'true' }, '←'), 'Todas as galerias'),
        h('div', { class: 'flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4' },
            h('div', {}, eyebrow('Galeria • Na Estrada'),
                h('h1', { class: 'font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight' }, ev.title)),
            h('p', { class: 'font-mono text-sm font-semibold text-slate-500 dark:text-slate-400' }, `${longDate(ev.date)} • ${ev.place}`)),
        tile(cover, 0, true),
        h('div', { class: 'columns-2 sm:columns-3 lg:columns-4 gap-4' }, rest.map((p, i) => tile(p, i + 1))));

    // Lightbox with previous/next and arrow keys.
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    let cur = 0;
    const show = i => {
        cur = (i + order.length) % order.length;
        img.src = src(ev, order[cur][0], true);
        img.alt = `${ev.title}, foto ${cur + 1}`;
    };
    box.querySelectorAll('.gal-item').forEach(b => b.addEventListener('click', () => { show(+b.dataset.i); lb.showModal(); }));
    lb.querySelector('[data-lb=prev]').addEventListener('click', () => show(cur - 1));
    lb.querySelector('[data-lb=next]').addEventListener('click', () => show(cur + 1));
    lb.querySelector('[data-lb=close]').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') show(cur - 1);
        if (e.key === 'ArrowRight') show(cur + 1);
    });
})();
