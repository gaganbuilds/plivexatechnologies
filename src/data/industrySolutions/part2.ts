import { INDUSTRY_IMAGE_MANIFEST } from './images';
import { STANDARD_APPROACH } from './part1';
import type { IndustrySolutionConfig } from './types';

export const INDUSTRIES_PART_2: IndustrySolutionConfig[] = [
  {
    category: 'Industry Solutions',
    slug: 'real-estate-infrastructure',
    name: 'Real Estate & Infrastructure',
    seoTitle: 'Real Estate & Infrastructure Software Solutions | Plivexa Technologies',
    seoDescription:
      'Digitize property operations, simplify construction project tracking and build connected real estate platforms with Plivexa Technologies.',
    hero: {
      heading: 'Transform Property and Infrastructure Operations With Technology.',
      description:
        'Digitize property operations, simplify project management and build connected real estate experiences.',
      image: INDUSTRY_IMAGE_MANIFEST['real-estate-infrastructure'].hero,
      imageAlt: 'Property portfolio and infrastructure project dashboard',
    },
    challengesSection: {
      heading: 'Real estate teams need unified visibility from site to lease.',
      description:
        'Developers, property managers and infrastructure firms often rely on disconnected spreadsheets and manual follow-ups.',
      items: [
        {
          title: 'Fragmented property information',
          description: 'Unit availability, leases and maintenance records sit in separate tools.',
          icon: 'building',
        },
        {
          title: 'Manual project tracking',
          description: 'Site progress, contractor updates and milestones are hard to monitor.',
          icon: 'clock',
        },
        {
          title: 'Complex documentation',
          description: 'Leases, approvals and compliance paperwork require manual sorting.',
          icon: 'fileText',
        },
        {
          title: 'Limited operational visibility',
          description: 'Leadership lacks real-time views across occupancy, budgets and leads.',
          icon: 'barChart',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps real estate and infrastructure teams.',
      description:
        'We build property management systems, real estate CRMs, project dashboards and document automation tailored to your portfolio.',
      image: INDUSTRY_IMAGE_MANIFEST['real-estate-infrastructure'].helps,
      imageAlt: 'Property management and construction tracking platform',
      capabilities: [
        {
          title: 'Property management platforms',
          description: 'Centralize units, tenants, leases, billing and maintenance requests.',
          icon: 'building',
        },
        {
          title: 'Real estate CRM development',
          description: 'Track buyer inquiries, site visits, broker pipelines and follow-ups.',
          icon: 'users',
        },
        {
          title: 'Project management software',
          description: 'Monitor construction milestones, vendor schedules and site budgets.',
          icon: 'layers',
        },
        {
          title: 'Document and workflow automation',
          description: 'Digitize lease processing, approvals and contractor documentation.',
          icon: 'workflow',
        },
      ],
    },
    solutions: {
      heading: 'Real estate technology solutions built for scale',
      items: [
        {
          title: 'Property management systems',
          description: 'Manage leases, rent schedules, tenant portals and service tickets.',
          icon: 'building',
        },
        {
          title: 'Real estate CRM',
          description: 'Capture leads, assign brokers and track deal stages seamlessly.',
          icon: 'users',
        },
        {
          title: 'Construction project dashboards',
          description: 'Track site progress, material usage and milestone timelines.',
          icon: 'barChart',
        },
        {
          title: 'Property listing platforms',
          description: 'Deliver fast map-based search, floor plans and inquiry capture.',
          icon: 'globe',
        },
        {
          title: 'Document management software',
          description: 'Organize agreements, inspections and approvals with version control.',
          icon: 'fileText',
        },
        {
          title: 'AI-powered property assistants',
          description: 'Answer buyer and tenant questions using verified property data.',
          icon: 'cpu',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Digital property management',
          description:
            'Unify tenant onboarding, lease renewals, maintenance SLAs and payment tracking in one clean portal.',
          image: INDUSTRY_IMAGE_MANIFEST['real-estate-infrastructure'].useCases[0],
          imageAlt: 'Digital property and tenant management portal',
          serviceHref: '/services/erp-development',
        },
        {
          title: 'Construction project tracking',
          description:
            'Give project directors real-time visibility into site milestones, contractor logs and budget variance.',
          image: INDUSTRY_IMAGE_MANIFEST['real-estate-infrastructure'].useCases[1],
          imageAlt: 'Construction site milestone and budget dashboard',
          serviceHref: '/services/workflow-management-software',
        },
        {
          title: 'Automated lead management',
          description:
            'Route property inquiries automatically, schedule site visits and keep sales pipelines up to date.',
          image: INDUSTRY_IMAGE_MANIFEST['real-estate-infrastructure'].useCases[2],
          imageAlt: 'Automated real estate lead CRM',
          serviceHref: '/services/crm-development',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'React',
      'Next.js',
      'Python',
      'Node.js',
      'PostgreSQL',
      'MongoDB',
      'AWS',
      'Google Maps APIs',
    ],
    faqs: [
      {
        question: 'Can Plivexa build custom property portals with interactive map search?',
        answer:
          'Yes. We integrate Google Maps APIs with fast filtering, neighborhood views, floor plan galleries and direct lead capture.',
      },
      {
        question: 'Do you build internal tools for construction and infrastructure tracking?',
        answer:
          'Yes. We engineer project dashboards covering milestones, daily site logs, vendor deliverables and cost tracking.',
      },
      {
        question: 'Can your real estate CRM integrate with third-party listing portals?',
        answer:
          'Yes. We connect inbound leads from property portals, websites and WhatsApp or email channels into a single CRM pipeline.',
      },
      {
        question: 'How does document automation help property operations?',
        answer:
          'It structures lease agreements, KYC checks and inspection reports so teams spend less time on manual filing and searching.',
      },
      {
        question: 'Can tenant and owner portals share the same underlying platform?',
        answer:
          'Yes. We design role-based portals where tenants, property managers and asset owners each see the exact views and reports relevant to them.',
      },
    ],
    cta: {
      headline: 'Ready to Digitize Your Property Operations?',
      description:
        'Connect with Plivexa to build modern property platforms, real estate CRMs and project tracking tools.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'education-edtech',
    name: 'Education & EdTech',
    seoTitle: 'Education & EdTech Software Solutions | Plivexa Technologies',
    seoDescription:
      'Develop intelligent learning management systems, simplify academic administration and create engaging digital learning experiences with Plivexa Technologies.',
    hero: {
      heading: 'Build the Next Generation of Digital Learning Experiences.',
      description:
        'Develop intelligent education platforms, simplify academic operations and create more engaging digital learning experiences.',
      image: INDUSTRY_IMAGE_MANIFEST['education-edtech'].hero,
      imageAlt: 'Digital learning and campus management platform',
    },
    challengesSection: {
      heading: 'Modern education demands connected learning and administration.',
      description:
        'Institutions and EdTech companies struggle to unify course delivery, assessments and student operations.',
      items: [
        {
          title: 'Fragmented academic systems',
          description: 'Separate tools for courses, attendance and grading create friction.',
          icon: 'layers',
        },
        {
          title: 'Manual administrative processes',
          description: 'Admissions, scheduling and fee tracking require heavy manual effort.',
          icon: 'clock',
        },
        {
          title: 'Limited student performance visibility',
          description: 'Educators lack timely cohort insights to support struggling learners.',
          icon: 'barChart',
        },
        {
          title: 'Difficulty delivering personalized learning',
          description: 'Static content paths rarely adapt to individual pace and mastery.',
          icon: 'graduationCap',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps education and EdTech organizations.',
      description:
        'We build scalable learning management systems, student administration software and assistive AI learning tools.',
      image: INDUSTRY_IMAGE_MANIFEST['education-edtech'].helps,
      imageAlt: 'Modern LMS and academic workflow platform',
      capabilities: [
        {
          title: 'Learning management system development',
          description: 'Engaging course delivery, video modules, quizzes and progress tracking.',
          icon: 'graduationCap',
        },
        {
          title: 'Education management software',
          description: 'Admissions, attendance, timetables and institutional administration.',
          icon: 'building',
        },
        {
          title: 'AI-powered learning applications',
          description: 'Grounded study assistants, practice feedback and content summarization.',
          icon: 'cpu',
        },
        {
          title: 'Academic workflow automation',
          description: 'Streamlined grading workflows, notifications and reporting.',
          icon: 'workflow',
        },
      ],
    },
    solutions: {
      heading: 'Education technology solutions for institutions and EdTechs',
      items: [
        {
          title: 'Learning management systems',
          description: 'Deliver structured courses, cohorts and interactive assessments.',
          icon: 'graduationCap',
        },
        {
          title: 'Student information systems',
          description: 'Manage student profiles, enrollments, attendance and transcripts.',
          icon: 'users',
        },
        {
          title: 'Online examination platforms',
          description: 'Run timed assessments, question banks and automated evaluations.',
          icon: 'fileText',
        },
        {
          title: 'AI learning assistants',
          description: 'Provide curriculum-grounded study guidance and concept explanations.',
          icon: 'cpu',
        },
        {
          title: 'Attendance and performance dashboards',
          description: 'Give faculty and parents clear visibility into learner progress.',
          icon: 'barChart',
        },
        {
          title: 'Education analytics platforms',
          description: 'Track cohort completion, engagement and assessment trends.',
          icon: 'database',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Digital learning management',
          description:
            'Deliver video lessons, live cohorts, assignments and certifications in a clean, mobile-friendly LMS.',
          image: INDUSTRY_IMAGE_MANIFEST['education-edtech'].useCases[0],
          imageAlt: 'Digital learning management hub interface',
          serviceHref: '/services/web-development',
        },
        {
          title: 'Automated academic administration',
          description:
            'Streamline admissions, attendance tracking, fee schedules and exam workflows across departments.',
          image: INDUSTRY_IMAGE_MANIFEST['education-edtech'].useCases[1],
          imageAlt: 'Automated academic administration platform',
          serviceHref: '/services/erp-development',
        },
        {
          title: 'Personalized learning assistance',
          description:
            'Support students with AI study companions grounded strictly in your approved course materials.',
          image: INDUSTRY_IMAGE_MANIFEST['education-edtech'].useCases[2],
          imageAlt: 'Adaptive AI study assistant interface',
          serviceHref: '/services/rag-development',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'React',
      'Next.js',
      'Python',
      'Node.js',
      'PostgreSQL',
      'TensorFlow',
      'OpenAI',
      'AWS',
    ],
    faqs: [
      {
        question: 'Can Plivexa build a custom LMS tailored to our curriculum and branding?',
        answer:
          'Yes. We build custom web and mobile LMS platforms designed around your course structure, cohorts, assessments and institutional branding.',
      },
      {
        question: 'How do AI learning assistants stay aligned with our syllabus?',
        answer:
          'We use Retrieval-Augmented Generation (RAG) grounded in your approved textbooks, lecture notes and course modules so responses stay relevant to your curriculum.',
      },
      {
        question: 'Can the platform handle high concurrency during online exams?',
        answer:
          'Yes. We architect assessment modules with stateless APIs, caching and queue-backed submissions to handle peak exam traffic reliably.',
      },
      {
        question: 'Do you support separate portals for students, teachers and administrators?',
        answer:
          'Yes. Role-based access ensures students, instructors, parents and administrators each have tailored views and permissions.',
      },
      {
        question: 'Can you integrate video conferencing and payment gateways?',
        answer:
          'Yes. We integrate live class providers, video hosting, and course fee or subscription payment gateways.',
      },
    ],
    cta: {
      headline: "Let's Build Better Digital Learning Experiences.",
      description:
        'Partner with Plivexa to create scalable LMS platforms, academic software and AI-assisted learning tools.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'entertainment-sports',
    name: 'Entertainment & Sports',
    seoTitle: 'Entertainment & Sports Digital Solutions | Plivexa Technologies',
    seoDescription:
      'Create engaging digital fan experiences, streamline media content operations and unlock audience insights with Plivexa Technologies.',
    hero: {
      heading: 'Power Entertainment and Sports With Connected Digital Experiences.',
      description:
        'Create engaging digital platforms, simplify content operations and unlock intelligent audience and performance insights.',
      image: INDUSTRY_IMAGE_MANIFEST['entertainment-sports'].hero,
      imageAlt: 'Digital media, streaming and sports audience platform',
    },
    challengesSection: {
      heading: 'Audiences expect seamless, interactive digital experiences.',
      description:
        'Media brands, leagues and event organizers need fast platforms that unify content, ticketing and fan insights.',
      items: [
        {
          title: 'Fragmented audience engagement',
          description: 'Fans interact across disconnected apps, social feeds and event sites.',
          icon: 'users',
        },
        {
          title: 'Complex content management',
          description: 'Publishing video, schedules and multi-format media across channels takes effort.',
          icon: 'play',
        },
        {
          title: 'Limited performance analytics',
          description: 'Teams lack unified visibility into content reach and fan retention.',
          icon: 'barChart',
        },
        {
          title: 'Disconnected digital experiences',
          description: 'Ticketing, streaming and community features often sit in separate silos.',
          icon: 'layers',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps entertainment and sports organizations.',
      description:
        'We engineer high-traffic media platforms, event and league applications, and intelligent content discovery tools.',
      image: INDUSTRY_IMAGE_MANIFEST['entertainment-sports'].helps,
      imageAlt: 'Streaming, events and fan engagement architecture',
      capabilities: [
        {
          title: 'Digital entertainment platforms',
          description: 'Responsive web and mobile apps built for high-traffic fan engagement.',
          icon: 'play',
        },
        {
          title: 'Sports management applications',
          description: 'Schedules, rosters, tournament brackets and venue operations tools.',
          icon: 'activity',
        },
        {
          title: 'AI-powered content solutions',
          description: 'Smart metadata tagging, search and personalized content discovery.',
          icon: 'sparkles',
        },
        {
          title: 'Audience analytics and automation',
          description: 'Track engagement, retention cohorts and campaign performance.',
          icon: 'barChart',
        },
      ],
    },
    solutions: {
      heading: 'Entertainment and sports technology solutions',
      items: [
        {
          title: 'Content management platforms',
          description: 'Organize, schedule and publish rich media across web and mobile.',
          icon: 'layers',
        },
        {
          title: 'Event management applications',
          description: 'Streamline registrations, passes, schedules and venue updates.',
          icon: 'clock',
        },
        {
          title: 'Sports management software',
          description: 'Coordinate leagues, fixtures, team rosters and match statistics.',
          icon: 'activity',
        },
        {
          title: 'Streaming support platforms',
          description: 'Deliver fast media catalogs, playback workflows and user libraries.',
          icon: 'play',
        },
        {
          title: 'Audience analytics',
          description: 'Understand viewer behavior, watch patterns and event attendance.',
          icon: 'barChart',
        },
        {
          title: 'AI-powered content discovery',
          description: 'Surface relevant highlights, episodes and events for each user.',
          icon: 'sparkles',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Digital fan engagement',
          description:
            'Keep fans connected between live events with interactive hubs, personalized feeds and loyalty rewards.',
          image: INDUSTRY_IMAGE_MANIFEST['entertainment-sports'].useCases[0],
          imageAlt: 'Interactive digital fan engagement app',
          serviceHref: '/services/mobile-app-development',
        },
        {
          title: 'Event and tournament management',
          description:
            'Coordinate fixtures, participant registrations, schedules and live updates from one central system.',
          image: INDUSTRY_IMAGE_MANIFEST['entertainment-sports'].useCases[1],
          imageAlt: 'Event and tournament operations platform',
          serviceHref: '/services/cms-development',
        },
        {
          title: 'Content discovery and recommendations',
          description:
            'Help viewers find relevant shows, highlights and articles faster with smart tagging and recommendations.',
          image: INDUSTRY_IMAGE_MANIFEST['entertainment-sports'].useCases[2],
          imageAlt: 'AI content discovery and recommendations',
          serviceHref: '/services/recommendation-system-development',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Redis',
      'AWS',
      'FFmpeg',
    ],
    faqs: [
      {
        question: 'Can Plivexa handle traffic spikes during live events or match days?',
        answer:
          'Yes. We design horizontally scalable APIs, Redis caching and CDN-backed frontends built to absorb sudden live-event traffic surges.',
      },
      {
        question: 'Do you build media processing and transcoding workflows?',
        answer:
          'Yes. Using tools like FFmpeg and cloud media pipelines, we build automated video ingestion, thumbnail generation and adaptive playback workflows.',
      },
      {
        question: 'Can we manage both web and mobile fan apps from one CMS?',
        answer:
          'Yes. We build headless CMS architectures that publish schedules, news and media simultaneously to web, iOS and Android apps.',
      },
      {
        question: 'Do you support tournament and league operations software?',
        answer:
          'Yes. We build custom platforms for fixture scheduling, team registration, standings, venue coordination and live score updates.',
      },
      {
        question: 'How does AI improve content discovery?',
        answer:
          'AI enriches media metadata and recommends relevant highlights, clips or upcoming events based on viewer interests.',
      },
    ],
    cta: {
      headline: 'Ready to Create More Engaging Digital Experiences?',
      description:
        'Partner with Plivexa to build scalable entertainment, sports and audience platforms.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'logistics-supply-chain',
    name: 'Logistics & Supply Chain',
    seoTitle: 'Logistics & Supply Chain Software Solutions | Plivexa Technologies',
    seoDescription:
      'Improve shipment visibility, automate dispatch and warehouse operations, and optimize routes with Plivexa Technologies.',
    hero: {
      heading: 'Build a More Connected and Intelligent Supply Chain.',
      description:
        'Improve shipment visibility, automate logistics operations and make better decisions with connected software and intelligent analytics.',
      image: INDUSTRY_IMAGE_MANIFEST['logistics-supply-chain'].hero,
      imageAlt: 'Supply chain control tower and fleet tracking platform',
    },
    challengesSection: {
      heading: 'Supply chains slow down when visibility breaks between steps.',
      description:
        'Logistics providers and distribution teams face daily pressure to move goods faster with fewer manual handoffs.',
      items: [
        {
          title: 'Limited shipment visibility',
          description: 'Disconnected carrier updates leave operations teams and customers guessing.',
          icon: 'truck',
        },
        {
          title: 'Manual dispatch processes',
          description: 'Spreadsheet scheduling and phone-based load assignment waste hours.',
          icon: 'clock',
        },
        {
          title: 'Inefficient warehouse operations',
          description: 'Manual pick, pack and bin tracking causes fulfillment delays and errors.',
          icon: 'database',
        },
        {
          title: 'Complex route and delivery management',
          description: 'Suboptimal routing increases fuel costs and missed delivery windows.',
          icon: 'globe',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps logistics and supply chain teams.',
      description:
        'We engineer transportation management systems, warehouse software, fleet tracking portals and operational analytics.',
      image: INDUSTRY_IMAGE_MANIFEST['logistics-supply-chain'].helps,
      imageAlt: 'Logistics dispatch, WMS and fleet visibility suite',
      capabilities: [
        {
          title: 'Logistics software development',
          description: 'Custom TMS, booking portals and carrier integration platforms.',
          icon: 'truck',
        },
        {
          title: 'Warehouse management systems',
          description: 'Barcode-driven receiving, slotting, picking and dispatch workflows.',
          icon: 'database',
        },
        {
          title: 'Fleet and delivery management',
          description: 'Driver apps, live GPS tracking and digital proof-of-delivery.',
          icon: 'globe',
        },
        {
          title: 'AI-driven operational analytics',
          description: 'ETA forecasting, lane performance and bottleneck visibility.',
          icon: 'barChart',
        },
      ],
    },
    solutions: {
      heading: 'Logistics technology solutions built for speed and accuracy',
      items: [
        {
          title: 'Transportation management systems',
          description: 'Plan loads, manage carriers and track freight from pickup to delivery.',
          icon: 'truck',
        },
        {
          title: 'Warehouse management software',
          description: 'Optimize bin locations, wave picking and inventory accuracy.',
          icon: 'database',
        },
        {
          title: 'Fleet tracking platforms',
          description: 'Monitor vehicle locations, trip status and utilization in real time.',
          icon: 'globe',
        },
        {
          title: 'Delivery management applications',
          description: 'Equip drivers with route lists, alerts and digital proof-of-delivery.',
          icon: 'smartphone',
        },
        {
          title: 'Route optimization systems',
          description: 'Reduce empty miles and improve on-time delivery windows.',
          icon: 'workflow',
        },
        {
          title: 'Supply chain analytics',
          description: 'Track lane costs, turnaround times and carrier SLAs.',
          icon: 'barChart',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Real-time shipment visibility',
          description:
            'Give dispatchers and customers live milestone tracking, ETA updates and exception alerts in one portal.',
          image: INDUSTRY_IMAGE_MANIFEST['logistics-supply-chain'].useCases[0],
          imageAlt: 'Real-time shipment tracking control tower',
          serviceHref: '/services/web-development',
        },
        {
          title: 'Automated dispatch management',
          description:
            'Assign loads, notify drivers and coordinate dock schedules automatically without spreadsheet bottlenecks.',
          image: INDUSTRY_IMAGE_MANIFEST['logistics-supply-chain'].useCases[1],
          imageAlt: 'Automated logistics dispatch hub',
          serviceHref: '/services/workflow-management-software',
        },
        {
          title: 'Warehouse process optimization',
          description:
            'Improve pick-pack accuracy and multi-warehouse stock visibility with scan-ready WMS workflows.',
          image: INDUSTRY_IMAGE_MANIFEST['logistics-supply-chain'].useCases[2],
          imageAlt: 'Warehouse optimization and WMS analytics',
          serviceHref: '/services/inventory-management-software',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'Python',
      'React',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Google Maps APIs',
      'AWS',
      'Docker',
    ],
    faqs: [
      {
        question: 'Can Plivexa build custom TMS and WMS software tailored to our operations?',
        answer:
          'Yes. We build custom transportation and warehouse management systems designed around your specific hubs, fleet rules and customer SLAs.',
      },
      {
        question: 'Do you build mobile apps for drivers and warehouse staff?',
        answer:
          'Yes. We build offline-capable mobile apps for proof-of-delivery, barcode scanning, route navigation and status updates.',
      },
      {
        question: 'Can you integrate with GPS telematics and third-party carriers?',
        answer:
          'Yes. We integrate GPS hardware feeds, Google Maps APIs and external carrier APIs into a single operational control tower.',
      },
      {
        question: 'How do you handle multi-warehouse inventory synchronization?',
        answer:
          'We use transactional databases and real-time event queues to keep stock counts accurate across hubs, vehicles and client portals.',
      },
      {
        question: 'Can customers track their own shipments through a portal?',
        answer:
          'Yes. We build branded client portals showing live shipment status, downloadable documents and delivery confirmations.',
      },
    ],
    cta: {
      headline: "Let's Make Your Supply Chain Smarter.",
      description:
        'Talk with Plivexa about connected dispatch, warehouse management and real-time shipment visibility.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'agriculture-agritech',
    name: 'Agriculture & Agritech',
    seoTitle: 'Agriculture & Agritech Software Solutions | Plivexa Technologies',
    seoDescription:
      'Connect agricultural operations, organize farm and supply chain data and build intelligent agritech software with Plivexa Technologies.',
    hero: {
      heading: 'Bring Intelligent Technology to Modern Agriculture.',
      description:
        'Connect agricultural operations, improve decision-making and develop intelligent digital solutions for the evolving agriculture ecosystem.',
      image: INDUSTRY_IMAGE_MANIFEST['agriculture-agritech'].hero,
      imageAlt: 'Connected farm management and agri-supply dashboard',
    },
    challengesSection: {
      heading: 'Modern agriculture needs connected data from field to market.',
      description:
        'Agribusinesses, cooperatives and agritech platforms face daily coordination hurdles across dispersed sites.',
      items: [
        {
          title: 'Fragmented farm data',
          description: 'Plot records, input logs and harvest counts are often scattered on paper.',
          icon: 'database',
        },
        {
          title: 'Limited crop monitoring insights',
          description: 'Teams lack centralized tools to organize field observations and imagery.',
          icon: 'sprout',
        },
        {
          title: 'Manual agricultural operations',
          description: 'Field scheduling, procurement and farmer payouts require heavy manual work.',
          icon: 'clock',
        },
        {
          title: 'Difficult supply chain coordination',
          description: 'Connecting growers, storage hubs and buyers efficiently is challenging.',
          icon: 'truck',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps agriculture and agritech teams.',
      description:
        'We build connected farm management apps, assistive crop image analysis tools and transparent agri-supply platforms.',
      image: INDUSTRY_IMAGE_MANIFEST['agriculture-agritech'].helps,
      imageAlt: 'Agritech field monitoring and supply chain platform',
      capabilities: [
        {
          title: 'Agritech application development',
          description: 'Field-ready web and mobile apps built for growers and agronomists.',
          icon: 'smartphone',
        },
        {
          title: 'AI-powered image analysis',
          description: 'Assistive computer vision tools to organize and flag field imagery for review.',
          icon: 'cpu',
        },
        {
          title: 'Agricultural data analytics',
          description: 'Consolidate plot logs, weather feeds and input usage in clear dashboards.',
          icon: 'barChart',
        },
        {
          title: 'Farm and supply chain management systems',
          description: 'Coordinate procurement, grading, storage and dispatch workflows.',
          icon: 'workflow',
        },
      ],
    },
    solutions: {
      heading: 'Agritech solutions designed for real-world field operations',
      items: [
        {
          title: 'Farm management platforms',
          description: 'Track plots, crop cycles, input schedules and field team tasks.',
          icon: 'sprout',
        },
        {
          title: 'Crop monitoring applications',
          description: 'Capture geo-tagged field observations and seasonal progress logs.',
          icon: 'smartphone',
        },
        {
          title: 'AI-powered crop image analysis',
          description: 'Support agronomists by organizing and screening uploaded leaf and crop images.',
          icon: 'cpu',
        },
        {
          title: 'Agricultural inventory management',
          description: 'Manage seeds, fertilizers, equipment and harvest lot storage.',
          icon: 'database',
        },
        {
          title: 'Agricultural analytics dashboards',
          description: 'Review regional procurement, lot quality and operational trends.',
          icon: 'barChart',
        },
        {
          title: 'Farmer and supplier engagement platforms',
          description: 'Simplify onboarding, advisories, order updates and settlement tracking.',
          icon: 'users',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Digital farm monitoring',
          description:
            'Centralize plot boundaries, field visit notes, input logs and weather feeds in an easy-to-use platform.',
          image: INDUSTRY_IMAGE_MANIFEST['agriculture-agritech'].useCases[0],
          imageAlt: 'Digital farm monitoring and plot dashboard',
          serviceHref: '/services/mobile-app-development',
        },
        {
          title: 'Crop image analysis',
          description:
            'Help field teams capture, tag and screen crop photos faster with assistive computer vision workflows.',
          image: INDUSTRY_IMAGE_MANIFEST['agriculture-agritech'].useCases[1],
          imageAlt: 'Assistive crop image analysis workflow',
          serviceHref: '/services/computer-vision-development',
        },
        {
          title: 'Agricultural supply chain management',
          description:
            'Track harvest lots from collection centers through cold storage and buyer dispatch with full lot traceability.',
          image: INDUSTRY_IMAGE_MANIFEST['agriculture-agritech'].useCases[2],
          imageAlt: 'Agricultural supply chain coordination platform',
          serviceHref: '/services/inventory-management-software',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'Python',
      'React',
      'Node.js',
      'TensorFlow',
      'OpenCV',
      'PostgreSQL',
      'AWS',
      'IoT integration tools',
    ],
    faqs: [
      {
        question: 'Can Plivexa build mobile apps that work in low-connectivity rural areas?',
        answer:
          'Yes. We design offline-first mobile workflows that store field logs and photos locally and synchronize automatically once connectivity returns.',
      },
      {
        question: 'How is AI crop image analysis used responsibly?',
        answer:
          'We position image analysis as an assistive screening and organization tool for agronomists and field teams, with human review built into every critical decision.',
      },
      {
        question: 'Can you integrate IoT weather stations or soil sensors?',
        answer:
          'Yes. We build ingestion pipelines and dashboards that connect compatible IoT sensors and weather APIs with your farm management platform.',
      },
      {
        question: 'Do you support farmer and supplier portals in regional languages?',
        answer:
          'Yes. We can structure multi-language interfaces and simple icon-led workflows tailored to field users and suppliers.',
      },
      {
        question: 'Can we track harvest lots from farm collection to warehouse dispatch?',
        answer:
          'Yes. We build lot-level traceability covering collection, grading, storage inventory and outbound buyer shipments.',
      },
    ],
    cta: {
      headline: 'Ready to Bring Your Agricultural Operations Online?',
      description:
        'Connect with Plivexa to build practical farm management, monitoring and agri-supply software.',
    },
  },
];
