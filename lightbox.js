/* ===== Photo lightbox + gallery filter (he/en) =====
   Any <a data-lightbox="group" href="big.webp"> opens in the lightbox; arrows / swipe move
   within the same group (only items not hidden by the gallery filter). Esc closes. */
(function () {
  'use strict';
  var links = document.querySelectorAll('a[data-lightbox]');
  var isEn = (document.documentElement.lang || 'he').toLowerCase().indexOf('en') === 0;
  var T = isEn
    ? { close: 'Close', prev: 'Previous photo', next: 'Next photo', dialog: 'Photo viewer' }
    : { close: 'סגירה', prev: 'התמונה הקודמת', next: 'התמונה הבאה', dialog: 'תצוגת תמונה' };

  /* gallery filter buttons */
  var filters = document.querySelectorAll('.gal-filter button');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      filters.forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.gal-grid [data-cat]').forEach(function (it) {
        it.hidden = !(f === 'all' || it.getAttribute('data-cat') === f);
      });
    });
  });

  if (!links.length) return;

  var ARROW = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var box = document.createElement('div');
  box.className = 'lb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', T.dialog);
  box.hidden = true;
  box.innerHTML =
    '<button class="lb-btn lb-close" type="button" aria-label="' + T.close + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="' + T.prev + '">' + ARROW + '</button>' +
    '<figure class="lb-fig"><img alt=""><figcaption class="lb-cap"></figcaption></figure>' +
    '<button class="lb-btn lb-next" type="button" aria-label="' + T.next + '">' + ARROW + '</button>' +
    '<div class="lb-count" aria-live="polite"></div>';
  document.body.appendChild(box);

  var img = box.querySelector('img'), cap = box.querySelector('.lb-cap'), count = box.querySelector('.lb-count');
  var list = [], idx = 0, opener = null;

  function visibleGroup(g) {
    return Array.prototype.filter.call(document.querySelectorAll('a[data-lightbox="' + g + '"]'), function (a) {
      return !a.closest('[hidden]');
    });
  }
  function show(i) {
    idx = (i + list.length) % list.length;
    var a = list[idx], t = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = t ? t.alt : '';
    cap.textContent = t ? t.alt : '';
    count.textContent = (idx + 1) + ' / ' + list.length;
  }
  function open(a) {
    list = visibleGroup(a.getAttribute('data-lightbox'));
    opener = a;
    show(list.indexOf(a));
    box.hidden = false;
    document.documentElement.classList.add('lb-open');
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.documentElement.classList.remove('lb-open');
    if (opener) opener.focus();
  }
  /* "next" follows reading direction: left in Hebrew, right in English */
  function step(forward) { show(idx + (forward ? 1 : -1)); }

  links.forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(a); });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { step(false); });
  box.querySelector('.lb-next').addEventListener('click', function () { step(true); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(!isEn);
    else if (e.key === 'ArrowRight') step(isEn);
    else if (e.key === 'Tab') {
      var f = box.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) step(isEn ? dx < 0 : dx > 0);
  });
})();
