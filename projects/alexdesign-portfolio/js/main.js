(function () {
  const SKILLS = [
    { name: 'Figma & UI/UX', percentage: 95, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path></svg>' },
    { name: 'Adobe Illustrator', percentage: 80, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"></path><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"></path><path d="m2.3 2.3 7.286 7.286"></path><circle cx="11" cy="11" r="2"></circle></svg>' },
    { name: 'Adobe Photoshop', percentage: 85, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>' },
    { name: 'Webflow', percentage: 75, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>' },
    { name: 'Wireframing', percentage: 90, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>' },
    { name: 'Prototyping', percentage: 85, icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon><line x1="12" x2="12" y1="22" y2="15.5"></line><polyline points="22 8.5 12 15.5 2 8.5"></polyline><polyline points="2 15.5 12 8.5 22 15.5"></polyline><line x1="12" x2="12" y1="2" y2="8.5"></line></svg>' }
  ];

  const EXPERIENCE = [
    { title: 'Senior UI/UX Designer', company: 'Creative Agency', date: '2021 - Present' },
    { title: 'Mid-level UX Designer', company: 'Tech Startup Inc.', date: '2019 - 2021' },
    { title: 'Junior Web Designer', company: 'Design Studio LLC', date: '2017 - 2019' }
  ];

  const EDUCATION = [
    { title: 'Master of Design', company: 'University of Arts', date: '2015 - 2017' },
    { title: 'Bachelor of Fine Arts', company: 'Design Institute', date: '2011 - 2015' }
  ];

  const PROJECTS = [
    { id: 1, title: 'Finance Dashboard UI', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'E-commerce Website', category: 'Web Design', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Health App Redesign', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: 'Agency Branding', category: 'Branding', image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800' },
    { id: 5, title: 'Travel Landing Page', category: 'Web Design', image: 'https://images.unsplash.com/photo-1473691955023-da1c49c95c78?auto=format&fit=crop&q=80&w=800' },
    { id: 6, title: 'Banking App Concept', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800' }
  ];

  const POSTS = [
    { id: 1, title: '10 Typography Rules to elevate your design', date: 'Oct 12, 2023', category: 'Design Tips', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600' },
    { id: 2, title: 'How to create a design system from scratch', date: 'Nov 05, 2023', category: 'UI/UX', image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=600' },
    { id: 3, title: 'The importance of user research in product design', date: 'Dec 18, 2023', category: 'Research', image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600' }
  ];

  const BRIEFCASE_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>';
  const GRAD_CAP_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>';

  function initHeader() {
    const header = document.getElementById('site-header');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');

    window.addEventListener('scroll', () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
    });

    function setMobileOpen(open) {
      if (!mobileNav || !toggleBtn) return;
      mobileNav.classList.toggle('hidden', !open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = !mobileNav.classList.contains('hidden');
        setMobileOpen(!isOpen);
      });
    }

    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setMobileOpen(false));
      });
    }
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;
    grid.innerHTML = SKILLS.map(
      (s) => `<div class="skill-item">
        <div class="skill-header">
          <span class="skill-icon">${s.icon}</span>
          <span class="skill-name">${s.name}</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" data-width="${s.percentage}%"></div>
        </div>
      </div>`
    ).join('');
  }

  function renderTimeline(tab) {
    const list = document.getElementById('timeline-list');
    if (!list) return;
    const data = tab === 'education' ? EDUCATION : EXPERIENCE;
    const icon = tab === 'education' ? GRAD_CAP_ICON : BRIEFCASE_ICON;
    list.innerHTML = data
      .map(
        (item) => `<div class="timeline-item">
          <div class="timeline-icon-circle">${icon}</div>
          <div class="timeline-row">
            <h3 class="timeline-title">${item.title}</h3>
            <span class="timeline-date">${item.date}</span>
          </div>
          <span style="color:var(--brand-slate)">${item.company}</span>
        </div>`
      )
      .join('');
  }

  function initResumeTabs() {
    renderTimeline('experience');
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderTimeline(btn.getAttribute('data-tab'));
      });
    });
  }

  function renderPortfolio(filter = 'All') {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;
    const list = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    grid.innerHTML = list
      .map(
        (p) => `<div class="portfolio-card">
          <div class="portfolio-thumb">
            <img src="${p.image}" alt="${p.title}" class="cover-img" />
            <div class="portfolio-overlay">
              <button type="button" class="portfolio-overlay-btn" aria-label="View ${p.title}">↗</button>
            </div>
          </div>
          <div class="portfolio-body">
            <span class="portfolio-cat">${p.category}</span>
            <h3 class="portfolio-title">${p.title}</h3>
          </div>
        </div>`
      )
      .join('');
  }

  function initPortfolioFilters() {
    renderPortfolio('All');
    const pills = document.querySelectorAll('.filter-pill');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        renderPortfolio(pill.getAttribute('data-filter'));
      });
    });

    const viewAllBtn = document.getElementById('view-all-projects-btn');
    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', () => {
        pills.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-filter') === 'All'));
        renderPortfolio('All');
      });
    }
  }

  function renderBlog() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;
    grid.innerHTML = POSTS.map(
      (post) => `<div class="blog-card reveal">
        <div class="blog-thumb">
          <img src="${post.image}" alt="${post.title}" class="cover-img" />
          <div class="blog-badge">${post.category}</div>
        </div>
        <div class="blog-body">
          <span class="blog-date">${post.date}</span>
          <h3 class="blog-title">${post.title}</h3>
          <div class="blog-footer">
            <a href="#blog" class="blog-read-link">Read Article</a>
            <svg class="blog-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
          </div>
        </div>
      </div>`
    ).join('');
  }

  function initFormsAndActions() {
    const contactForm = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (feedback) {
          feedback.textContent = 'Thank you! Your message has been received.';
          feedback.classList.remove('hidden');
        }
        contactForm.reset();
      });
    }

    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterForm.reset();
      });
    }

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function initRevealAndSkillBars() {
    const reveals = document.querySelectorAll('.reveal');
    const fills = document.querySelectorAll('.skill-fill');

    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      fills.forEach((f) => { f.style.width = f.getAttribute('data-width'); });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('.skill-fill').forEach((f) => {
              f.style.width = f.getAttribute('data-width');
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    renderSkills();
    initResumeTabs();
    initPortfolioFilters();
    renderBlog();
    initFormsAndActions();
    initRevealAndSkillBars();
  });
})();
