import type { ServiceConfig } from './types';

export const SOFTWARE_DEVELOPMENT_SERVICES: ServiceConfig[] = [
  {
    categoryId: 'software-development',
    category: 'Software Development',
    slug: 'web-development',
    name: 'Web Development',
    seoTitle: 'Web Development Services | Plivexa Technologies',
    seoDescription:
      'Custom, responsive and scalable web development services engineered for performance, security and long-term business growth.',
    hero: {
      headline: 'Web Development Services',
      highlightWord: 'Services',
      description:
        'We build fast, secure, scalable and visually refined websites and web applications tailored to your business goals and user experience standards.',
      image: '/assets/service-visuals/web-development-hero.webp',
      imageAlt: 'Modern web development workstation and application architecture',
    },
    about: {
      heading: 'Web Development That Drives Business Clarity',
      paragraphs: [
        'Our web development services help organizations establish a strong digital presence with websites and web applications that are fast, responsive and engineered to scale cleanly.',
        'From corporate web platforms and customer portals to complex multi-tenant SaaS applications, we build solutions designed for maintainability, accessibility and measurable business utility.',
      ],
      image: '/assets/service-visuals/web-development-about.webp',
      imageAlt: 'Plivexa web engineers collaborating on front-end and back-end code',
    },
    benefits: [
      {
        title: 'Custom-Built Solutions',
        description: 'Tailored web architectures designed around your exact workflows and brand.',
        icon: 'code',
      },
      {
        title: 'Responsive by Design',
        description: 'Consistent, intuitive experiences across desktop, tablet and mobile screens.',
        icon: 'smartphone',
      },
      {
        title: 'Performance Optimized',
        description: 'Clean asset delivery, fast page loads and smooth interactive responsiveness.',
        icon: 'zap',
      },
      {
        title: 'Secure Architecture',
        description: 'Modern authentication, input validation and resilient infrastructure practices.',
        icon: 'shield',
      },
      {
        title: 'Scalable Development',
        description: 'Modular codebases built to evolve smoothly as traffic and features expand.',
        icon: 'layers',
      },
      {
        title: 'Ongoing Technical Support',
        description: 'Reliable post-launch maintenance, monitoring and iterative enhancements.',
        icon: 'headphones',
      },
    ],
    industries: [
      { name: 'Education', icon: 'education' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Legal & Services', icon: 'legal' },
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'Figma',
    ],
    faqs: [
      {
        question: 'What types of websites and web applications can Plivexa develop?',
        answer:
          'We engineer corporate websites, custom SaaS platforms, client portals, B2B dashboards and full-stack web applications tailored to your operational needs.',
      },
      {
        question: 'How long does a typical web development project take?',
        answer:
          'Marketing sites and focused portals often take 4 to 8 weeks, while custom multi-role web applications typically span 8 to 16 weeks depending on integrations and scope.',
      },
      {
        question: 'Will my website be mobile-friendly and accessible?',
        answer:
          'Yes. Every web interface is built mobile-first with semantic HTML, keyboard navigation support and responsive breakpoints across all screen sizes.',
      },
      {
        question: 'Can you modernize or redesign an existing website?',
        answer:
          'Yes. We audit your current codebase, content structure and performance bottlenecks, then migrate or rebuild cleanly without disrupting live operations.',
      },
      {
        question: 'Do you provide maintenance and support after launch?',
        answer:
          'Yes. We offer ongoing technical support covering security updates, dependency maintenance, performance tuning and new feature rollouts.',
      },
    ],
    cta: {
      headline: 'Ready to Build Your Website?',
      description:
        "Let's create a powerful, high-performing web experience for your business.",
    },
  },
  {
    categoryId: 'software-development',
    category: 'Software Development',
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    seoTitle: 'Mobile App Development Services | Plivexa Technologies',
    seoDescription:
      'Cross-platform and native mobile app development for iOS and Android built for usability, offline resilience and cloud integration.',
    hero: {
      headline: 'Mobile App Development',
      highlightWord: 'Development',
      description:
        'We design and engineer reliable iOS and Android applications that connect users, streamline field operations and integrate seamlessly with your backend systems.',
      image: '/assets/service-visuals/mobile-app-development-hero.webp',
      imageAlt: 'Mobile application strategy and engineering collaboration',
    },
    about: {
      heading: 'Mobile Experiences Built for Everyday Reliability',
      paragraphs: [
        'Modern businesses rely on mobile applications to serve customers on the move and empower distributed teams. We engineer mobile products with clean interfaces, predictable state management and dependable API synchronization.',
        'Whether you need a cross-platform React Native or Flutter app or native iOS and Android capabilities, we structure every build for smooth app-store delivery and long-term maintainability.',
      ],
      image: '/assets/service-visuals/mobile-app-development-about.webp',
      imageAlt: 'Product team reviewing mobile application workflows',
    },
    benefits: [
      {
        title: 'Cross-Platform Efficiency',
        description: 'Unified codebases with React Native or Flutter for faster iOS and Android delivery.',
        icon: 'smartphone',
      },
      {
        title: 'Intuitive Mobile UX',
        description: 'Gesture-friendly navigation and clean layouts crafted for smaller screens.',
        icon: 'sparkles',
      },
      {
        title: 'Offline-Ready Sync',
        description: 'Local caching and background synchronization for uninterrupted field usage.',
        icon: 'database',
      },
      {
        title: 'Secure Data Handling',
        description: 'Encrypted local storage, token-based auth and secure API communication.',
        icon: 'shield',
      },
      {
        title: 'Cloud & API Integration',
        description: 'Direct connectivity with existing ERPs, CRMs, payment gateways and push services.',
        icon: 'layers',
      },
      {
        title: 'Release & Store Support',
        description: 'Guided App Store and Google Play preparation, testing and post-launch updates.',
        icon: 'headphones',
      },
    ],
    industries: [
      { name: 'Retail', icon: 'retail' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Education', icon: 'education' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Travel', icon: 'travel' },
      { name: 'Construction', icon: 'construction' },
    ],
    technologies: [
      'React Native',
      'Flutter',
      'TypeScript',
      'Swift',
      'Kotlin',
      'Node.js',
      'Firebase',
      'REST APIs',
    ],
    faqs: [
      {
        question: 'Should we choose React Native, Flutter or native development?',
        answer:
          'We recommend React Native or Flutter for most business apps needing simultaneous iOS and Android releases, and native Swift/Kotlin when deep hardware-level capabilities are required.',
      },
      {
        question: 'Can the mobile app connect to our existing web backend?',
        answer:
          'Yes. We integrate directly with your existing REST or GraphQL APIs and can build middleware services if data formatting or authentication needs adaptation.',
      },
      {
        question: 'How do you handle testing across different phone models?',
        answer:
          'We test across multiple iOS and Android screen sizes, OS versions and network conditions before release.',
      },
      {
        question: 'Do you assist with App Store and Google Play submission?',
        answer:
          'Yes. We prepare build artifacts, store metadata guidance and compliance checks for both Apple App Store and Google Play.',
      },
      {
        question: 'Can AI features be embedded inside our mobile app?',
        answer:
          'Yes. We integrate conversational assistants, smart search, document scanning and personalized recommendations via secure cloud APIs.',
      },
    ],
    cta: {
      headline: 'Ready to Launch Your Mobile App?',
      description:
        'Partner with our mobile engineering team to build a reliable iOS and Android product.',
    },
  },
  {
    categoryId: 'software-development',
    category: 'Software Development',
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    seoTitle: 'UI/UX Design Services | Plivexa Technologies',
    seoDescription:
      'User-centered UI/UX design, design systems and interactive prototypes for web, mobile and AI-powered enterprise products.',
    hero: {
      headline: 'UI/UX Design Services',
      highlightWord: 'Design',
      description:
        'We craft clear, intuitive digital interfaces and scalable design systems that simplify complex workflows and elevate user adoption.',
      image: '/assets/service-visuals/ui-ux-design-hero.webp',
      imageAlt: 'UI/UX designers reviewing product prototypes and user flows',
    },
    about: {
      heading: 'Design Systems Built Around Real User Workflows',
      paragraphs: [
        'Effective software starts with clarity. Our UI/UX design process maps user journeys, information architecture and interaction patterns before visual styling begins, reducing friction across everyday tasks.',
        'We deliver production-ready Figma component libraries, interactive prototypes and accessibility-conscious layouts that hand off cleanly to engineering teams.',
      ],
      image: '/assets/service-visuals/ui-ux-design-about.webp',
      imageAlt: 'Collaborative product design studio workspace',
    },
    benefits: [
      {
        title: 'User-Centered Research',
        description: 'Workflow mapping and usability structuring grounded in actual user tasks.',
        icon: 'sparkles',
      },
      {
        title: 'Scalable Design Systems',
        description: 'Reusable Figma tokens and component libraries for consistent product growth.',
        icon: 'layers',
      },
      {
        title: 'Interactive Prototyping',
        description: 'Clickable flows to validate navigation and features before coding begins.',
        icon: 'smartphone',
      },
      {
        title: 'Enterprise Clarity',
        description: 'Clean data tables, dashboards and multi-step forms without visual clutter.',
        icon: 'barChart',
      },
      {
        title: 'Accessibility Focus',
        description: 'Readable contrast, clear hierarchy and keyboard-friendly interaction patterns.',
        icon: 'shield',
      },
      {
        title: 'Developer-Ready Handoff',
        description: 'Well-organized specs and responsive states for smooth frontend implementation.',
        icon: 'code',
      },
    ],
    industries: [
      { name: 'Finance', icon: 'finance' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Education', icon: 'education' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Manufacturing', icon: 'manufacturing' },
    ],
    technologies: [
      'Figma',
      'FigJam',
      'Design Systems',
      'Interactive Prototyping',
      'Tailwind CSS',
      'WCAG Accessibility',
    ],
    faqs: [
      {
        question: 'What deliverables are included in a UI/UX design engagement?',
        answer:
          'Typical deliverables include user flow diagrams, wireframes, high-fidelity responsive screens, an interactive prototype and a reusable component library in Figma.',
      },
      {
        question: 'Can you redesign an existing legacy software interface?',
        answer:
          'Yes. We audit existing screens to identify usability bottlenecks and modernize the interface while preserving familiar workflows for current users.',
      },
      {
        question: 'Do you design interfaces specifically for AI applications?',
        answer:
          'Yes. We design conversational interfaces, citation views, human-in-the-loop review panels and confidence indicators tailored for AI-powered tools.',
      },
      {
        question: 'Can Plivexa also build the frontend after designing it?',
        answer:
          'Yes. Our design and engineering teams work together so approved Figma designs translate cleanly into production React or mobile code.',
      },
      {
        question: 'How do you handle feedback during the design process?',
        answer:
          'We share interactive Figma links at each milestone—wireframes, visual direction and final screens—so stakeholders can review and comment directly.',
      },
    ],
    cta: {
      headline: 'Ready to Elevate Your Product Experience?',
      description:
        'Work with our design team to create intuitive, scalable interfaces users enjoy.',
    },
  },
  {
    categoryId: 'software-development',
    category: 'Software Development',
    slug: 'prototype-mvp-development',
    name: 'Prototype & MVP Development',
    seoTitle: 'Prototype & MVP Development | Plivexa Technologies',
    seoDescription:
      'Rapid prototype and MVP software development to validate product ideas, test with real users and establish a scalable technical foundation.',
    hero: {
      headline: 'Prototype & MVP Development',
      highlightWord: 'MVP',
      description:
        'Validate your product vision quickly with a focused, production-ready Minimum Viable Product engineered for real user feedback and future scale.',
      image: '/assets/service-visuals/prototype-mvp-development-hero.webp',
      imageAlt: 'Engineering team building a rapid software MVP',
    },
    about: {
      heading: 'From Concept Validation to Market-Ready Launch',
      paragraphs: [
        'Building everything at once slows down learning. Our Prototype & MVP Development service focuses on the core features that prove your value proposition and get working software into users’ hands quickly.',
        'Unlike throwaway prototypes, we structure your MVP with clean architecture, modular APIs and maintainable code so you can iterate seamlessly after launch.',
      ],
      image: '/assets/service-visuals/prototype-mvp-development-about.webp',
      imageAlt: 'Software architecture planning for MVP delivery',
    },
    benefits: [
      {
        title: 'Focused Scope Prioritization',
        description: 'Define essential user flows first to launch faster without feature bloat.',
        icon: 'zap',
      },
      {
        title: 'Production-Grade Foundation',
        description: 'Clean, modular code you can extend rather than rewrite after validation.',
        icon: 'code',
      },
      {
        title: 'Rapid Iteration Cycles',
        description: 'Structured sprints with regular demos so stakeholders steer priorities early.',
        icon: 'workflow',
      },
      {
        title: 'AI & Automation Ready',
        description: 'Easily incorporate generative AI or workflow automation into your v1 product.',
        icon: 'cpu',
      },
      {
        title: 'Cloud Deployment Included',
        description: 'Automated staging and production hosting configured from day one.',
        icon: 'layers',
      },
      {
        title: 'Clear Roadmap Post-Launch',
        description: 'Technical documentation and prioritized backlog for your next growth phase.',
        icon: 'headphones',
      },
    ],
    industries: [
      { name: 'Finance', icon: 'finance' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Education', icon: 'education' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Travel', icon: 'travel' },
    ],
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Cloud Hosting',
      'Figma',
    ],
    faqs: [
      {
        question: 'What is the difference between a prototype and an MVP?',
        answer:
          'A prototype is an interactive visual model used to test UX and pitch ideas, while an MVP is a working software product with real backend logic ready for early users.',
      },
      {
        question: 'How fast can Plivexa build an MVP?',
        answer:
          'Focused MVPs typically take 4 to 10 weeks depending on user roles, third-party integrations and AI capabilities.',
      },
      {
        question: 'Will we need to rebuild the MVP later when we scale?',
        answer:
          'No. We use clean TypeScript, modular APIs and relational databases so your MVP evolves smoothly into a full production platform.',
      },
      {
        question: 'Can you help define the MVP feature scope before coding?',
        answer:
          'Yes. We run a concise discovery phase to map user journeys and separate must-have v1 features from phase-two enhancements.',
      },
      {
        question: 'Who owns the source code and intellectual property?',
        answer:
          'You retain full ownership of the codebase, designs and documentation developed for your project.',
      },
    ],
    cta: {
      headline: 'Ready to Turn Your Idea Into an MVP?',
      description:
        'Launch a focused, scalable product and start learning from real users faster.',
    },
  },
  {
    categoryId: 'software-development',
    category: 'Software Development',
    slug: 'ecommerce-development',
    name: 'E-commerce Store Development',
    seoTitle: 'E-commerce Store Development | Plivexa Technologies',
    seoDescription:
      'Custom e-commerce storefronts, headless commerce platforms, checkout optimization and inventory integrations built for scale.',
    hero: {
      headline: 'E-commerce Store Development',
      highlightWord: 'E-commerce',
      description:
        'We build fast, conversion-focused digital storefronts and custom commerce platforms integrated with your inventory, payments and fulfillment workflows.',
      image: '/assets/service-visuals/ecommerce-development-hero.webp',
      imageAlt: 'Modern retail and e-commerce storefront experience',
    },
    about: {
      heading: 'Digital Commerce Engineered for Seamless Buying',
      paragraphs: [
        'Online shoppers expect instant page loads, intuitive product discovery and friction-free checkout. We engineer custom e-commerce storefronts and B2B ordering portals tailored to your catalog and operational workflows.',
        'From payment gateway and tax integrations to real-time ERP and warehouse synchronization, our platforms keep your storefront and back-office aligned.',
      ],
      image: '/assets/service-visuals/ecommerce-development-about.webp',
      imageAlt: 'Connected e-commerce fulfillment and logistics operations',
    },
    benefits: [
      {
        title: 'High-Speed Storefronts',
        description: 'Fast product browsing and optimized media delivery on mobile and desktop.',
        icon: 'zap',
      },
      {
        title: 'Flexible Catalog & Pricing',
        description: 'Support for variants, B2B tiered pricing, bundles and promotional rules.',
        icon: 'layers',
      },
      {
        title: 'Secure Checkout & Payments',
        description: 'Reliable integration with leading payment processors and compliance standards.',
        icon: 'shield',
      },
      {
        title: 'Inventory & ERP Sync',
        description: 'Real-time stock, order status and fulfillment updates across systems.',
        icon: 'database',
      },
      {
        title: 'AI Search & Discovery',
        description: 'Optional semantic product search and personalized recommendations.',
        icon: 'sparkles',
      },
      {
        title: 'Analytics & Growth Ready',
        description: 'Structured event tracking and SEO-friendly architecture built in.',
        icon: 'barChart',
      },
    ],
    industries: [
      { name: 'Retail', icon: 'retail' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Education', icon: 'education' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Travel', icon: 'travel' },
    ],
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Stripe APIs',
      'PostgreSQL',
      'REST & GraphQL',
      'Cloud CDN',
    ],
    faqs: [
      {
        question: 'Do you build custom storefronts or headless e-commerce platforms?',
        answer:
          'Yes. We develop both custom full-stack commerce applications and headless storefronts connected to commerce engines, ERPs and payment providers.',
      },
      {
        question: 'Can you integrate our store with existing warehouse or ERP software?',
        answer:
          'Yes. We build reliable API integrations to synchronize inventory counts, orders, invoices and shipping updates automatically.',
      },
      {
        question: 'Do you support B2B e-commerce requirements?',
        answer:
          'Yes. We implement customer-specific pricing, bulk ordering, approval workflows and invoice-based checkout for B2B portals.',
      },
      {
        question: 'How do you ensure mobile checkout is smooth?',
        answer:
          'We design single-page or streamlined multi-step checkouts with clear validation, autofill support and responsive payment inputs.',
      },
      {
        question: 'Can we add AI-powered product search later?',
        answer:
          'Yes. Our modular architecture allows adding semantic search, chat assistants and recommendation engines without rebuilding the store.',
      },
    ],
    cta: {
      headline: 'Ready to Scale Your Online Store?',
      description:
        'Build a fast, integrated e-commerce platform tailored to your customers and operations.',
    },
  },
];
