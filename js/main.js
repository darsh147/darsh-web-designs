(function () {
  const {
    BRAND,
    SOCIAL_LINKS,
    HERO_CONTENT,
    HERO_GRAPHIC,
    PROJECT_GRAPHICS,
    PROJECTS,
    SERVICE_GROUPS,
    ABOUT_CONTENT,
    WORKING_APPROACH,
    FAQ_ITEMS,
    resolveProjectUrl
  } = window.SITE_DATA;

  const ICONS = {
    arrowRight: '<svg class="icon-16 btn-icon-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    arrowLeft: '<svg class="icon-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>',
    arrowUpRight: '<svg class="project-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>',
    externalLink: '<svg class="icon-16 btn-icon-external" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
    chevronDown: '<svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>',
    check: '<svg class="icon-16" style="margin-top:0.125rem;color:#D90429" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
    mail: '<svg class="icon-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderServiceGraphic(serviceId) {
    if (serviceId === 'website-design') {
      return `<div aria-hidden="true" class="service-graphic-box">
        <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="14" width="272" height="122" rx="8" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
          <rect x="40" y="28" width="54" height="7" rx="3.5" fill="#2B2D42" />
          <rect x="220" y="29" width="24" height="5" rx="2.5" fill="#CED4DA" />
          <rect x="252" y="29" width="28" height="5" rx="2.5" fill="#D90429" />
          <line x1="40" y1="45" x2="280" y2="45" stroke="#E9ECEF" stroke-width="1.5" />
          <rect x="40" y="58" width="96" height="10" rx="3" fill="#2B2D42" />
          <rect x="40" y="74" width="76" height="7" rx="2.5" fill="#8D99AE" opacity="0.6" />
          <rect x="40" y="87" width="64" height="7" rx="2.5" fill="#CED4DA" />
          <rect x="40" y="104" width="44" height="14" rx="4" fill="#D90429" />
          <rect x="90" y="104" width="38" height="14" rx="4" fill="#F8F9FA" stroke="#CED4DA" stroke-width="1.5" />
          <rect x="156" y="56" width="124" height="64" rx="6" fill="#EDF2F4" stroke="#DEE2E6" stroke-width="1.5" />
          <path d="M174 104 C194 70, 224 106, 260 72" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round" />
          <line x1="174" y1="104" x2="208" y2="70" stroke="#8D99AE" stroke-width="1.2" stroke-dasharray="3 3" />
          <circle cx="174" cy="104" r="4" fill="#2B2D42" />
          <circle cx="208" cy="70" r="3.5" fill="#FFFFFF" stroke="#8D99AE" stroke-width="1.5" />
          <circle cx="260" cy="72" r="4.5" fill="#D90429" />
        </svg>
      </div>`;
    }
    if (serviceId === 'website-development') {
      return `<div aria-hidden="true" class="service-graphic-box">
        <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="16" width="212" height="118" rx="8" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
          <rect x="22" y="16" width="212" height="18" rx="8" fill="#F8F9FA" />
          <line x1="22" y1="34" x2="234" y2="34" stroke="#E9ECEF" stroke-width="1.5" />
          <circle cx="34" cy="25" r="2.5" fill="#CED4DA" />
          <circle cx="43" cy="25" r="2.5" fill="#CED4DA" />
          <circle cx="52" cy="25" r="2.5" fill="#CED4DA" />
          <rect x="36" y="46" width="84" height="36" rx="4" fill="#2B2D42" />
          <rect x="128" y="46" width="92" height="16" rx="4" fill="#EDF2F4" stroke="#DEE2E6" stroke-width="1" />
          <rect x="128" y="68" width="92" height="14" rx="4" fill="#EDF2F4" stroke="#DEE2E6" stroke-width="1" />
          <rect x="36" y="90" width="56" height="30" rx="4" fill="#F8F9FA" stroke="#DEE2E6" stroke-width="1" />
          <rect x="100" y="90" width="56" height="30" rx="4" fill="#F8F9FA" stroke="#DEE2E6" stroke-width="1" />
          <rect x="164" y="90" width="56" height="30" rx="4" fill="#F8F9FA" stroke="#DEE2E6" stroke-width="1" />
          <rect x="218" y="34" width="76" height="102" rx="10" fill="#FFFFFF" stroke="#2B2D42" stroke-width="2" />
          <rect x="246" y="41" width="20" height="3" rx="1.5" fill="#CED4DA" />
          <rect x="228" y="52" width="56" height="26" rx="4" fill="#2B2D42" />
          <rect x="228" y="84" width="56" height="12" rx="3" fill="#EDF2F4" />
          <rect x="228" y="102" width="56" height="12" rx="3" fill="#EDF2F4" />
          <rect x="228" y="119" width="28" height="8" rx="3" fill="#D90429" />
        </svg>
      </div>`;
    }
    if (serviceId === 'website-optimization') {
      return `<div aria-hidden="true" class="service-graphic-box">
        <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="16" width="264" height="118" rx="8" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
          <path d="M 60 100 A 44 44 0 0 1 148 100" stroke="#EDF2F4" stroke-width="10" stroke-linecap="round" />
          <path d="M 60 100 A 44 44 0 0 1 140 73" stroke="#2B2D42" stroke-width="10" stroke-linecap="round" />
          <path d="M 134 67 A 44 44 0 0 1 146 88" stroke="#D90429" stroke-width="10" stroke-linecap="round" />
          <circle cx="104" cy="100" r="6" fill="#2B2D42" />
          <line x1="104" y1="100" x2="132" y2="74" stroke="#D90429" stroke-width="3" stroke-linecap="round" />
          <rect x="176" y="88" width="18" height="28" rx="3" fill="#CED4DA" />
          <rect x="202" y="72" width="18" height="44" rx="3" fill="#8D99AE" />
          <rect x="228" y="54" width="18" height="62" rx="3" fill="#2B2D42" />
          <rect x="254" y="38" width="18" height="78" rx="3" fill="#D90429" />
          <path d="M185 78 L211 60 L237 44 L263 28" stroke="#2B2D42" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="263" cy="28" r="4" fill="#D90429" />
        </svg>
      </div>`;
    }
    return `<div aria-hidden="true" class="service-graphic-box">
      <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="16" width="268" height="118" rx="8" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
        <rect x="44" y="34" width="110" height="24" rx="5" fill="#2B2D42" />
        <circle cx="58" cy="46" r="3.5" fill="#D90429" />
        <rect x="70" y="43" width="44" height="6" rx="3" fill="#8D99AE" opacity="0.5" />
        <rect x="128" y="43" width="14" height="6" rx="3" fill="#EDF2F4" />
        <rect x="44" y="64" width="110" height="24" rx="5" fill="#EDF2F4" stroke="#DEE2E6" stroke-width="1.2" />
        <circle cx="58" cy="76" r="3.5" fill="#2B2D42" />
        <rect x="70" y="73" width="52" height="6" rx="3" fill="#8D99AE" opacity="0.6" />
        <rect x="44" y="94" width="110" height="24" rx="5" fill="#F8F9FA" stroke="#DEE2E6" stroke-width="1.2" />
        <circle cx="58" cy="106" r="3.5" fill="#8D99AE" />
        <rect x="70" y="103" width="38" height="6" rx="3" fill="#CED4DA" />
        <path d="M154 46 H182 V75 H206" stroke="#8D99AE" stroke-width="1.8" stroke-dasharray="4 3" />
        <circle cx="182" cy="75" r="3" fill="#2B2D42" />
        <rect x="206" y="34" width="72" height="84" rx="8" fill="#EDF2F4" stroke="#DEE2E6" stroke-width="1.2" />
        <circle cx="242" cy="64" r="18" fill="#FFFFFF" stroke="#2B2D42" stroke-width="2" />
        <ellipse cx="242" cy="64" rx="8" ry="18" stroke="#8D99AE" stroke-width="1.5" />
        <line x1="224" y1="64" x2="260" y2="64" stroke="#8D99AE" stroke-width="1.5" />
        <rect x="220" y="92" width="44" height="14" rx="4" fill="#D90429" />
        <path d="M236 99 L240 103 L248 95" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>`;
  }

  function renderStageGraphic(step) {
    const inner = {
      '01': `<circle cx="88" cy="48" r="24" fill="#FFFFFF" stroke="#2B2D42" stroke-width="2" />
        <circle cx="152" cy="48" r="24" fill="#FFFFFF" stroke="#8D99AE" stroke-width="2" />
        <line x1="112" y1="48" x2="128" y2="48" stroke="#D90429" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="88" cy="48" r="7" fill="#D90429" />
        <circle cx="152" cy="48" r="7" fill="#2B2D42" />`,
      '02': `<rect x="28" y="14" width="184" height="68" rx="6" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
        <rect x="44" y="26" width="44" height="44" rx="4" fill="#2B2D42" />
        <rect x="98" y="26" width="98" height="18" rx="4" fill="#EDF2F4" />
        <rect x="98" y="52" width="45" height="18" rx="4" fill="#D90429" />
        <rect x="151" y="52" width="45" height="18" rx="4" fill="#CED4DA" />`,
      '03': `<rect x="34" y="14" width="172" height="68" rx="6" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
        <circle cx="76" cy="48" r="18" fill="#2B2D42" />
        <circle cx="102" cy="48" r="18" fill="#D90429" fill-opacity="0.9" />
        <rect x="136" y="32" width="52" height="10" rx="3" fill="#2B2D42" />
        <rect x="136" y="50" width="38" height="8" rx="3" fill="#8D99AE" />`,
      '04': `<rect x="30" y="14" width="128" height="68" rx="6" fill="#FFFFFF" stroke="#2B2D42" stroke-width="1.5" />
        <rect x="44" y="28" width="100" height="10" rx="3" fill="#2B2D42" />
        <rect x="44" y="45" width="70" height="8" rx="3" fill="#CED4DA" />
        <rect x="44" y="60" width="44" height="10" rx="3" fill="#D90429" />
        <rect x="168" y="24" width="42" height="58" rx="6" fill="#FFFFFF" stroke="#2B2D42" stroke-width="1.5" />
        <rect x="176" y="34" width="26" height="16" rx="2" fill="#2B2D42" />
        <rect x="176" y="56" width="26" height="14" rx="2" fill="#EDF2F4" />`,
      '05': `<rect x="40" y="14" width="160" height="68" rx="6" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
        <path d="M84 50 L102 66 L156 28" stroke="#2B2D42" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="156" cy="28" r="6" fill="#D90429" />`,
      '06': `<rect x="34" y="20" width="172" height="56" rx="6" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
        <path d="M62 56 L108 32 L144 48 L180 24" stroke="#2B2D42" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="180" cy="24" r="6" fill="#D90429" />
        <circle cx="62" cy="56" r="4" fill="#8D99AE" />`
    }[step] || '';

    return `<div aria-hidden="true" class="stage-graphic-box">
      <svg viewBox="0 0 240 96" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>
    </div>`;
  }

  function renderAboutIntroGraphic() {
    return `<div aria-hidden="true" class="about-graphic-box">
      <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="12" width="396" height="236" rx="10" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
        <line x1="140" y1="12" x2="140" y2="248" stroke="#F1F3F5" stroke-width="1.5" />
        <line x1="280" y1="12" x2="280" y2="248" stroke="#F1F3F5" stroke-width="1.5" />
        <line x1="12" y1="130" x2="408" y2="130" stroke="#F1F3F5" stroke-width="1.5" />
        <rect x="38" y="42" width="150" height="176" rx="8" fill="#EDF2F4" stroke="#DEE2E6" stroke-width="1.5" />
        <rect x="56" y="64" width="114" height="62" rx="6" fill="#2B2D42" />
        <rect x="56" y="140" width="84" height="10" rx="3" fill="#8D99AE" />
        <rect x="56" y="158" width="108" height="8" rx="3" fill="#CED4DA" />
        <rect x="56" y="174" width="68" height="8" rx="3" fill="#CED4DA" />
        <rect x="56" y="192" width="46" height="12" rx="4" fill="#D90429" />
        <rect x="214" y="42" width="168" height="96" rx="8" fill="#F8F9FA" stroke="#DEE2E6" stroke-width="1.5" />
        <circle cx="298" cy="90" r="30" fill="#FFFFFF" stroke="#2B2D42" stroke-width="2" />
        <circle cx="298" cy="90" r="12" fill="#D90429" />
        <rect x="214" y="154" width="76" height="64" rx="8" fill="#2B2D42" />
        <rect x="304" y="154" width="78" height="64" rx="8" fill="#EDF2F4" stroke="#DEE2E6" stroke-width="1.5" />
        <line x1="322" y1="178" x2="364" y2="178" stroke="#2B2D42" stroke-width="3" stroke-linecap="round" />
        <line x1="322" y1="194" x2="352" y2="194" stroke="#8D99AE" stroke-width="3" stroke-linecap="round" />
      </svg>
    </div>`;
  }

  function renderContactSupportGraphic() {
    return `<div aria-hidden="true" class="contact-graphic-box">
      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="24" width="112" height="72" rx="8" fill="#FFFFFF" stroke="#DEE2E6" stroke-width="1.5" />
        <path d="M24 30 L76 64 L128 30" stroke="#2B2D42" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="34" y="74" width="44" height="6" rx="3" fill="#CED4DA" />
        <path d="M138 60 C158 36, 174 84, 194 60" stroke="#D90429" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 4" />
        <circle cx="166" cy="60" r="4.5" fill="#D90429" />
        <rect x="200" y="24" width="100" height="72" rx="8" fill="#2B2D42" />
        <rect x="216" y="42" width="68" height="8" rx="3" fill="#FFFFFF" />
        <rect x="216" y="58" width="52" height="6" rx="3" fill="#8D99AE" />
        <rect x="216" y="72" width="32" height="8" rx="3" fill="#D90429" />
      </svg>
    </div>`;
  }

  function renderProjectMockup(variant, title, size = 'card') {
    const isDetail = size === 'detail';
    const asset = PROJECT_GRAPHICS[variant];
    const aspectClass = isDetail ? 'aspect-16-10' : 'aspect-4-3';
    const frameClass = isDetail ? 'visual-frame visual-frame-hover visual-frame-detail' : 'visual-frame visual-frame-hover';

    return `<div class="${frameClass}">
      <div class="visual-inner">
        <div class="${aspectClass}">
          <picture>
            <source srcset="${asset.webp}" type="image/webp" />
            <img
              src="${asset.jpg}"
              width="${asset.width}"
              height="${asset.height}"
              loading="${isDetail ? 'eager' : 'lazy'}"
              decoding="async"
              alt="${escapeHtml(title)} — ${escapeHtml(asset.altContext)}"
              class="cover-img cover-img-zoom"
              onerror="this.closest('picture').outerHTML='<div aria-hidden=\\'true\\' class=\\'img-fallback\\'><div class=\\'img-fallback-box\\'></div></div>'"
            />
          </picture>
        </div>
      </div>
    </div>`;
  }

  function renderContactCta(options = {}) {
    const heading = options.heading || 'Have a project in mind?';
    const supportingText =
      options.supportingText ||
      "Let's discuss your idea and create a website that works for your business.";
    const buttonLabel = options.buttonLabel || "Let's Work Together";

    return `<section class="cta-section">
      <div class="container">
        <div class="cta-banner reveal">
          <div class="cta-banner-inner">
            <div class="cta-banner-copy">
              <h2 class="cta-banner-title">${escapeHtml(heading)}</h2>
              <p class="cta-banner-text">${escapeHtml(supportingText)}</p>
            </div>
            <div class="btn-full-sm-auto" style="flex-shrink:0">
              <a
                href="${BRAND.fiverrGigUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-primary-bright btn-lg-wide btn-full-sm-auto"
              >
                <span>${escapeHtml(buttonLabel)}</span>
                ${ICONS.externalLink}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function renderFaqSection() {
    const firstId = FAQ_ITEMS[0] ? FAQ_ITEMS[0].id : null;
    const itemsHtml = FAQ_ITEMS.map((item, index) => {
      const isOpen = item.id === firstId;
      const triggerId = `faq-trigger-${item.id}`;
      const panelId = `faq-panel-${item.id}`;
      return `<div class="faq-item reveal ${isOpen ? 'is-open' : ''}" data-faq-id="${item.id}" style="transition-delay:${index * 40}ms">
        <h3>
          <button
            id="${triggerId}"
            type="button"
            class="faq-trigger"
            aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-controls="${panelId}"
          >
            <span class="faq-question">${escapeHtml(item.question)}</span>
            <span aria-hidden="true" class="faq-icon-box">${ICONS.chevronDown}</span>
          </button>
        </h3>
        <div id="${panelId}" role="region" aria-labelledby="${triggerId}" class="faq-panel ${isOpen ? '' : 'hidden'}">
          <p class="small-text" style="font-size:clamp(0.875rem, 1vw, 1rem)">${escapeHtml(item.answer)}</p>
        </div>
      </div>`;
    }).join('');

    return `<section aria-labelledby="faq-section-heading" class="section-white border-t-soft py-section">
      <div class="container">
        <div class="grid-12">
          <div class="lg-col-4 space-y-3">
            <p class="kicker">FAQ</p>
            <h2 id="faq-section-heading" class="section-h2">Frequently asked questions.</h2>
            <p class="body-text">
              Answers to common questions about project timelines, pricing, redesigns, and getting your site launched smoothly.
            </p>
          </div>
          <div class="lg-col-8 faq-list">${itemsHtml}</div>
        </div>
      </div>
    </section>`;
  }

  function renderProjectCard(project, index, titleTag = 'h3') {
    const titleClass = titleTag === 'h2' ? 'project-title project-title-lg' : 'project-title';
    const liveHref = resolveProjectUrl(project);
    return `<article class="project-card reveal" style="transition-delay:${index * 50}ms">
      <div class="project-card-top">
        <a
          href="#/portfolio/${project.slug}"
          aria-label="View ${escapeHtml(project.title)} details"
          class="group"
          style="display:block;border-radius:0.75rem"
        >
          ${renderProjectMockup(project.mockupVariant, project.title, 'card')}
        </a>
        <div class="project-meta">
          <div class="kicker-index">${escapeHtml(project.classification)}</div>
          <a href="#/portfolio/${project.slug}" class="project-title-link">
            <${titleTag} class="${titleClass}">${escapeHtml(project.title)}</${titleTag}>
            ${ICONS.arrowUpRight}
          </a>
          <p class="small-text">${escapeHtml(project.shortDescription)}</p>
        </div>
      </div>
      <div class="project-actions">
        <a
          href="${liveHref}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-md btn-flex-1-sm-none"
        >
          <span>View Live Website</span>
          ${ICONS.externalLink}
        </a>
        <a
          href="#/portfolio/${project.slug}"
          class="btn btn-secondary btn-md-outline btn-flex-1-sm-none"
        >
          Overview
        </a>
      </div>
    </article>`;
  }

  function renderHomePage() {
    const featuredProjects = PROJECTS.filter((p) => p.featuredOnHome);
    const projectsHtml = featuredProjects.map((p, i) => renderProjectCard(p, i, 'h3')).join('');

    const servicesHtml = SERVICE_GROUPS.map((group, index) => {
      const itemsHtml = group.items
        .map((item) => `<li style="line-height:1.375">${escapeHtml(item)}</li>`)
        .join('');
      return `<div class="service-card reveal" style="transition-delay:${index * 60}ms">
        <div class="space-y-5">
          ${renderServiceGraphic(group.id)}
          <div class="space-y-2">
            <div class="kicker-index-muted">${escapeHtml(group.index)}</div>
            <h3 style="font-size:1.25rem;font-weight:700;letter-spacing:-0.025em">${escapeHtml(group.shortTitle)}</h3>
            <p class="small-text">${escapeHtml(group.summary)}</p>
          </div>
          <ul class="service-list">${itemsHtml}</ul>
        </div>
      </div>`;
    }).join('');

    const approachHtml = WORKING_APPROACH.map((stage, index) => {
      return `<div class="stage-card reveal" style="transition-delay:${index * 50}ms">
        ${renderStageGraphic(stage.step)}
        <div class="space-y-2">
          <span class="kicker-index" style="display:inline-block">${escapeHtml(stage.step)}</span>
          <h3 style="font-size:1.125rem;font-weight:700;letter-spacing:-0.025em">${escapeHtml(stage.title)}</h3>
          <p class="small-text">${escapeHtml(stage.description)}</p>
        </div>
      </div>`;
    }).join('');

    return `<div>
      <section class="section-canvas border-b-soft">
        <div class="container py-hero">
          <div class="grid-hero">
            <div class="lg-col-6 hero-copy">
              <p class="kicker">${escapeHtml(HERO_CONTENT.kicker)}</p>
              <h1 class="hero-h1">${escapeHtml(HERO_CONTENT.headline)}</h1>
              <p class="lead-text max-w-xl">${escapeHtml(HERO_CONTENT.supportingText)}</p>
              <div class="hero-actions">
                <a href="#/portfolio" class="btn btn-primary btn-lg btn-full-sm-auto">
                  <span>${escapeHtml(HERO_CONTENT.primaryCta)}</span>
                  ${ICONS.arrowRight}
                </a>
                <a
                  href="${BRAND.fiverrGigUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-secondary btn-lg btn-full-sm-auto"
                >
                  <span>${escapeHtml(HERO_CONTENT.secondaryCta)}</span>
                  ${ICONS.externalLink}
                </a>
              </div>
            </div>

            <div class="lg-col-6">
              <div class="visual-frame">
                <div class="visual-inner">
                  <div class="aspect-4-3">
                    <picture>
                      <source srcset="${HERO_GRAPHIC.webp}" type="image/webp" />
                      <img
                        src="${HERO_GRAPHIC.jpg}"
                        width="${HERO_GRAPHIC.width}"
                        height="${HERO_GRAPHIC.height}"
                        loading="eager"
                        fetchpriority="high"
                        decoding="async"
                        alt="Minimalist editorial web design illustration showing responsive layout grids and visual hierarchy"
                        class="cover-img"
                        onerror="this.closest('picture').outerHTML='<div aria-hidden=\\'true\\' class=\\'img-fallback\\'><div class=\\'img-fallback-box\\' style=\\'height:6rem;width:9rem\\'></div></div>'"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-work-heading" class="section-white">
        <div class="container py-section">
          <div class="section-header-row">
            <div class="section-header-copy">
              <h2 id="selected-work-heading" class="section-h2">Selected Work</h2>
              <p class="max-w-2xl" style="color:var(--color-ink-muted)">
                Illustrative concept and placeholder showcases demonstrating layout clarity, visual hierarchy, and responsive structure.
              </p>
            </div>
            <a href="#/portfolio" class="inline-link-arrow">
              <span>View All Projects</span>
              ${ICONS.arrowRight}
            </a>
          </div>
          <div class="grid-projects">${projectsHtml}</div>
        </div>
      </section>

      <section aria-labelledby="services-overview-heading" class="section-cool border-y-soft">
        <div class="container py-section">
          <div class="section-header-row">
            <div class="section-header-copy">
              <h2 id="services-overview-heading" class="section-h2">Services</h2>
              <p class="max-w-xl" style="color:var(--color-ink-body)">
                Focused design, development, optimization, and hosting support tailored to what your website needs.
              </p>
            </div>
            <a href="#/services" class="inline-link-arrow">
              <span>Explore Services</span>
              ${ICONS.arrowRight}
            </a>
          </div>
          <div class="grid-2">${servicesHtml}</div>
        </div>
      </section>

      <section aria-labelledby="working-approach-heading" class="section-white border-b-soft">
        <div class="container py-section">
          <div class="max-w-2xl space-y-2" style="margin-bottom:2.5rem">
            <h2 id="working-approach-heading" class="section-h2">Working Approach</h2>
            <p style="color:var(--color-ink-body)">
              A simple, transparent process from our first conversation through launch and handover.
            </p>
          </div>
          <div class="grid-3">${approachHtml}</div>
        </div>
      </section>

      ${renderContactCta()}
      ${renderFaqSection()}
    </div>`;
  }

  function renderAboutPage() {
    const introParagraphs = ABOUT_CONTENT.introParagraphs
      .map((p) => `<p class="lead-text">${escapeHtml(p)}</p>`)
      .join('');
    const approachParagraphs = ABOUT_CONTENT.approachParagraphs
      .map((p) => `<p class="body-text max-w-2xl">${escapeHtml(p)}</p>`)
      .join('');
    const whatIDoHtml = ABOUT_CONTENT.whatIDoItems
      .map((item, index) => {
        const num = String(index + 1).padStart(2, '0');
        return `<div class="pill-card reveal" style="transition-delay:${index * 30}ms">
          <span class="kicker-index">${num}</span>
          <span style="font-size:0.9375rem;font-weight:600;color:var(--color-navy)">${escapeHtml(item)}</span>
        </div>`;
      })
      .join('');
    const techHtml = ABOUT_CONTENT.technologies
      .map((tech, index) => {
        return `<div class="tech-card reveal" style="transition-delay:${index * 30}ms">${escapeHtml(tech)}</div>`;
      })
      .join('');

    return `<div>
      <section class="section-canvas border-b-soft">
        <div class="container py-page-hero">
          <div class="grid-hero">
            <div class="lg-col-7 space-y-5">
              <p class="kicker">About</p>
              <h1 class="page-h1">${escapeHtml(ABOUT_CONTENT.introHeading)}</h1>
              <div class="space-y-4">${introParagraphs}</div>
            </div>
            <div class="lg-col-5">${renderAboutIntroGraphic()}</div>
          </div>
        </div>
      </section>

      <section class="section-white border-b-soft">
        <div class="container py-section-md">
          <div class="grid-section-12 reveal">
            <div class="lg-col-4 space-y-2">
              <p class="kicker-index">01</p>
              <h2 class="sub-h2">${escapeHtml(ABOUT_CONTENT.approachHeading)}</h2>
            </div>
            <div class="lg-col-8 space-y-5">${approachParagraphs}</div>
          </div>
        </div>
      </section>

      <section class="section-cool border-b-soft">
        <div class="container py-section-md">
          <div class="grid-section-12">
            <div class="lg-col-4 space-y-2">
              <p class="kicker-index">02</p>
              <h2 class="sub-h2">${escapeHtml(ABOUT_CONTENT.whatIDoHeading)}</h2>
            </div>
            <div class="lg-col-8 what-i-do-grid">${whatIDoHtml}</div>
          </div>
        </div>
      </section>

      <section class="section-white border-b-soft">
        <div class="container py-section-md">
          <div class="grid-section-12">
            <div class="lg-col-4 space-y-3">
              <p class="kicker-index">03</p>
              <h2 class="sub-h2">${escapeHtml(ABOUT_CONTENT.skillsHeading)}</h2>
              <p class="body-text">${escapeHtml(ABOUT_CONTENT.skillsIntro)}</p>
            </div>
            <div class="lg-col-8 space-y-6">
              <div class="tech-grid">${techHtml}</div>
              <div class="note-box">
                <p class="body-text">${escapeHtml(ABOUT_CONTENT.skillsFocusNote)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-cool border-b-soft py-section-md">
        <div class="container">
          <div class="philosophy-card reveal">
            <div class="max-w-3xl space-y-4">
              <h2 style="font-size:0.875rem;font-weight:600;color:var(--color-accent)">
                ${escapeHtml(ABOUT_CONTENT.philosophyHeading)}
              </h2>
              <p class="sub-h2" style="line-height:1.375">
                ${escapeHtml(ABOUT_CONTENT.philosophyStatement)}
              </p>
            </div>
          </div>
        </div>
      </section>

      ${renderContactCta({
        heading: 'Ready to discuss your website?',
        supportingText: 'Share a few details about your goals and we can plan the right approach together.',
        buttonLabel: 'Get in Touch'
      })}
    </div>`;
  }

  function renderServicesPage() {
    const groupsHtml = SERVICE_GROUPS.map((group, index) => {
      const itemsHtml = group.items
        .map(
          (item) => `<li style="display:flex;align-items:flex-start;gap:0.625rem">
            <span aria-hidden="true" class="bullet-dot"></span>
            <span>${escapeHtml(item)}</span>
          </li>`
        )
        .join('');
      const deliverablesHtml = group.deliverables
        .map(
          (del) => `<li style="display:flex;align-items:flex-start;gap:0.625rem">
            ${ICONS.check}
            <span>${escapeHtml(del)}</span>
          </li>`
        )
        .join('');

      return `<div class="service-detail-row reveal" style="transition-delay:${index * 40}ms">
        <div class="lg-col-5 space-y-5">
          ${renderServiceGraphic(group.id)}
          <div class="space-y-3">
            <span class="kicker-index" style="display:inline-block">${escapeHtml(group.index)}</span>
            <h2 class="sub-h2">${escapeHtml(group.title)}</h2>
            <p class="body-text">${escapeHtml(group.summary)}</p>
          </div>
        </div>
        <div class="lg-col-7 grid-2">
          <div class="service-subcard service-subcard-canvas">
            <h3 style="font-size:0.875rem;font-weight:700">Focus Areas</h3>
            <ul class="space-y-3" style="font-size:0.875rem;color:var(--color-ink-body)">${itemsHtml}</ul>
          </div>
          <div class="service-subcard service-subcard-white">
            <h3 style="font-size:0.875rem;font-weight:700">Key Deliverables</h3>
            <ul class="space-y-3" style="font-size:0.875rem;color:var(--color-ink-body)">${deliverablesHtml}</ul>
          </div>
        </div>
      </div>`;
    }).join('');

    return `<div>
      <section class="section-canvas border-b-soft">
        <div class="container py-page-hero">
          <div class="max-w-3xl space-y-5">
            <p class="kicker">Services</p>
            <h1 class="page-h1">Practical web design and development services.</h1>
            <p class="lead-text">
              Every project is scoped around what your business actually needs — from designing a brand-new site or refining an existing website to handling hosting, domain configuration, and launch deployment.
            </p>
          </div>
        </div>
      </section>

      <section class="section-white">
        <div class="container services-divide">${groupsHtml}</div>
      </section>

      ${renderContactCta({
        heading: 'Not sure which service fits best?',
        supportingText: "Tell me about your website goals and I'll recommend a clear, practical scope.",
        buttonLabel: 'Discuss Your Requirements'
      })}
    </div>`;
  }

  function renderPortfolioPage() {
    const cardsHtml = PROJECTS.map((p, i) => renderProjectCard(p, i, 'h2')).join('');
    return `<div>
      <section class="section-canvas border-b-soft">
        <div class="container py-page-hero">
          <div class="max-w-3xl space-y-4">
            <p class="kicker">Portfolio</p>
            <h1 class="page-h1">Selected website work &amp; concepts.</h1>
            <p class="lead-text">
              Each entry below is currently presented as a clearly labelled concept or placeholder layout preview, structured so real screenshots and live links fit straight in.
            </p>
          </div>
        </div>
      </section>

      <section class="section-white">
        <div class="container py-section-md">
          <div class="grid-projects">${cardsHtml}</div>
        </div>
      </section>

      ${renderContactCta()}
    </div>`;
  }

  function renderProjectDetailPage(slug) {
    const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
    const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
    const nextProject = PROJECTS[(Math.max(0, projectIndex) + 1) % PROJECTS.length];
    const liveHref = resolveProjectUrl(project);

    return `<div>
      <section class="section-canvas border-b-soft">
        <div class="container py-hero">
          <div class="space-y-6">
            <a href="#/portfolio" class="inline-link-arrow" style="color:var(--color-ink-body)">
              ${ICONS.arrowLeft}
              <span>Back to Portfolio</span>
            </a>

            <div style="display:flex;flex-direction:column;justify-content:space-between;gap:1.5rem" class="detail-header-flex">
              <div class="max-w-3xl space-y-4">
                <div style="font-size:0.875rem;font-weight:600;color:var(--color-accent)">
                  ${escapeHtml(project.classification)}
                </div>
                <h1 class="page-h1">${escapeHtml(project.title)}</h1>
                <p class="lead-text">${escapeHtml(project.shortDescription)}</p>
              </div>
              <div class="btn-full-sm-auto" style="flex-shrink:0">
                <a
                  href="${liveHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary btn-lg btn-full-sm-auto"
                >
                  <span>View Live Website</span>
                  ${ICONS.externalLink}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-white border-b-soft">
        <div class="container" style="padding-top:2.5rem;padding-bottom:2.5rem">
          ${renderProjectMockup(project.mockupVariant, project.title, 'detail')}
          <p style="margin-top:1rem;font-size:0.75rem;color:var(--color-ink-muted)">
            ${escapeHtml(project.placeholderNote)}
          </p>
        </div>
      </section>

      <section class="section-canvas">
        <div class="container py-section-md">
          <div class="grid-hero" style="align-items:start">
            <div class="lg-col-8 space-y-10">
              <div class="space-y-3">
                <h2 style="font-size:1.25rem;font-weight:700;letter-spacing:-0.025em">Project Overview</h2>
                <p class="body-text">${escapeHtml(project.overview)}</p>
              </div>
              <div class="space-y-3">
                <h2 style="font-size:1.25rem;font-weight:700;letter-spacing:-0.025em">Challenge &amp; Objective</h2>
                <p class="body-text">${escapeHtml(project.challenge)}</p>
              </div>
            </div>
            <aside class="lg-col-4">
              <div class="service-subcard service-subcard-white">
                <h2 style="font-size:1rem;font-weight:700">Live Project Preview</h2>
                <p class="small-text">
                  Explore the live website experience, responsive layout, and interactive flow in a new browser tab.
                </p>
                <a
                  href="${liveHref}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary btn-lg btn-full"
                >
                  <span>View Live Website</span>
                  ${ICONS.externalLink}
                </a>
              </div>
            </aside>
          </div>

          <div style="margin-top:3rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;border-top:1px solid var(--color-border-soft);padding-top:2rem">
            <span style="font-size:0.875rem;color:var(--color-ink-muted)">Next Showcase</span>
            <a href="#/portfolio/${nextProject.slug}" class="inline-link-arrow" style="font-size:1rem;font-weight:700">
              <span>${escapeHtml(nextProject.title)}</span>
              ${ICONS.arrowRight}
            </a>
          </div>
        </div>
      </section>

      ${renderContactCta()}
    </div>`;
  }

  function renderContactPage() {
    const socialHtml = SOCIAL_LINKS.map(
      (s) => `<a href="${s.href}" target="_blank" rel="noopener noreferrer" class="footer-nav-link">${escapeHtml(s.label)}</a>`
    ).join('');

    return `<div>
      <section class="section-canvas border-b-soft">
        <div class="container py-page-hero">
          <div class="max-w-2xl space-y-4">
            <p class="kicker">Contact</p>
            <h1 class="page-h1">Let&apos;s work together on Fiverr.</h1>
            <p class="lead-text">
              Project inquiries and bookings are handled directly through my Fiverr gig so we can scope your website clearly from the start.
            </p>
          </div>
        </div>
      </section>

      <section class="section-white">
        <div class="container py-section-md">
          <div class="grid-hero" style="align-items:start">
            <div class="lg-col-7">
              <div class="contact-card">
                <div class="space-y-3">
                  <p style="font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--color-accent)">
                    Project Inquiries &amp; Orders
                  </p>
                  <h2 style="font-size:1.5rem;font-weight:700;letter-spacing:-0.025em">
                    Continue to my Fiverr Gig
                  </h2>
                  <p class="body-text">
                    Review service packages, send a message with your website goals, and place an order directly on Fiverr. Whether you need a new business website, landing page, redesign, or hosting setup, we can kick things off there.
                  </p>
                </div>
                <div class="hero-actions" style="padding-top:0.5rem">
                  <a
                    href="${BRAND.fiverrGigUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-primary btn-lg-wide btn-full-sm-auto"
                  >
                    <span>Book on Fiverr</span>
                    ${ICONS.externalLink}
                  </a>
                  <a
                    href="mailto:${BRAND.email}"
                    class="btn btn-secondary btn-lg btn-full-sm-auto"
                  >
                    ${ICONS.mail}
                    <span>Email Directly</span>
                  </a>
                </div>
              </div>
            </div>

            <aside class="lg-col-5 space-y-6">
              <div class="service-subcard service-subcard-white" style="gap:1.25rem">
                ${renderContactSupportGraphic()}
                <h2 style="font-size:1.125rem;font-weight:700">What to expect</h2>
                <ul class="space-y-3 small-text">
                  <li>Share a short overview of your business and what you want your website to achieve.</li>
                  <li>We can review whether a new design, full build, focused redesign, or hosting setup makes the most sense.</li>
                  <li>No complex brief is needed to start — a few clear sentences on Fiverr is plenty.</li>
                </ul>
              </div>

              <div class="note-box space-y-4">
                <h2 style="font-size:0.875rem;font-weight:700">Direct Contact &amp; Profiles</h2>
                <div class="space-y-2">
                  <p style="font-size:0.75rem;font-weight:500;color:var(--color-ink-muted)">Email</p>
                  <a href="mailto:${BRAND.email}" class="footer-email" style="font-weight:600;word-break:break-all">
                    ${BRAND.email}
                  </a>
                </div>
                <div style="border-top:1px solid var(--color-border-soft);padding-top:0.75rem" class="space-y-2">
                  <p style="font-size:0.75rem;font-weight:500;color:var(--color-ink-muted)">Elsewhere</p>
                  <div class="footer-social-nav">${socialHtml}</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>`;
  }

  function parseHashRoute() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const normalized = raw.replace(/\/+$/, '') || '/';
    if (normalized === '/') return { page: 'home' };
    if (normalized === '/about') return { page: 'about' };
    if (normalized === '/services') return { page: 'services' };
    if (normalized === '/portfolio') return { page: 'portfolio' };
    if (normalized.startsWith('/portfolio/')) {
      const slug = normalized.slice('/portfolio/'.length);
      return slug ? { page: 'project-detail', slug } : { page: 'portfolio' };
    }
    if (normalized === '/contact') return { page: 'contact' };
    return { page: 'home' };
  }

  function updateMeta(route) {
    const metaDesc = document.querySelector('meta[name="description"]');
    let title = 'Darsh Web Designs — Web Design, Development & Hosting';
    let desc =
      'Thoughtful website design, responsive development, optimization, and hosting setup by Darsh Web Designs for businesses seeking a clear, modern online presence.';

    if (route.page === 'about') {
      title = 'About Darsh — Independent Web Designer & Developer';
      desc =
        'Meet Darsh, an independent web designer crafting thoughtful business websites, landing pages, redesigns, and hosting solutions with precision.';
    } else if (route.page === 'services') {
      title = 'Web Design, Development & Hosting Services — Darsh';
      desc =
        'Website design, responsive front-end development, redesign optimization, and hosting, deployment & domain setup by Darsh Web Designs.';
    } else if (route.page === 'portfolio') {
      title = 'Portfolio & Selected Concepts — Darsh Web Designs';
      desc =
        'Browse website design and development projects by Darsh Web Designs, showcasing clear typography, responsive structure, and modern layouts.';
    } else if (route.page === 'project-detail') {
      const project = PROJECTS.find((p) => p.slug === route.slug) || PROJECTS[0];
      title = `${project.title} — Darsh Web Designs`;
      desc = `${project.shortDescription} Explore this responsive website design concept by Darsh Web Designs.`;
    } else if (route.page === 'contact') {
      title = 'Contact Darsh Web Designs — Book on Fiverr';
      desc =
        'Start your website design, responsive development, redesign, or hosting setup project with Darsh Web Designs via Fiverr or email.';
    }

    document.title = title;
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }

  function updateActiveNav(currentPage) {
    document.querySelectorAll('[data-nav]').forEach((link) => {
      const target = link.getAttribute('data-nav');
      const active =
        target === currentPage || (target === 'portfolio' && currentPage === 'project-detail');
      if (link.classList.contains('nav-link') || link.classList.contains('mobile-nav-link')) {
        link.classList.toggle('is-active', active);
        if (active) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    });
  }

  function setupRevealObserver() {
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
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  function setupFaqAccordion() {
    document.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const currentItem = btn.closest('.faq-item');
        const isOpen = currentItem.classList.contains('is-open');

        document.querySelectorAll('.faq-item').forEach((item) => {
          item.classList.remove('is-open');
          const trigger = item.querySelector('.faq-trigger');
          const panel = item.querySelector('.faq-panel');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
          if (panel) panel.classList.add('hidden');
        });

        if (!isOpen) {
          currentItem.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          const panel = currentItem.querySelector('.faq-panel');
          if (panel) panel.classList.remove('hidden');
        }
      });
    });
  }

  function renderApp() {
    const route = parseHashRoute();
    const pageRoot = document.getElementById('page-root');
    if (!pageRoot) return;

    let html = '';
    if (route.page === 'home') html = renderHomePage();
    else if (route.page === 'about') html = renderAboutPage();
    else if (route.page === 'services') html = renderServicesPage();
    else if (route.page === 'portfolio') html = renderPortfolioPage();
    else if (route.page === 'project-detail') html = renderProjectDetailPage(route.slug);
    else if (route.page === 'contact') html = renderContactPage();

    pageRoot.classList.remove('page-transition');
    void pageRoot.offsetWidth;
    pageRoot.innerHTML = html;
    pageRoot.classList.add('page-transition');

    updateMeta(route);
    updateActiveNav(route.page);
    setupRevealObserver();
    setupFaqAccordion();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function initHeaderAndFooter() {
    const footerSocial = document.getElementById('footer-social-links');
    if (footerSocial) {
      footerSocial.innerHTML = SOCIAL_LINKS.map(
        (s) =>
          `<a href="${s.href}" target="_blank" rel="noopener noreferrer" class="footer-social-link">${escapeHtml(s.label)}</a>`
      ).join('');
    }
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = String(BRAND.copyrightYear);

    const header = document.getElementById('site-header');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-navigation-menu');
    const iconMenu = document.getElementById('icon-menu');
    const iconClose = document.getElementById('icon-close');

    function setMobileOpen(open) {
      if (!mobileMenu || !toggleBtn) return;
      mobileMenu.classList.toggle('hidden', !open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (iconMenu) iconMenu.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
        setMobileOpen(!isOpen);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    });

    document.addEventListener('pointerdown', (e) => {
      if (header && !header.contains(e.target)) {
        setMobileOpen(false);
      }
    });

    if (mobileMenu) {
      mobileMenu.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setMobileOpen(false));
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndFooter();
    renderApp();
    window.addEventListener('hashchange', renderApp);
  });
})();
