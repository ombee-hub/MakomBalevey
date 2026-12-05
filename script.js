/* ===== Shared site chrome (header + footer) injected on every page ===== */
(function () {
  const path = location.pathname.split('/').pop() || 'index.html';

  // nav: label + file + (optional) pages that should also activate it
  const NAV = [
    { label: 'חדרי האירוח', href: 'rooms.html', also: ['family.html', 'woodencabs.html', 'chan.html', 'suite.html'] },
    { label: 'הזמנת חדרים', href: 'booking.html' },
    { label: 'גלריה', href: 'gallery.html' },
    { label: 'המלצות', href: 'reviews.html' },
    { label: '<img src="images/360.webp" class="nav-360" alt="סיור 360°">', href: 'tour.html' },
  ];

  const isActive = (item) =>
    item.href === path || (item.also && item.also.includes(path));

  const navLinks = NAV.map(
    (i) => `<a href="${i.href}"${isActive(i) ? ' class="active"' : ''}>${i.label}</a>`
  ).join('');

  const header = `
  <header class="site-header" id="header">
    <div class="container header-inner">
      <a href="index.html" class="brand">
        <img src="images/logo-makombalevey.webp" alt="מקום בלב - צימרים וחדרי אירוח במושב עין יהב" class="brand-logo-full" width="720" height="330">
      </a>
      <nav class="main-nav" id="nav">${navLinks}<a href="en/${path}" class="nav-lang" lang="en"><img class="lang-flag" src="images/flag-en.webp" width="20" height="13" alt=""> English</a></nav>
      <a href="contact.html" class="btn btn-contact">יצירת קשר<svg class="btn-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14 21 3M21 3l-6.5 18a.55.55 0 0 1-1 0L10 14l-7-3.5a.55.55 0 0 1 0-1L21 3"/></svg></a>
      <div class="lang-dd" id="langDd">
        <button class="lang-btn" id="langBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="בחירת שפה"><img class="lang-flag" src="images/flag-he.webp" width="20" height="13" alt=""> עברית<svg class="lang-caret" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="lang-menu" id="langMenu">
          <a href="#" lang="he" aria-current="true"><img class="lang-flag" src="images/flag-he.webp" width="20" height="13" alt=""> עברית</a>
          <a href="en/${path}" lang="en"><img class="lang-flag" src="images/flag-en.webp" width="20" height="13" alt=""> English</a>
        </div>
      </div>
      <button class="nav-toggle" id="navToggle" aria-label="תפריט"><span></span><span></span><span></span></button>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container footer-head"><h3 class="footer-heading">מפת האתר</h3></div>
    <div class="container footer-grid">
      <div class="footer-col footer-brand">
        <a href="index.html" class="footer-logo-full" aria-label="מקום בלב – לעמוד הבית"><img src="images/logo-makombalevey-white.webp" alt="מקום בלב - צימרים וחדרי אירוח במושב עין יהב" width="720" height="330" loading="lazy"></a>
        <p class="footer-desc">מתחם אירוח שקט ומטופח בעין יהב — צימרים משפחתיים, בקתות עץ וחדרי החאן בלב המדבר.</p>
      </div>
      <div class="footer-col">
        <h4 class="footer-title">ניווט</h4>
        <nav class="footer-nav">${navLinks}<a href="contact.html">יצירת קשר</a></nav>
      </div>
      <div class="footer-col">
        <h4 class="footer-title">יצירת קשר</h4>
        <ul class="footer-contact">
          <li><a href="tel:0507593716"><span class="fc-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span>050-7593716</a></li>
          <li><a href="https://wa.me/972507593716" target="_blank" rel="noopener"><span class="fc-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg></span>וואטסאפ</a></li>
          <li><a href="https://maps.google.com/?q=%D7%9E%D7%A9%D7%A7%201%2C%20%D7%A2%D7%99%D7%9F%20%D7%99%D7%94%D7%91" target="_blank" rel="noopener"><span class="fc-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span>משק 1, עין יהב</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom"><div class="container footer-bottom-inner">
      <span class="copyright">© <span id="year"></span> כל הזכויות שמורות למקום בלב - צימרים וחדרי אירוח במושב עין יהב</span>
      <span class="footer-legal"><a href="accessibility.html">הצהרת נגישות</a><a href="privacy.html">מדיניות פרטיות</a></span>
      <a class="footer-credit" href="https://ombee.co.il" target="_blank" rel="noopener"><small>עיצוב ובנייה ע"י:</small><img src="images/ombee-logo.webp" alt="OMBee - Graphic Design And UI/UX"></a>
    </div></div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  /* ---- behaviors ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

  const langDd = document.getElementById('langDd');
  if (langDd) {
    const langBtn = langDd.querySelector('.lang-btn');
    const langItems = langDd.querySelectorAll('.lang-menu a');
    const toggleLang = (open) => {
      langDd.classList.toggle('open', open);
      langBtn.setAttribute('aria-expanded', String(open));
      if (open && langItems.length) langItems[0].focus();
    };
    langBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleLang(!langDd.classList.contains('open')); });
    langItems.forEach((a) => a.addEventListener('click', (e) => {
      if (a.getAttribute('href') === '#') { e.preventDefault(); toggleLang(false); langBtn.focus(); }
    }));
    document.addEventListener('click', (e) => { if (!langDd.contains(e.target)) toggleLang(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && langDd.classList.contains('open')) { toggleLang(false); langBtn.focus(); }
    });
  }

  const headerEl = document.getElementById('header');
  const onScroll = () => headerEl.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll);
  onScroll();

  const revealEls = document.querySelectorAll(
    '.about-text, .about-media, .room-card, .amenity, .gallery-item, .review, .contact-info, .contact-form, .section-head, .detail-media, .detail-text, .cta-inner'
  );
  revealEls.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = (e.target.dataset.delay || 0) + 'ms';
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el, i) => { el.dataset.delay = (i % 4) * 80; io.observe(el); });
})();

/* Load accessibility widget */
(function () { var s = document.createElement('script'); s.src = 'accessibility.js'; document.body.appendChild(s); })();

/* Load cookie banner (home page only) */
(function () { var s = document.createElement('script'); s.src = 'cookies.js'; document.body.appendChild(s); })();

/* Contact form (demo handler) */
function handleSubmit(e) {
  e.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = 'תודה! פנייתכם/ן התקבלה ונחזור אליכם/ן בהקדם 🌿';
  e.target.reset();
  setTimeout(() => { note.textContent = ''; }, 6000);
  return false;
}
