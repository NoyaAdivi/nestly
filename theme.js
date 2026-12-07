/* theme.js: Nestly's own look and motion ("cozy home").
   - draws an animated scene in the top section of the page
   - gathers the small language and dark-mode buttons into one quiet settings menu,
     so the top bar stays calm and never shifts (the buttons keep working exactly as before)
   Nothing here changes data. Animations stop for reduced motion or "stop animations". */
(() => {
  'use strict';
  const CFG = {"hero": ".hello, .onb-hero", "head": ".top-actions", "calm": ".topbar, .tabbar", "move": [{"sel": ".topbar [data-lang-btn]", "he": "English", "en": "עברית"}, {"sel": ".topbar .theme-btn", "he": "מצב כהה", "en": "Dark mode"}, {"sel": ".topbar [data-act=help]", "he": "איך זה עובד", "en": "How it works"}, {"sel": ".topbar #sync", "he": "מצב חיבור", "en": "Status"}], "float": ["🧺", "🪴", "🧹", "🍋"], "prepend": true};
  const SCENE = `<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="190" cy="190" rx="170" ry="8" fill="var(--sk-shadow)"/>
  <g class="ns-smoke"><circle cx="232" cy="34" r="7" fill="var(--sk-line)"/><circle cx="240" cy="22" r="9" fill="var(--sk-line)" opacity=".8"/><circle cx="252" cy="10" r="11" fill="var(--sk-line)" opacity=".6"/></g>
  <rect x="222" y="40" width="20" height="34" rx="4" fill="var(--ns-terra)"/>
  <path d="M96 96L190 26l94 70z" fill="var(--ns-terra)" stroke="var(--ns-terra-d)" stroke-width="3" stroke-linejoin="round"/>
  <rect x="112" y="92" width="156" height="94" rx="10" fill="var(--sk-paper)" stroke="var(--sk-line)" stroke-width="3"/>
  <g class="ns-win w1"><rect x="128" y="108" width="34" height="28" rx="6" fill="var(--ns-glow)"/><path d="M145 108v28M128 122h34" stroke="var(--sk-line)" stroke-width="2"/></g>
  <g class="ns-win w2"><rect x="218" y="108" width="34" height="28" rx="6" fill="var(--ns-glow)"/><path d="M235 108v28M218 122h34" stroke="var(--sk-line)" stroke-width="2"/></g>
  <g class="ns-win w3"><rect x="128" y="146" width="34" height="28" rx="6" fill="var(--ns-glow)"/><path d="M145 146v28M128 160h34" stroke="var(--sk-line)" stroke-width="2"/></g>
  <rect x="174" y="136" width="32" height="50" rx="8" fill="var(--ns-sage)" stroke="var(--ns-sage-d)" stroke-width="2.5"/><circle cx="199" cy="162" r="2.5" fill="var(--ns-sage-d)"/>
  <circle cx="190" cy="72" r="10" fill="var(--sk-paper)" stroke="var(--ns-terra-d)" stroke-width="2.5"/>
  <g class="ns-heart"><path d="M190 76c-6-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-4 7-10 12z" fill="var(--ns-rose)"/></g>
  <g class="ns-list"><rect x="296" y="70" width="70" height="96" rx="10" fill="var(--sk-paper)" stroke="var(--sk-line)" stroke-width="2.5" transform="rotate(4 331 118)"/>
    <g transform="rotate(4 331 118)">
      <rect x="306" y="84" width="12" height="12" rx="3" fill="none" stroke="var(--ns-sage-d)" stroke-width="2"/><path class="ns-tick t1" d="M308 90l3 3 6-6" fill="none" stroke="var(--ns-sage-d)" stroke-width="2.5" stroke-linecap="round"/><rect x="324" y="87" width="32" height="5" rx="2.5" fill="var(--sk-ink)" opacity=".3"/>
      <rect x="306" y="106" width="12" height="12" rx="3" fill="none" stroke="var(--ns-sage-d)" stroke-width="2"/><path class="ns-tick t2" d="M308 112l3 3 6-6" fill="none" stroke="var(--ns-sage-d)" stroke-width="2.5" stroke-linecap="round"/><rect x="324" y="109" width="26" height="5" rx="2.5" fill="var(--sk-ink)" opacity=".3"/>
      <rect x="306" y="128" width="12" height="12" rx="3" fill="none" stroke="var(--ns-sage-d)" stroke-width="2"/><path class="ns-tick t3" d="M308 134l3 3 6-6" fill="none" stroke="var(--ns-sage-d)" stroke-width="2.5" stroke-linecap="round"/><rect x="324" y="131" width="30" height="5" rx="2.5" fill="var(--sk-ink)" opacity=".3"/>
    </g></g>
  <g class="ns-cart"><text x="40" y="176" font-size="34">🛒</text></g>
  <g class="ns-plant"><text x="62" y="120" font-size="26">🪴</text></g>
</svg>`;
  const EN = () => (document.documentElement.lang || '').startsWith('en');
  const $ = (s, r = document) => r.querySelector(s);

  function sceneLang(root = document) { root.querySelectorAll('.sk-scene [data-en], .sk-scene[data-x] [data-en]').forEach(x => { x.textContent = EN() ? x.dataset.en : x.dataset.he; }); }
  new MutationObserver(() => sceneLang()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  function scene() {
    const host = $(CFG.hero);
    if (!host || host.querySelector('.sk-scene')) return;
    const s = document.createElement('div');
    s.className = 'sk-scene';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = SCENE;
    s.querySelectorAll('[data-en]').forEach(x => { x.dataset.he = x.textContent; });
    sceneLang(s);
    const anchor = CFG.after && host.querySelector(CFG.after);
    anchor ? anchor.after(s) : CFG.prepend ? host.prepend(s) : host.appendChild(s);
    host.classList.add('sk-hero');
  }

  function bgfx() {
    if (!CFG.float || document.querySelector('.sk-bgfx')) return;
    const f = document.createElement('div');
    f.className = 'sk-bgfx'; f.setAttribute('aria-hidden', 'true');
    f.innerHTML = CFG.float.map(x => `<i>${x}</i>`).join('');
    document.body.prepend(f);
  }

  function run() { if (CFG.calm) document.querySelectorAll(CFG.calm).forEach(e => e.classList.add('sk-calm')); scene(); bgfx(); }
  function start() {
    run();
    let q = false;
    new MutationObserver(() => { if (!q) { q = true; requestAnimationFrame(() => { q = false; scene(); }); } })
      .observe(document.body, { childList: true, subtree: true });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

/* a menu for the welcome screen too, in the middle of the top bar, so the site always has one */
(function () {
  const ITEMS = [
    { act: 'create', ic: '🏡', he: 'פתיחת בית', en: 'New home' },
    { to: '.features', ic: '✨', he: 'מה יש', en: 'Features' },
    { to: '.steps', ic: '🚀', he: 'איך מתחילים', en: 'Get started' },
    { to: '#faq', ic: '❓', he: 'שאלות נפוצות', en: 'FAQ' }
  ];
  const EN = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');
  let nav, top;
  function label() {
    if (!nav) return;
    nav.setAttribute('aria-label', EN() ? 'Main navigation' : 'ניווט ראשי');
    nav.querySelectorAll('.sk-ni').forEach((a, k) => { a.querySelector('b').textContent = EN() ? ITEMS[k].en : ITEMS[k].he; });
  }
  const sync = () => { if (nav && top) nav.hidden = !top.hidden; };
  function build() {
    top = document.getElementById('topnav');
    if (!top || document.querySelector('.nest-onb')) return;
    nav = document.createElement('div');
    nav.className = 'sk-nav nest-onb'; nav.setAttribute('role', 'navigation');
    nav.innerHTML = ITEMS.map(i => i.act
      ? `<button type="button" class="sk-ni" data-act="${i.act}"><span aria-hidden="true">${i.ic}</span><b></b></button>`
      : `<a class="sk-ni" href="${i.to.startsWith('#') ? i.to : '#'}" data-to="${i.to}"><span aria-hidden="true">${i.ic}</span><b></b></a>`).join('');
    top.after(nav);
    nav.addEventListener('click', e => {
      const a = e.target.closest('a[data-to]'); if (!a) return;
      const el = document.querySelector(a.dataset.to); if (!el) return;
      e.preventDefault(); el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
    label(); sync();
    new MutationObserver(sync).observe(top, { attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', build) : build();
})();
