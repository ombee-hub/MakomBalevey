/* ===== Accessibility widget (he/en, persists across pages) ===== */
(function () {
  if (window.__mbAccLoaded) return;
  window.__mbAccLoaded = true;

  var isEn = (document.documentElement.lang || 'he').toLowerCase().indexOf('en') === 0;
  var L = isEn
    ? { title: 'Accessibility', reset: 'Reset all settings', open: 'Accessibility menu', close: 'Close' }
    : { title: 'תפריט נגישות', reset: 'איפוס כל ההגדרות', open: 'תפריט נגישות', close: 'סגירה' };

  var FEATURES = [
    { k: 'links',      he: 'הדגשת קישורים',   en: 'Highlight links' },
    { k: 'contrast',   he: 'ניגודיות',         en: 'Contrast' },
    { k: 'spacing',    he: 'ריווח טקסט',       en: 'Text spacing' },
    { k: 'bigtext',    he: 'טקסט גדול',        en: 'Large text' },
    { k: 'noimg',      he: 'הסתרת תמונות',     en: 'Hide images' },
    { k: 'noanim',     he: 'ביטול הנפשות',     en: 'Stop animations' },
    { k: 'cursor',     he: 'סמן גדול',         en: 'Big cursor' },
    { k: 'dyslexia',   he: 'תמיכה בדיסלקציה',  en: 'Dyslexia support' },
    { k: 'lineheight', he: 'גובה שורה',        en: 'Line height' },
    { k: 'tooltips',   he: 'תיאורים',          en: 'Descriptions' },
    { k: 'grayscale',  he: 'גווני אפור',       en: 'Grayscale' },
    { k: 'align',      he: 'יישור טקסט',       en: 'Text align' }
  ];

  var ICONS = {
    fab: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="3.6" r="2"/><path d="M20 7.2c-.2-.5-.8-.8-1.3-.6L14 8.1h-4L5.3 6.6c-.5-.2-1.1.1-1.3.6-.2.5.1 1.1.6 1.3L9 9.7v3.1l-1.8 6.8c-.2.6.2 1.2.8 1.3.6.2 1.2-.2 1.3-.8L11 15h2l1.7 5.1c.1.6.7 1 1.3.8.6-.1 1-.7.8-1.3L15 12.8V9.7l4.4-1.2c.5-.2.8-.8.6-1.3z"/></svg>',
    links: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 13a4 4 0 0 0 6 .3l2-2A4 4 0 1 0 11.3 6L10 7.3"/><path d="M15 11a4 4 0 0 0-6-.3l-2 2A4 4 0 1 0 12.7 18L14 16.7"/></svg>',
    contrast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg>',
    spacing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14"/><path d="M3 12h18"/><path d="M6 9l-3 3 3 3"/><path d="M18 9l3 3-3 3"/></svg>',
    bigtext: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><text x="1" y="19" font-size="17" font-weight="700" font-family="sans-serif">T</text><text x="13" y="19" font-size="11" font-weight="700" font-family="sans-serif">T</text></svg>',
    noimg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="15" rx="2"/><path d="M4.5 16l4-3 3 2"/><circle cx="9" cy="9" r="1.4"/><path d="M3.5 3.5l17 16"/></svg>',
    noanim: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>',
    cursor: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M5 3l6 16 2.2-6.4L19.5 10z"/></svg>',
    dyslexia: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><text x="2.5" y="17" font-size="12.5" font-weight="700" font-family="serif">Df</text></svg>',
    lineheight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 4v16"/><path d="M2 7l2-3 2 3"/><path d="M2 17l2 3 2-3"/></svg>',
    tooltips: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5h16v11H10l-4 4v-4H4z"/><path d="M12 8.4v.01" stroke-linecap="round"/><path d="M12 11v3" stroke-linecap="round"/></svg>',
    grayscale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.5C12 3.5 18 9 18 13.5a6 6 0 0 1-12 0C6 9 12 3.5 12 3.5z"/></svg>',
    align: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 10h16M4 14h16M4 18h11"/></svg>',
    reset: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 20v-5h5"/></svg>'
  };

  var KEY = 'mb-access';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var state = load();

  function apply() {
    FEATURES.forEach(function (f) {
      document.documentElement.classList.toggle('acc-' + f.k, !!state[f.k]);
    });
  }
  apply();

  function syncTitles() {
    if (!state.tooltips) return;
    document.querySelectorAll('img[alt]:not([title])').forEach(function (i) { if (i.alt) i.title = i.alt; });
  }
  syncTitles();

  function build() {
    var items = FEATURES.map(function (f) {
      var label = isEn ? f.en : f.he;
      return '<button type="button" class="acc-item' + (state[f.k] ? ' active' : '') + '" data-k="' + f.k + '" aria-pressed="' + (!!state[f.k]) + '">'
        + '<span class="acc-ic">' + (ICONS[f.k] || '') + '</span>'
        + '<span class="acc-lbl">' + label + '</span></button>';
    }).join('');

    var html =
      '<button class="acc-fab" id="accFab" aria-label="' + L.open + '" aria-haspopup="dialog">' + ICONS.fab + '</button>'
      + '<div class="acc-panel" id="accPanel" role="dialog" aria-label="' + L.title + '">'
      + '<div class="acc-head"><span>' + L.title + '</span><button class="acc-close" id="accClose" aria-label="' + L.close + '">&times;</button></div>'
      + '<div class="acc-grid">' + items + '</div>'
      + '<button class="acc-reset" id="accReset">' + ICONS.reset + '<span>' + L.reset + '</span></button>'
      + '</div>';

    var wrap = document.createElement('div');
    wrap.className = 'acc-root';
    wrap.setAttribute('dir', isEn ? 'ltr' : 'rtl');
    wrap.innerHTML = html;
    document.body.appendChild(wrap);

    var fab = wrap.querySelector('#accFab');
    var panel = wrap.querySelector('#accPanel');
    fab.addEventListener('click', function (e) { e.stopPropagation(); panel.classList.toggle('open'); });
    wrap.querySelector('#accClose').addEventListener('click', function () { panel.classList.remove('open'); });
    document.addEventListener('click', function (e) {
      if (!panel.contains(e.target) && !fab.contains(e.target)) panel.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') panel.classList.remove('open'); });

    wrap.querySelectorAll('.acc-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-k');
        state[k] = !state[k];
        btn.classList.toggle('active', !!state[k]);
        btn.setAttribute('aria-pressed', !!state[k]);
        document.documentElement.classList.toggle('acc-' + k, !!state[k]);
        if (k === 'tooltips') syncTitles();
        save(state);
      });
    });

    wrap.querySelector('#accReset').addEventListener('click', function () {
      state = {};
      save(state);
      apply();
      wrap.querySelectorAll('.acc-item').forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    });
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
