/* ============================================
   S&B PRO CONSULT — Script principal
   ============================================ */

/* ---------- Header & Footer (injection partagée) ---------- */
const HEADER_HTML = `
<header class="site-header" id="siteHeader">
  <div class="header-inner">
    <a href="index.html" class="logo" aria-label="S&B Pro Consult – Accueil">
      <span class="logo-mark" aria-hidden="true"></span>
      <span class="logo-text">
        S&amp;B Pro Consult
        <small>Conseil · Formation · Coaching</small>
      </span>
    </a>
    <button class="menu-toggle" id="menuToggle" aria-label="Ouvrir le menu">
      <span></span><span></span><span></span>
    </button>
    <nav class="nav" id="mainNav">
      <ul class="nav-list">
        <li><a href="campus.html" data-route="campus">Campus &amp; Écoles</a></li>
        <li class="has-dropdown">
          <a href="formations.html" data-route="formations">Formations entreprises</a>
          <div class="dropdown">
            <a href="formations-management.html">Management</a>
            <a href="formations-qvct.html">QVCT &amp; Bien-être</a>
            <a href="formations-communication.html">Mieux communiquer</a>
            <a href="formations-negociation.html">Négociation &amp; Vente</a>
            <a href="formations-bureautique-ia.html">Bureautique &amp; IA</a>
          </div>
        </li>
        <li><a href="consulting.html" data-route="consulting">Consulting</a></li>
        <li><a href="coaching.html" data-route="coaching">Coaching</a></li>
        <li><a href="a-propos.html" data-route="apropos">À propos</a></li>
        <li><a href="blog.html" data-route="blog">Blog</a></li>
        <li><a href="contact.html" class="btn btn-gold" style="padding:0.7rem 1.4rem;font-size:0.78rem;">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>
`;

const FOOTER_HTML = `
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="logo">
          <span class="logo-mark" aria-hidden="true"></span>
          <span class="logo-text">
            S&amp;B Pro Consult
            <small>Conseil · Formation · Coaching</small>
          </span>
        </a>
        <p>Une approche concrète, structurée et orientée résultats — pour les entreprises, les campus et les professionnels qui veulent passer à l'action.</p>
      </div>
      <div class="footer-col">
        <h4>Solutions</h4>
        <ul>
          <li><a href="campus.html">Campus &amp; Écoles</a></li>
          <li><a href="formations.html">Formations entreprises</a></li>
          <li><a href="consulting.html">Consulting</a></li>
          <li><a href="coaching.html">Coaching</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Société</h4>
        <ul>
          <li><a href="a-propos.html">À propos</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="https://www.instagram.com/sbproconsult/" target="_blank" rel="noopener">Instagram</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:0680587523">06 80 58 75 23</a></li>
          <li><a href="mailto:sarah.pro.cousin@gmail.com">sarah.pro.cousin@gmail.com</a></li>
          <li>Port Marianne, Montpellier</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div>© <span id="year"></span> S&amp;B Pro Consult — SIRET 930 276 498 00019 — N° activité 76341309434</div>
      <div class="socials">
        <a href="https://www.instagram.com/sbproconsult/" target="_blank" rel="noopener" aria-label="Instagram">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
        <a href="mailto:sarah.pro.cousin@gmail.com" aria-label="Email">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        </a>
        <a href="tel:0680587523" aria-label="Téléphone">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </a>
      </div>
    </div>
  </div>
</footer>
`;

/* ---------- JSON-LD Structured Data ---------- */
(function injectStructuredData() {
  const BASE_URL = 'https://sbproconsult.vercel.app';
  const route = document.body.dataset.route || '';

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'S&B Pro Consult',
    description: 'Consultante, formatrice et coach — management de projet, stratégie, négociation, QVCT. Interventions en campus et entreprise sur Montpellier.',
    url: BASE_URL,
    telephone: '+33680587523',
    email: 'sarah.pro.cousin@gmail.com',
    founder: { '@type': 'Person', name: 'Sarah Cousin' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Port Marianne',
      addressLocality: 'Montpellier',
      addressRegion: 'Hérault',
      addressCountry: 'FR'
    },
    geo: { '@type': 'GeoCoordinates', latitude: 43.6047, longitude: 3.8902 },
    areaServed: { '@type': 'City', name: 'Montpellier' },
    sameAs: ['https://www.instagram.com/sbproconsult/'],
    priceRange: '€€',
    openingHours: 'Mo-Fr 09:00-18:00'
  };

  const pageSchemas = {
    campus: {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'S&B Pro Consult — Interventions Campus',
      description: 'Intervenante qualifiée dans plus de 13 campus montpelliérains en bachelor, master et mastère.',
      url: BASE_URL + '/campus.html'
    },
    formations: {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: 'Formations entreprises sur-mesure',
      description: 'Formations management, QVCT, communication, négociation et bureautique IA pour les entreprises.',
      provider: { '@type': 'Organization', name: 'S&B Pro Consult' },
      url: BASE_URL + '/formations.html'
    },
    consulting: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Consulting en management de projet et conduite du changement',
      description: 'Audit, diagnostic, mise en œuvre opérationnelle. Pré-audit d\'1h offert.',
      provider: { '@type': 'Organization', name: 'S&B Pro Consult' },
      areaServed: 'Montpellier',
      url: BASE_URL + '/consulting.html'
    },
    coaching: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Coaching professionnel — S&B Pro Consult',
      description: 'Coaching individuel pour professionnels, entrepreneurs et particuliers. Séance découverte 30 min offerte.',
      provider: { '@type': 'Organization', name: 'S&B Pro Consult' },
      url: BASE_URL + '/coaching.html'
    },
    contact: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact — S&B Pro Consult',
      url: BASE_URL + '/contact.html'
    },
    apropos: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'À propos — Sarah Cousin',
      url: BASE_URL + '/a-propos.html'
    }
  };

  function injectLD(data) {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  injectLD(localBusiness);
  if (pageSchemas[route]) injectLD(pageSchemas[route]);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Inject header & footer
  const headerSlot = document.getElementById('header-slot');
  const footerSlot = document.getElementById('footer-slot');
  if (headerSlot) headerSlot.innerHTML = HEADER_HTML;
  if (footerSlot) footerSlot.innerHTML = FOOTER_HTML;

  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Active nav link
  const route = document.body.dataset.route;
  if (route) {
    document.querySelectorAll(`[data-route="${route}"]`).forEach(a => a.classList.add('active'));
  }

  // Mobile menu
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        nav.classList.remove('open');
      });
    });
  }

  // Header scroll
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal, .reveal-stagger, .bar-row').forEach(el => observer.observe(el));

  // Counter animation
  const counters = document.querySelectorAll('[data-counter]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.counter, 10);
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toString();
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = (el.dataset.suffix || '') ? target + el.dataset.suffix : target;
      };
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObs.observe(c));

  // Contact form
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent(`[S&B Pro Consult] Demande de ${data.get('typeBesoin') || 'contact'} - ${data.get('nom') || ''}`);
      const body = encodeURIComponent(
        `Nom : ${data.get('nom') || ''}\n` +
        `Organisme : ${data.get('organisme') || ''}\n` +
        `Email : ${data.get('email') || ''}\n` +
        `Téléphone : ${data.get('tel') || ''}\n` +
        `Type de besoin : ${data.get('typeBesoin') || ''}\n\n` +
        `Message :\n${data.get('message') || ''}`
      );
      // Affiche succès + ouvre client mail (fallback en attendant l'automatisation)
      const successEl = document.getElementById('formSuccess');
      if (successEl) {
        successEl.classList.add('show');
        setTimeout(() => {
          window.location.href = `mailto:sarah.pro.cousin@gmail.com?subject=${subject}&body=${body}`;
        }, 600);
        form.reset();
      }
    });
  }
});
