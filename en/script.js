/* ===== Shared site chrome (header + footer) — English (LTR) ===== */
(function () {
  const path = location.pathname.split('/').pop() || 'index.html';

  const NAV = [
    { label: 'Rooms', href: 'rooms.html', also: ['family.html', 'woodencabs.html', 'chan.html'] },
    { label: 'Booking', href: 'booking.html' },
    { label: 'Gallery', href: 'gallery.html' },
    { label: 'Reviews', href: 'reviews.html' },
    { label: '<img src="../images/360.png" class="nav-360" alt="360° Tour">', href: 'tour.html' },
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
        <img src="../images/logo.png" alt="Makom Balev" class="brand-logo">
        <span class="brand-text"><strong>Makom Balev</strong><small>Hospitality in the Arava</small></span>
      </a>
      <nav class="main-nav" id="nav">${navLinks}</nav>
      <a href="contact.html" class="btn btn-contact">Contact us<svg class="btn-ic" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg></a>
      <div class="lang-switch" id="langSwitch">
        <button class="lang-btn" id="langBtn" aria-haspopup="true" aria-expanded="false" aria-label="Choose language">
          <svg class="lang-globe" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/><path d="M3 12h18"/>
            <path d="M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18"/>
          </svg>
          <svg class="lang-chev" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="lang-menu" id="langMenu" role="menu">
          <button class="lang-opt" data-lang="he" role="menuitem" data-href="../${path}">עברית</button>
          <button class="lang-opt active" data-lang="en" role="menuitem">English</button>
        </div>
      </div>
      <button class="nav-toggle" id="navToggle" aria-label="Menu"><span></span><span></span><span></span></button>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container footer-head"><h3 class="footer-heading">Site Map</h3></div>
    <div class="container footer-grid">
      <div class="footer-col footer-brand">
        <img src="../images/logo.png" alt="Makom Balev" class="footer-logo">
        <p class="footer-tag">Hospitality in the Arava</p>
        <p class="footer-desc">A quiet, well-kept guest compound in Ein Yahav — family cottages, wooden cabins and Khan rooms in the heart of the desert.</p>
      </div>
      <div class="footer-col">
        <h4 class="footer-title">Navigation</h4>
        <nav class="footer-nav">${navLinks}<a href="contact.html">Contact us</a></nav>
      </div>
      <div class="footer-col">
        <h4 class="footer-title">Contact</h4>
        <ul class="footer-contact">
          <li><a href="tel:0507593716"><span class="fc-ic">📞</span>050-7593716</a></li>
          <li><a href="https://wa.me/972507593716" target="_blank" rel="noopener"><span class="fc-ic">💬</span>WhatsApp</a></li>
          <li><a href="https://maps.google.com/?q=Ein+Yahav" target="_blank" rel="noopener"><span class="fc-ic">📍</span>Ein Yahav, Arava</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom"><div class="container footer-bottom-inner">
      <span class="copyright">© <span id="year"></span> All rights reserved to Makom Balev - Hospitality in the Arava</span>
      <a class="footer-credit" href="https://ombee.co.il" target="_blank" rel="noopener"><small>Design & build by:</small><img src="../images/ombee-logo.png" alt="OMBee - Graphic Design And UI/UX"></a>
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

  const langSwitch = document.getElementById('langSwitch');
  const langBtn = document.getElementById('langBtn');
  if (langSwitch && langBtn) {
    const closeLang = () => { langSwitch.classList.remove('open'); langBtn.setAttribute('aria-expanded', 'false'); };
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langSwitch.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    langSwitch.querySelectorAll('.lang-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        const href = opt.getAttribute('data-href');
        if (href) { window.location.href = href; return; }
        langSwitch.querySelectorAll('.lang-opt').forEach((o) => o.classList.remove('active'));
        opt.classList.add('active');
        closeLang();
      });
    });
    document.addEventListener('click', (e) => { if (!langSwitch.contains(e.target)) closeLang(); });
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
(function () { var s = document.createElement('script'); s.src = '../accessibility.js'; document.body.appendChild(s); })();

/* Contact / booking form (demo handler) */
function handleSubmit(e) {
  e.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = 'Thank you! Your message has been received and we will get back to you shortly 🌿';
  e.target.reset();
  setTimeout(() => { note.textContent = ''; }, 6000);
  return false;
}
