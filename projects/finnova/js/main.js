(function () {
  const REVIEWS = [
    {
      text: "FinNova completely changed how I manage my international payments. The zero fees are exactly as advertised, and the app is beautiful.",
      name: 'Sarah Jenkins',
      role: 'Freelance Designer',
      img: 'https://i.pravatar.cc/150?img=40'
    },
    {
      text: "I've tried every digital bank out there, but FinNova's virtual cards and analytics are on another level. Customer support is lightning fast.",
      name: 'Michael Chen',
      role: 'Tech Entrepreneur',
      img: 'https://i.pravatar.cc/150?img=41'
    },
    {
      text: "The shared vaults made saving for our wedding so much easier. We could both see progress in real-time. Highly recommend!",
      name: 'Emma & David',
      role: 'Happy Couple',
      img: 'https://i.pravatar.cc/150?img=15'
    },
    {
      text: "As someone who travels constantly, finding a bank that doesn't penalize me for living globally was amazing. The premium card is gorgeous.",
      name: 'Carlos Rivera',
      role: 'Digital Nomad',
      img: 'https://i.pravatar.cc/150?img=16'
    }
  ];

  const FOOTER_COLS = [
    { title: 'Company', links: ['About us', 'Careers', 'Press', 'Contact'] },
    { title: 'Features', links: ['Multi-currency', 'Virtual cards', 'Investments', 'Savings'] },
    { title: 'Support', links: ['Help Center', 'Community', 'Security', 'System Status'] },
    { title: 'Legal', links: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Licenses'] }
  ];

  function renderReviews() {
    const col1 = document.getElementById('reviews-col-1');
    const col2 = document.getElementById('reviews-col-2');
    const cardHtml = (r, delay) => `<div class="review-card reveal" style="transition-delay:${delay}ms">
      <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author-row">
        <img src="${r.img}" alt="${r.name}" class="review-avatar" />
        <div>
          <h5 class="review-name">${r.name}</h5>
          <span class="review-role">${r.role}</span>
        </div>
      </div>
    </div>`;

    if (col1) col1.innerHTML = REVIEWS.slice(0, 2).map((r, i) => cardHtml(r, i * 100)).join('');
    if (col2) col2.innerHTML = REVIEWS.slice(2, 4).map((r, i) => cardHtml(r, (i + 2) * 100)).join('');
  }

  function renderFooterCols() {
    const container = document.getElementById('footer-cols');
    if (!container) return;
    container.innerHTML = FOOTER_COLS.map(
      (col) => `<div>
        <h6 class="footer-col-title">${col.title}</h6>
        <ul class="footer-col-links">
          ${col.links.map((link) => `<li><a href="#">${link}</a></li>`).join('')}
        </ul>
      </div>`
    ).join('');
  }

  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-open-icon');
    const closeIcon = document.getElementById('menu-close-icon');

    function setOpen(open) {
      if (!drawer || !btn) return;
      drawer.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (openIcon) openIcon.classList.toggle('hidden', open);
      if (closeIcon) closeIcon.classList.toggle('hidden', !open);
    }

    if (btn) {
      btn.addEventListener('click', () => {
        setOpen(drawer.classList.contains('hidden'));
      });
    }

    if (drawer) {
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });
    }
  }

  function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const msg = document.getElementById('newsletter-msg');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (msg) {
          msg.textContent = 'Thanks for subscribing to FinNova updates!';
          msg.classList.remove('hidden');
        }
        form.reset();
      });
    }
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01 }
    );
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderReviews();
    renderFooterCols();
    initMobileMenu();
    initNewsletter();
    initReveal();
  });
})();
