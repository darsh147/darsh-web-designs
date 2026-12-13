(function () {
  const TEAM = [
    { name: 'Sarah Jenkins', specialty: 'Lead Yoga Instructor', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80' },
    { name: 'Marcus Webb', specialty: 'Strength & Conditioning', image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80' },
    { name: 'Elena Rodriguez', specialty: 'Pilates Expert', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80' },
    { name: 'David Kim', specialty: 'Cardio & HIIT', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80' },
    { name: 'Aisha Patel', specialty: 'Nutrition Specialist', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80' },
    { name: 'Julian Vance', specialty: 'Recovery & Mobility', image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80' }
  ];

  const PLANS = [
    {
      title: 'Drop-In',
      price: '$14',
      interval: '/class',
      description: 'Perfect for travelers or those looking to try a single session.',
      features: ['Access to any standard class', 'Towel service included', 'Pre/post workout lounge access'],
      highlight: false
    },
    {
      title: 'Premium Monthly',
      price: '$29',
      interval: '/class',
      description: 'Our most popular plan. Access to all facilities and classes.',
      features: ['Unlimited standard classes', '2 premium workshops/month', 'Priority booking', 'Guest pass (1/month)'],
      highlight: true
    },
    {
      title: 'All-Access Yearly',
      price: '$139',
      interval: '/month',
      description: 'Full dedication to your wellness journey with all perks included.',
      features: ['Unlimited classes & workshops', '1-on-1 monthly assessment', 'Nutrition plan included', 'Free AuraFit merch pack'],
      highlight: false
    }
  ];

  const FAQS = [
    {
      question: 'Do I need to bring my own equipment?',
      answer: "No, we provide all necessary equipment including premium mats, towels, and props. However, you're always welcome to bring your own if you prefer."
    },
    {
      question: 'Are classes suitable for beginners?',
      answer: 'Absolutely. Our instructors are trained to offer modifications for all levels, and we cultivate a non-intimidating, welcoming environment to ensure everyone feels comfortable.'
    },
    {
      question: 'How do I book a session?',
      answer: 'You can easily book any class or personal training session through our website schedule or by downloading the AuraFit mobile app.'
    },
    {
      question: 'What is the cancellation policy?',
      answer: 'We ask that you cancel at least 12 hours before your scheduled class to avoid a late fee and allow waitlisted members to join.'
    }
  ];

  function renderTeam() {
    const grid = document.getElementById('team-grid');
    if (!grid) return;
    grid.innerHTML = TEAM.map(
      (m) => `<div class="team-card hover-lift">
        <div class="team-thumb">
          <img src="${m.image}" alt="${m.name}" class="cover-img" />
        </div>
        <h4 class="team-name">${m.name}</h4>
        <p class="team-role">${m.specialty}</p>
      </div>`
    ).join('');
  }

  function renderPricing() {
    const grid = document.getElementById('pricing-grid');
    if (!grid) return;
    grid.innerHTML = PLANS.map((plan) => {
      const cardCls = plan.highlight ? 'pricing-card pricing-dark' : 'pricing-card pricing-blue';
      const btnCls = plan.highlight ? 'plan-btn plan-btn-lime' : 'plan-btn plan-btn-light';
      const checkColor = plan.highlight ? '#DEFF43' : '#1F1F1F';
      const featuresHtml = plan.features
        .map(
          (f) => `<li class="plan-feature-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${checkColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px"><path d="M20 6 9 17l-5-5"></path></svg>
            <span>${f}</span>
          </li>`
        )
        .join('');

      return `<div class="${cardCls}">
        <div>
          <h3 class="plan-title" style="color:inherit">${plan.title}</h3>
          <div class="plan-price-row">
            <span class="plan-price">${plan.price}</span>
            <span class="plan-interval">${plan.interval}</span>
          </div>
          <p class="plan-desc">${plan.description}</p>
          <ul class="plan-features">${featuresHtml}</ul>
        </div>
        <button type="button" class="${btnCls}">Choose Plan</button>
      </div>`;
    }).join('');
  }

  function renderFaqs() {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = FAQS.map(
      (faq) => `<div class="faq-item">
        <button type="button" class="faq-btn" aria-expanded="false">
          <span class="faq-q">${faq.question}</span>
          <span class="faq-icon-circle" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
          </span>
        </button>
        <div class="faq-answer">
          <p>${faq.answer}</p>
        </div>
      </div>`
    ).join('');

    list.querySelectorAll('.faq-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.contains('is-open');
        list.querySelectorAll('.faq-item').forEach((el) => {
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

  function initSubscribe() {
    const form = document.getElementById('contact-subscribe-form');
    const feedback = document.getElementById('subscribe-feedback');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (feedback) {
          feedback.textContent = 'Subscribed! Welcome to the AuraFit community.';
          feedback.classList.remove('hidden');
        }
        form.reset();
      });
    }
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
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
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderTeam();
    renderPricing();
    renderFaqs();
    initSubscribe();
    initReveal();
  });
})();
