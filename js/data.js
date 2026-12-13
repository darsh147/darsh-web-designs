(function () {
  /**
   * Deployment URL Configuration
   * - mode: 'relative' (default) uses `projects/<folder>/index.html`, which works
   *   seamlessly both locally (file:// or localhost) AND on GitHub Pages when you
   *   drag-and-drop or push this entire folder to a single repository.
   * - mode: 'github-separate' uses each project's `githubUrl` if you ever host
   *   each showcase website in its own separate GitHub repository.
   */
  const DEPLOYMENT_CONFIG = {
    mode: 'relative', // 'relative' | 'github-separate'
    githubUsername: 'darshbutala'
  };

  function resolveProjectUrl(project) {
    if (DEPLOYMENT_CONFIG.mode === 'github-separate') {
      return project.githubUrl;
    }
    return `projects/${project.localFolder}/index.html`;
  }

  window.SITE_DATA = {
    DEPLOYMENT_CONFIG,
    resolveProjectUrl,

    BRAND: {
      name: 'Darsh Web Designs',
      descriptor: 'Website design and development',
      designerName: 'Darsh',
      email: 'darsbutala.dc@gmail.com',
      fiverrGigUrl: 'https://www.fiverr.com/s/gvNl3VE',
      copyrightYear: 2026
    },

    SOCIAL_LINKS: [
      { label: 'Fiverr', href: 'https://www.fiverr.com/s/gvNl3VE' },
      { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~01785c92e110cbc311?mp_source=share' },
      { label: 'Contra', href: 'https://contra.com/darsh_butala?referralExperimentNid=DEFAULT_REFERRAL_PROGRAM&referrerUsername=darsh_butala' },
      { label: 'Freelancer', href: 'https://www.freelancer.in/u/Darsh015?sb=t' },
      { label: 'Behance', href: 'https://www.behance.net/darshbutala' },
      { label: 'Dribbble', href: 'https://dribbble.com/darsh_15' }
    ],

    HERO_CONTENT: {
      kicker: 'Darsh Web Designs · Independent Web Design',
      headline: 'I design websites that make businesses stand out.',
      supportingText:
        'Thoughtful website design and development for brands and businesses that want a clear, modern, and memorable online presence.',
      primaryCta: 'View My Work',
      secondaryCta: "Let's Talk"
    },

    HERO_GRAPHIC: {
      webp: 'assets/images/hero_2d_editorial_1794756607016.webp',
      jpg: 'assets/images/hero_2d_editorial_1794756607016.jpg',
      width: 960,
      height: 717
    },

    PROJECT_GRAPHICS: {
      'alexdesign-portfolio': {
        webp: 'assets/images/project_alexdesign.png',
        jpg: 'assets/images/project_alexdesign.png',
        width: 1280,
        height: 960,
        altContext: 'AlexDesign UI/UX designer portfolio website preview'
      },
      finnova: {
        webp: 'assets/images/project_finnova.png',
        jpg: 'assets/images/project_finnova.png',
        width: 1280,
        height: 960,
        altContext: 'FinNova modern fintech banking platform website preview'
      },
      'novacare-clinic': {
        webp: 'assets/images/project_novacare.png',
        jpg: 'assets/images/project_novacare.png',
        width: 1280,
        height: 960,
        altContext: 'NovaCare Clinic healthcare website preview'
      },
      'aurafit-wellness': {
        webp: 'assets/images/project_aurafit.png',
        jpg: 'assets/images/project_aurafit.png',
        width: 1280,
        height: 960,
        altContext: 'AuraFit Wellness fitness and yoga studio website preview'
      },
      'zenith-design': {
        webp: 'assets/images/project_zenith.png',
        jpg: 'assets/images/project_zenith.png',
        width: 1280,
        height: 960,
        altContext: 'Zenith Design interior and architectural studio website preview'
      }
    },

    PROJECTS: [
      {
        slug: 'alexdesign-portfolio',
        title: 'AlexDesign Portfolio',
        classification: 'Portfolio Showcase',
        category: 'Website Design',
        shortDescription:
          'A warm, editorial UI/UX designer portfolio featuring arch-framed photography, interactive project filtering, and a tabbed resume timeline.',
        featuredOnHome: true,
        mockupVariant: 'alexdesign-portfolio',
        localFolder: 'alexdesign-portfolio',
        githubUrl: `https://${DEPLOYMENT_CONFIG.githubUsername}.github.io/alexdesign-portfolio/`,
        overview:
          'Designed and built as a personal showcase for a product and UI/UX designer. The site pairs a warm cream and crisp white canvas with high-contrast orange accents, arch-masked portraits, animated skill meters, an interactive Experience/Education switcher, and a filterable portfolio grid.',
        challenge:
          'Personal portfolios often feel cluttered when trying to present bio, skills, work history, case studies, and contact forms on one page. I solved this by structuring clear visual rhythms—alternating cream and white surfaces, grouping resume history behind a compact tab toggle, and using category pills so visitors can scan relevant work immediately.',
        placeholderNote: 'Live Interactive Showcase — Built with standalone HTML, CSS, and vanilla JavaScript.'
      },
      {
        slug: 'finnova-banking',
        title: 'FinNova Banking',
        classification: 'Fintech Platform',
        category: 'Website Development',
        shortDescription:
          'A high-trust digital banking landing page featuring interactive UI mockups, sticky feature storytelling, and clear conversion pathways.',
        featuredOnHome: true,
        mockupVariant: 'finnova',
        localFolder: 'finnova',
        githubUrl: `https://${DEPLOYMENT_CONFIG.githubUsername}.github.io/finnova/`,
        overview:
          'A modern fintech and borderless banking platform website built around a deep navy and crisp white palette with bold coral-red CTAs. It showcases live balance cards, virtual card management, a cascading phone and physical-card showcase, interactive spending graphs, savings goals, and masonry customer reviews.',
        challenge:
          'Financial products need to communicate security and capability without overwhelming visitors with dense text. I tackled this by pairing sticky narrative columns with scannable 2x2 feature cards and visual UI widgets (spending bars, goal progress, quick-send) that demonstrate product value at a glance.',
        placeholderNote: 'Live Interactive Showcase — Built with standalone HTML, CSS, and vanilla JavaScript.'
      },
      {
        slug: 'novacare-clinic',
        title: 'NovaCare Clinic',
        classification: 'Healthcare Website',
        category: 'Website Design',
        shortDescription:
          'A trustworthy, patient-first medical clinic website featuring department cards, specialist profiles, appointment booking, and an interactive FAQ.',
        featuredOnHome: true,
        mockupVariant: 'novacare-clinic',
        localFolder: 'novacare-clinic',
        githubUrl: `https://${DEPLOYMENT_CONFIG.githubUsername}.github.io/novacare-clinic/`,
        overview:
          'A comprehensive healthcare clinic web experience built with calming medical blues, clean white cards, and clear typography. Key sections include specialized medical departments, an alternating 3-step care process timeline, specialist doctor profiles with hover contact actions, patient testimonials, and a consultation request form.',
        challenge:
          'Healthcare websites must balance clinical credibility with warmth and effortless navigation for patients of all ages. I organized the information hierarchy around immediate trust signals (patient ratings, specialist counts), scannable department cards, and a clean appointment form paired with an accessible FAQ accordion.',
        placeholderNote: 'Live Interactive Showcase — Built with standalone HTML, CSS, and vanilla JavaScript.'
      },
      {
        slug: 'aurafit-wellness',
        title: 'AuraFit Wellness',
        classification: 'Wellness & Fitness',
        category: 'Website Design',
        shortDescription:
          'An energetic, modern wellness studio site using a floating pill navbar, bento-grid reviews, bold lime accents, and 3-tier membership pricing.',
        featuredOnHome: true,
        mockupVariant: 'aurafit-wellness',
        localFolder: 'aurafit-wellness',
        githubUrl: `https://${DEPLOYMENT_CONFIG.githubUsername}.github.io/aurafit-wellness/`,
        overview:
          'A contemporary fitness and mindful movement studio website combining soft sky-blue, electric lime, and deep charcoal surfaces. It features a floating dark pill navigation bar, a 3-column hero visual grid, 4-card service offerings, instructor profiles, a 4-column bento review grid, transparent pricing tiers, and a collapsible FAQ.',
        challenge:
          'Fitness studios often rely on dark, aggressive templates that alienate beginners. The objective here was to craft an inviting, editorial wellness aesthetic using generous rounded corners, balanced whitespace, and clear pricing comparisons while keeping high-energy callouts focused on action.',
        placeholderNote: 'Live Interactive Showcase — Built with standalone HTML, CSS, and vanilla JavaScript.'
      },
      {
        slug: 'zenith-design-studio',
        title: 'Zenith Design Studio',
        classification: 'Architecture & Interiors',
        category: 'Website Optimization',
        shortDescription:
          'An editorial interior and architectural design studio site featuring a seamless logo marquee, asymmetric image grids, and sticky client reviews.',
        featuredOnHome: false,
        mockupVariant: 'zenith-design',
        localFolder: 'zenith-design',
        githubUrl: `https://${DEPLOYMENT_CONFIG.githubUsername}.github.io/zenith-design/`,
        overview:
          'A refined architectural and interior design studio website crafted with warm cream backgrounds, soft stone surfaces, and terracotta-coral accents. Highlights include an infinite studio partner ticker, an asymmetric 12-column about grid, full-bleed editorial banners, a flagship residence case study, a 3-stage process breakdown, and an architectural journal.',
        challenge:
          'Architecture portfolios depend heavily on large-format photography, which can easily crowd out project storytelling or slow down browsing. I solved this by framing hero and case-study imagery in disciplined aspect ratios, pairing sticky review headings with masonry cards, and keeping typography restrained and legible across all viewports.',
        placeholderNote: 'Live Interactive Showcase — Built with standalone HTML, CSS, and vanilla JavaScript.'
      }
    ],

    SERVICE_GROUPS: [
      {
        id: 'website-design',
        index: '01',
        title: 'Website Design',
        shortTitle: 'Website Design',
        summary:
          'Clear, contemporary website and landing page designs tailored to reflect your brand and guide visitors toward taking action.',
        items: [
          'Website and landing page design',
          'UI/UX design',
          'Website redesign and visual improvements'
        ],
        deliverables: [
          'Structured page layouts and visual hierarchy',
          'Desktop, tablet, and mobile responsive views',
          'Consistent typography, colour, and component system',
          'Clean design handoff ready for development'
        ]
      },
      {
        id: 'website-development',
        index: '02',
        title: 'Website Development',
        shortTitle: 'Website Development',
        summary:
          'Responsive, reliable websites built to match the approved design and perform smoothly across modern browsers and devices.',
        items: [
          'Landing page development',
          'Business website development',
          'Custom website development'
        ],
        deliverables: [
          'Mobile-friendly, responsive front-end build',
          'Accessible navigation, forms, and interactive states',
          'Clean semantic structure and fast page rendering',
          'Launch support and post-build walkthrough'
        ]
      },
      {
        id: 'website-optimization',
        index: '03',
        title: 'Website Redesign & Optimization',
        shortTitle: 'Website Optimization',
        summary:
          'Focused improvements to existing websites — tightening visual presentation, usability, page speed, and foundational on-page SEO.',
        items: [
          'Website performance improvements',
          'Basic on-page SEO improvements',
          'Website updates and refinements'
        ],
        deliverables: [
          'Visual cleanup and layout consistency fixes',
          'Semantic headings, titles, and meta descriptions',
          'Image sizing and page performance refinements',
          'Ongoing content and layout updates as needed'
        ]
      },
      {
        id: 'hosting-deployment',
        index: '04',
        title: 'Hosting, Deployment & Domain Setup',
        shortTitle: 'Hosting, Deployment & Domain Setup',
        summary:
          'Reliable hosting setup, domain configuration, SSL security, and smooth deployment handled end-to-end so you never have to worry about the technical setup.',
        items: [
          'Reliable cloud & static hosting setup',
          'Custom domain & DNS configuration',
          'SSL certificates & smooth launch deployment'
        ],
        deliverables: [
          'Production hosting setup and configuration',
          'Custom domain connection and DNS record management',
          'HTTPS / SSL security certificate provisioning',
          'Zero-downtime launch deployment and verification'
        ]
      }
    ],

    ABOUT_CONTENT: {
      introHeading: 'Designing thoughtful websites for businesses and people.',
      introParagraphs: [
        "I'm Darsh, an independent web designer passionate about creating websites that bring together thoughtful design, functionality, and simplicity.",
        'I work with startups, small businesses, entrepreneurs, and individuals to build websites that represent their identity, communicate their ideas, and establish a meaningful online presence.'
      ],
      approachHeading: 'My Approach',
      approachParagraphs: [
        "I believe a good website should do more than look visually appealing. It should communicate effectively, provide a seamless browsing experience, and make it easy for visitors to find what they're looking for.",
        'My approach combines creative thinking with a structured, detail-oriented mindset. With a background in aerospace engineering, I naturally value precision, problem-solving, and attention to detail — qualities I bring into my website design and development work.',
        "Whether it's building a website from scratch or improving an existing one, my focus remains on creating something purposeful, functional, and visually refined."
      ],
      whatIDoHeading: 'What I Do',
      whatIDoItems: [
        'Website Design & Development',
        'Business & Corporate Websites',
        'Portfolio & Personal Websites',
        'E-commerce Websites',
        'Landing Pages',
        'Website Redesigns',
        'Website Maintenance',
        'Hosting, Deployment & Domain Setup'
      ],
      skillsHeading: 'Skills & Technologies',
      skillsIntro: 'I work primarily with the core technologies of the web:',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Figma', 'Framer', 'Wix', 'Webflow'],
      skillsFocusNote:
        'I also focus on responsive layouts, user experience, visual hierarchy, website performance, accessibility, and SEO fundamentals.',
      philosophyHeading: 'Philosophy',
      philosophyStatement:
        'My philosophy is simple: create websites that look good, work seamlessly, and communicate with purpose.'
    },

    WORKING_APPROACH: [
      {
        step: '01',
        title: 'Understanding the Project',
        description:
          'We start with a clear conversation about your business, your audience, and what your website needs to accomplish.'
      },
      {
        step: '02',
        title: 'Planning & Structure',
        description:
          'Before designing visuals, we map out the key pages, content flow, and user journeys so everything feels intuitive.'
      },
      {
        step: '03',
        title: 'Visual Design',
        description:
          'Crafting a clean layout with deliberate typography, balanced spacing, and a restrained colour system suited to your brand.'
      },
      {
        step: '04',
        title: 'Development',
        description:
          'Translating the approved design into a responsive, fast-loading website that works reliably on desktop, tablet, and mobile.'
      },
      {
        step: '05',
        title: 'Review & Refinement',
        description:
          'Testing layouts across screen sizes, checking forms and links, and polishing every visual detail together.'
      },
      {
        step: '06',
        title: 'Handover & Launch',
        description:
          'Launching the site smoothly and making sure you have everything you need to manage or update it going forward.'
      }
    ],

    FAQ_ITEMS: [
      {
        id: 'timeline',
        question: 'How long does it typically take to design and launch a website?',
        answer:
          'Most focused landing pages take around 1 to 2 weeks, while a full multi-page business or portfolio website usually takes 3 to 5 weeks from our initial conversation to launch. Timelines depend on project scope and how quickly content and feedback are shared.'
      },
      {
        id: 'pricing',
        question: 'How is pricing structured and how do I get a quote?',
        answer:
          'Every website is scoped based on the pages, features, and level of customization you need. After a brief conversation about your goals, I provide a clear, fixed project quote upfront with no surprise add-ons.'
      },
      {
        id: 'redesign',
        question: 'Can you redesign or improve an existing website?',
        answer:
          'Yes. Whether your current site feels dated, is difficult to use on mobile, or fails to communicate what you offer clearly, I can refresh the layout, improve speed and usability, and modernize the overall visual presence.'
      },
      {
        id: 'responsive',
        question: 'Will my website work properly on mobile phones and tablets?',
        answer:
          'Every website I design and build is responsive by default. Layouts, typography, navigation, and forms are carefully tested across desktop, tablet, and mobile screen sizes so visitors have a smooth experience on any device.'
      },
      {
        id: 'maintenance',
        question: 'Do you offer ongoing maintenance and updates after launch?',
        answer:
          'Yes. Once your site is live, I offer post-launch support for content updates, layout refinements, performance checks, and new pages whenever your business grows or evolves.'
      },
      {
        id: 'hosting-domain',
        question: 'Do you help with domain setup, hosting, and deployment?',
        answer:
          'Yes — I handle the technical launch end-to-end, including connecting your custom domain, configuring DNS records, setting up reliable hosting with SSL security, and deploying the live site smoothly.'
      }
    ]
  };
})();
