(function () {
  const REVIEWS = [
    {
      name: 'Eleanor Vance',
      role: 'Homeowner',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      text: "Zenith wholly transformed our living space. They understood perfectly what we wanted—a warm, inviting home that didn't compromise on modern architectural elegance."
    },
    {
      name: 'Marcus Chen',
      role: 'Commercial Client',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
      text: 'The attention to detail is staggering. The team guided us through every fabric choice, lighting fixture, and floor plan revision. Worth every penny.'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
      text: "I work in design myself, so my bar is incredibly high. Zenith Design not only met my expectations, they introduced me to concepts I hadn't even considered. Brilliant work."
    },
    {
      name: 'David Aris',
      role: 'Property Developer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      text: 'Professional, punctual, and visionary. We have collaborated on three separate high-end builds and the results are consistently breathtaking.'
    }
  ];

  const ARTICLES = [
    {
      title: 'The psychology of lighting in modern living spaces',
      date: 'Oct 12, 2023',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1600122244600-5626f22d02c0?auto=format&fit=crop&q=80&w=300'
    },
    {
      title: "Sustainable materials that don't compromise on luxury",
      date: 'Sep 28, 2023',
      category: 'Architecture',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=300'
    },
    {
      title: 'Maximizing the utility of open floor plans',
      date: 'Sep 15, 2023',
      category: 'Interiors',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=300'
    }
  ];

  function initNavbar() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('mobile-toggle');
    const overlay = document.getElementById('mobile-overlay');
    const iconMenu = document.getElementById('icon-menu');
    const iconClose = document.getElementById('icon-close');

    window.addEventListener('scroll', () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 50);
    });

    function setOpen(open) {
      if (!overlay || !toggle) return;
      overlay.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (iconMenu) iconMenu.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    if (toggle) {
      toggle.addEventListener('click', () => {
        setOpen(!overlay.classList.contains('is-open'));
      });
    }

    if (overlay) {
      overlay.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });
    }
  }

  function renderReviews() {
    const col1 = document.getElementById('reviews-col-1');
    const col2 = document.getElementById('reviews-col-2');
    const cardHtml = (r) => `<div class="review-card reveal">
      <div class="review-head">
        <img src="${r.avatar}" alt="${r.name}" class="review-avatar" />
        <div>
          <h4 class="review-name">${r.name}</h4>
          <p class="review-role">${r.role}</p>
        </div>
      </div>
      <p class="review-text">"${r.text}"</p>
    </div>`;

    if (col1) col1.innerHTML = [REVIEWS[0], REVIEWS[1]].map(cardHtml).join('');
    if (col2) col2.innerHTML = [REVIEWS[2], REVIEWS[3]].map(cardHtml).join('');
  }

  function renderJournal() {
    const list = document.getElementById('journal-list');
    if (!list) return;
    list.innerHTML = ARTICLES.map(
      (art, i) => `<article class="journal-item reveal" style="transition-delay:${(i + 1) * 100}ms">
        <div class="journal-item-thumb">
          <img src="${art.image}" alt="${art.title}" class="cover-img" />
        </div>
        <div>
          <div class="journal-meta" style="margin-bottom:0.5rem">
            <span class="journal-tag" style="font-size:0.75rem">${art.category}</span>
            <span class="journal-date" style="font-size:0.75rem">${art.date}</span>
          </div>
          <h4 class="journal-item-title">${art.title}</h4>
        </div>
      </article>`
    ).join('');
  }

  function initFooter() {
    const form = document.getElementById('footer-newsletter');
    const feedback = document.getElementById('footer-feedback');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (feedback) {
          feedback.textContent = 'Thank you for joining the Zenith Design newsletter.';
          feedback.classList.remove('hidden');
        }
        form.reset();
      });
    }
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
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
      { threshold: 0.1 }
    );
    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    renderReviews();
    renderJournal();
    initFooter();
    initReveal();
  });
})();
