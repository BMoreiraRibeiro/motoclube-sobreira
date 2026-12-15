// Club events: the one list both pages read. Add a new event here and it shows up on the
// main page and, if it has photos, on galeria.html.
//   type:   "nosso" (organized by the club) or "participado" (we took part)
//   date:   "YYYY-MM-DD"
//   test:   true marks a sample entry; delete those once real events exist
//   signup: link for "Inscrever-me" (Instagram DM now; a Google Form link works too)
//   photos: { dir, cover, list: [[file, width, height], ...] }
const SIGNUP_DM = 'https://ig.me/m/motoclubesobreira';
const portrait = n => [n, 415, 900];

const EVENTS = [
    {
        id: 'pai-natal-2026', type: 'participado',
        title: 'Passeio do Pai Natal', date: '2026-11-29',
        place: 'Besteiros (Paredes)', kind: 'Passeio Convívio Motard',
        org: 'Moto Clube Rodas & Pregos / CM Paredes',
        text: 'O Moto Clube de Sobreira marcou presença neste passeio convívio em Besteiros, organizado pelo Moto Clube Rodas & Pregos em conjunto com a Câmara Municipal de Paredes.',
        photos: {
            dir: 'fotos/pai-natal-2026/', cover: '01',
            list: [['01', 900, 675], ['02', 675, 900], portrait('03'), portrait('04'), portrait('05'), portrait('06'),
                   ['07', 900, 415], portrait('08'), portrait('09'), portrait('10'), portrait('11'), portrait('12'), portrait('13')],
        },
    },
    // Sample events organized by the club (test data).
    { id: 'teste-reis-2027', type: 'nosso', test: true, title: 'Passeio de Reis', date: '2027-01-10', time: '09h00',
      place: 'Alameda de São Pedro, Sobreira', text: 'Primeiro passeio do ano, com paragem para o café e bolo-rei.', signup: SIGNUP_DM },
    { id: 'teste-primavera-2027', type: 'nosso', test: true, title: 'Passeio da Primavera', date: '2027-03-21', time: '09h00',
      place: 'Alameda de São Pedro, Sobreira', text: 'Volta mais longa para abrir a época, com almoço convívio.', signup: SIGNUP_DM },
    { id: 'teste-convivio-2027', type: 'nosso', test: true, title: 'Convívio de Verão', date: '2027-06-13', time: '10h00',
      place: 'Vila de Sobreira, Paredes', text: 'Encontro aberto a motociclistas e clubes amigos.', signup: SIGNUP_DM },
];

// Small DOM helper: h('a', { class: 'x', href: '#' }, 'text', child).
function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) el.setAttribute(k, v);
    el.append(...kids.flat().filter(k => k != null && k !== false));
    return el;
}
const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const longDate = s => toDate(s).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });
const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
const upcomingOwn = () => EVENTS.filter(e => e.type === 'nosso' && toDate(e.date) >= today())
    .sort((a, b) => toDate(a.date) - toDate(b.date));

const testBadge = e => e.test && h('span', { class: 'inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-ignition-500/15 text-ignition-600 dark:text-ignition-500 border border-ignition-500/30' }, 'Exemplo de teste');
const signupBtn = e => h('a', { href: e.signup, target: '_blank', rel: 'noopener noreferrer',
    class: 'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-headlight-500 hover:bg-headlight-400 text-[#040b16] font-display font-bold uppercase tracking-wider text-sm transition-colors',
    'aria-label': `Inscrever-me em ${e.title}` }, 'Inscrever-me');

// One upcoming club event: date block, details, sign-up button.
function ownRow(e) {
    const d = toDate(e.date);
    return h('div', { class: 'flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-asphalt-800 border border-slate-200 dark:border-asphalt-700' },
        h('div', { class: 'w-14 flex-shrink-0 text-center rounded-xl bg-[#08162b] dark:bg-asphalt-950 text-white py-2' },
            h('span', { class: 'block font-display font-bold text-2xl leading-none' }, String(d.getDate())),
            h('span', { class: 'block text-[10px] font-bold uppercase tracking-widest text-headlight-400 mt-1' },
                d.toLocaleDateString('pt-PT', { month: 'short' }).replace('.', ''))),
        h('div', { class: 'flex-1 min-w-0' },
            h('div', { class: 'flex flex-wrap items-center gap-2' },
                h('span', { class: 'font-display font-bold text-lg uppercase tracking-wide text-[#08162b] dark:text-white' }, e.title), testBadge(e)),
            h('span', { class: 'block text-sm text-slate-600 dark:text-slate-400 mt-0.5' }, `${e.time || ''} • ${e.place}`),
            h('div', { class: 'mt-3' }, signupBtn(e))));
}

// A past event we took part in, as a card.
function participatedCard(e) {
    return h('article', { class: 'card-corner-lean rounded-3xl bg-white dark:bg-asphalt-800 border border-slate-200 dark:border-asphalt-700 hover:border-headlight-500/60 p-7 sm:p-9 shadow-xl flex flex-col justify-between' },
        h('div', {},
            h('div', { class: 'flex flex-wrap items-center justify-between gap-3 mb-5' },
                h('span', { class: 'inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-headlight-500/15 text-headlight-600 dark:text-headlight-400 border border-headlight-500/35' },
                    h('span', { class: 'w-2 h-2 rounded-full bg-headlight-500' }), 'Participámos'),
                h('span', { class: 'font-mono text-sm font-semibold text-slate-500 dark:text-slate-400' }, longDate(e.date))),
            h('h3', { class: 'font-display font-bold text-3xl uppercase tracking-wide text-[#08162b] dark:text-white mb-3' }, e.title),
            h('p', { class: 'text-sm font-medium text-slate-600 dark:text-slate-300 mb-5' }, [e.place, e.kind].filter(Boolean).join(' • ')),
            h('p', { class: 'text-slate-700 dark:text-slate-300 leading-relaxed' }, e.text)),
        h('div', { class: 'mt-6 pt-5 border-t border-slate-200 dark:border-asphalt-700 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400' },
            h('span', {}, `Organização: ${e.org}`),
            e.photos && h('a', { href: `galeria.html?evento=${e.id}`, class: 'inline-flex items-center gap-1.5 min-h-[44px] font-bold uppercase tracking-wider text-headlight-600 dark:text-headlight-400 hover:underline' },
                `Ver fotos (${e.photos.list.length})`, h('span', { 'aria-hidden': 'true' }, '→'))));
}

// Main page: fill the two event columns and wire the calendar.
(() => {
    const part = document.querySelector('[data-events-participated]');
    const own = document.querySelector('[data-events-own]');
    if (!part || !own) return;

    EVENTS.filter(e => e.type === 'participado').sort((a, b) => toDate(b.date) - toDate(a.date))
        .forEach(e => part.append(participatedCard(e)));

    const next = upcomingOwn();
    if (next.length) {
        own.append(h('p', { class: 'text-sm text-slate-600 dark:text-slate-400' }, 'Próximos eventos organizados por nós:'));
        next.slice(0, 3).forEach(e => own.append(ownRow(e)));
    } else {
        own.append(h('p', { class: 'text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed' },
            'De momento ainda não há eventos organizados pelo Moto Clube de Sobreira. Continuamos a rolar todos os domingos e a marcar presença em encontros da região.'));
    }

    // Calendar dialog: month grid with the club's events, and that month's list under it.
    const dlg = document.getElementById('calendar');
    const grid = dlg.querySelector('[data-cal-grid]');
    const list = dlg.querySelector('[data-cal-list]');
    const title = dlg.querySelector('[data-cal-title]');
    const first = next[0] ? toDate(next[0].date) : today();
    let y = first.getFullYear(), m = first.getMonth();

    function draw() {
        const label = new Date(y, m, 1).toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' });
        title.textContent = label.charAt(0).toUpperCase() + label.slice(1);
        const inMonth = EVENTS.filter(e => e.type === 'nosso').filter(e => { const d = toDate(e.date); return d.getFullYear() === y && d.getMonth() === m; });
        grid.replaceChildren();
        const lead = (new Date(y, m, 1).getDay() + 6) % 7; // Monday first
        for (let i = 0; i < lead; i++) grid.append(h('span'));
        const days = new Date(y, m + 1, 0).getDate();
        for (let d = 1; d <= days; d++) {
            const ev = inMonth.find(e => toDate(e.date).getDate() === d);
            const isToday = +new Date(y, m, d) === +today();
            grid.append(ev
                ? h('a', { href: `#cal-${ev.id}`, title: ev.title, class: 'aspect-square flex flex-col items-center justify-center rounded-xl bg-headlight-500 text-[#040b16] font-bold hover:bg-headlight-400' },
                    String(d), h('span', { class: 'w-1.5 h-1.5 rounded-full bg-[#040b16] mt-0.5' }))
                : h('span', { class: `aspect-square flex items-center justify-center rounded-xl text-sm ${isToday ? 'border-2 border-headlight-500 font-bold' : 'text-slate-600 dark:text-slate-400'}` }, String(d)));
        }
        list.replaceChildren(...(inMonth.length
            ? inMonth.map(e => { const row = ownRow(e); row.id = `cal-${e.id}`; return row; })
            : [h('p', { class: 'text-sm text-center text-slate-500 dark:text-slate-400' }, 'Sem eventos do clube neste mês.')]));
    }
    const move = step => { m += step; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } draw(); };
    dlg.querySelector('[data-cal=prev]').addEventListener('click', () => move(-1));
    dlg.querySelector('[data-cal=next]').addEventListener('click', () => move(1));
    dlg.querySelector('[data-cal=close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    document.querySelector('[data-open-calendar]').addEventListener('click', () => { draw(); dlg.showModal(); });
})();
