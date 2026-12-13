(function () {
  const FAQS = [
    {
      q: 'What should I bring to my first appointment?',
      a: 'Please bring a valid photo ID, your insurance card, a list of any medications you are currently taking, and any relevant medical records or test results from previous doctors.'
    },
    {
      q: 'Do you accept walk-in patients?',
      a: 'While we highly recommend booking an appointment to ensure you are seen promptly, we do accept walk-in patients for urgent, non-life-threatening medical issues based on specialist availability.'
    },
    {
      q: 'How can I access my medical records and test results?',
      a: 'Upon registration, you will be given access to our secure Patient Portal. You can log in at any time to view your electronic medical records, lab results, and upcoming appointments.'
    },
    {
      q: 'What insurance plans do you accept?',
      a: 'NovaCare Clinic accepts most major health insurance plans, including Medicare. Please contact our billing office or check our website insurance page for a comprehensive list of accepted providers.'
    },
    {
      q: 'Can I do a telehealth consultation?',
      a: 'Yes, we offer secure telehealth video consultations for many types of follow-up appointments and minor health concerns. You can select the virtual visit option when requesting your appointment.'
    }
  ];

  function initNavbar() {
    const header = document.getElementById('site-header');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-open-icon');
    const iconClose = document.getElementById('menu-close-icon');

    window.addEventListener('scroll', () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    });

    function setOpen(open) {
      if (!mobileMenu || !toggleBtn) return;
      mobileMenu.classList.toggle('hidden', !open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        setOpen(mobileMenu.classList.contains('hidden'));
      });
    }

    if (mobileMenu) {
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });
    }
  }

  function renderFaqs() {
    const container = document.getElementById('faq-list');
    if (!container) return;

    container.innerHTML = FAQS.map((faq, idx) => {
      const openClass = idx === 0 ? 'is-open' : '';
      return `<div class="faq-item reveal ${openClass}" style="transition-delay:${idx * 80}ms">
        <button type="button" class="faq-btn" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span class="faq-q">${faq.q}</span>
          <span class="faq-chevron-box" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>
          </span>
        </button>
        <div class="faq-answer-wrap">
          <p class="faq-a">${faq.a}</p>
        </div>
      </div>`;
    }).join('');

    container.querySelectorAll('.faq-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.contains('is-open');
        container.querySelectorAll('.faq-item').forEach((el) => {
          el.classList.remove('is-open');
          const b = el.querySelector('.faq-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initForms() {
    const apptForm = document.getElementById('appointment-form');
    const apptStatus = document.getElementById('appointment-status');
    if (apptForm) {
      apptForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (apptStatus) {
          apptStatus.textContent = 'Thank you! Your consultation request has been received.';
          apptStatus.classList.remove('hidden');
        }
        apptForm.reset();
      });
    }

    const newsForm = document.getElementById('footer-newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsForm.reset();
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
    renderFaqs();
    initForms();
    initReveal();
  });
})();
