import { INDUSTRY_IMAGE_MANIFEST } from './images';
import type { IndustryApproachStep, IndustrySolutionConfig } from './types';

export const STANDARD_APPROACH: IndustryApproachStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand business objectives and operational challenges.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Plan the right technology architecture and user experience.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Develop, integrate and test with engineering precision.',
  },
  {
    step: '04',
    title: 'Evolve',
    description: 'Improve, scale and support long-term product growth.',
  },
];

export const INDUSTRIES_PART_1: IndustrySolutionConfig[] = [
  {
    category: 'Industry Solutions',
    slug: 'technology-it',
    name: 'Technology & IT',
    seoTitle: 'Technology & IT Software Solutions | Plivexa Technologies',
    seoDescription:
      'Modernize your platforms, accelerate product delivery and apply AI responsibly with custom software and cloud engineering from Plivexa Technologies.',
    hero: {
      heading: 'Build the Technology That Moves Your Business Forward.',
      description:
        'Modernize your platforms, accelerate product delivery and apply AI responsibly with Plivexa.',
      image: INDUSTRY_IMAGE_MANIFEST['technology-it'].hero,
      imageAlt: 'Plivexa cloud and SaaS platform engineering dashboard',
    },
    challengesSection: {
      heading: 'Technology is changing. Expectations are moving faster.',
      description:
        'From legacy systems to evolving customer demands, technology companies face constant pressure to innovate reliably.',
      items: [
        {
          title: 'Legacy technology platforms',
          description: 'Outdated monoliths and tightly coupled codebases slow down product releases.',
          icon: 'database',
        },
        {
          title: 'Increasing development complexity',
          description: 'Tight delivery timelines and growing integrations demand disciplined execution.',
          icon: 'clock',
        },
        {
          title: 'Scaling and infrastructure challenges',
          description: 'User growth introduces performance, latency and reliability bottlenecks.',
          icon: 'zap',
        },
        {
          title: 'Data security and AI readiness',
          description: 'Preparing proprietary data and governance for responsible AI adoption is critical.',
          icon: 'shield',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps technology companies.',
      description:
        'We combine deep software engineering expertise with practical AI architecture to build scalable, secure and maintainable platforms.',
      image: INDUSTRY_IMAGE_MANIFEST['technology-it'].helps,
      imageAlt: 'Plivexa engineering team modernizing cloud and software platforms',
      capabilities: [
        {
          title: 'Custom software engineering',
          description: 'Full-cycle web, SaaS and API engineering built for maintainability.',
          icon: 'code',
        },
        {
          title: 'AI and machine learning integration',
          description: 'Practical LLM, RAG and ML capabilities embedded into your products.',
          icon: 'cpu',
        },
        {
          title: 'Cloud and platform modernization',
          description: 'Resilient cloud-native architectures, containers and CI/CD pipelines.',
          icon: 'cloud',
        },
        {
          title: 'Data engineering and intelligent automation',
          description: 'Clean data pipelines and automated workflows across internal systems.',
          icon: 'barChart',
        },
      ],
    },
    solutions: {
      heading: 'Technology solutions for every stage',
      items: [
        {
          title: 'Custom software development',
          description: 'Build scalable web applications and core platforms tailored to your roadmap.',
          icon: 'code',
        },
        {
          title: 'AI and machine learning',
          description: 'Turn operational data and text into governed, intelligent product features.',
          icon: 'cpu',
        },
        {
          title: 'Cloud-native applications',
          description: 'Design resilient microservices, APIs and containerized workloads.',
          icon: 'cloud',
        },
        {
          title: 'Enterprise platforms',
          description: 'Unify internal tools, permissions and reporting into dependable systems.',
          icon: 'building',
        },
        {
          title: 'Workflow automation',
          description: 'Eliminate manual handoffs across engineering, support and operations.',
          icon: 'workflow',
        },
        {
          title: 'Data engineering',
          description: 'Build reliable ingestion, transformation and analytics pipelines.',
          icon: 'database',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'SaaS product development',
          description:
            'Launch multi-tenant SaaS products with clean architecture, role-based access and scalable billing workflows.',
          image: INDUSTRY_IMAGE_MANIFEST['technology-it'].useCases[0],
          imageAlt: 'SaaS product management interface',
          serviceHref: '/services/web-development',
        },
        {
          title: 'Legacy platform modernization',
          description:
            'Refactor brittle legacy systems into modular services and modern cloud infrastructure without disrupting active users.',
          image: INDUSTRY_IMAGE_MANIFEST['technology-it'].useCases[1],
          imageAlt: 'Cloud platform modernization architecture',
          serviceHref: '/services/custom-ai-solutions',
        },
        {
          title: 'Intelligent customer support',
          description:
            'Equip support teams with grounded AI assistants and automated ticket routing connected to product documentation.',
          image: INDUSTRY_IMAGE_MANIFEST['technology-it'].useCases[2],
          imageAlt: 'Intelligent customer support automation',
          serviceHref: '/services/ai-chatbot-development',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'React',
      'Next.js',
      'Python',
      'Node.js',
      'AWS',
      'Azure',
      'PostgreSQL',
      'Docker',
    ],
    faqs: [
      {
        question: 'How does Plivexa support technology companies with legacy platform modernization?',
        answer:
          'We audit your existing architecture, identify high-risk bottlenecks, and incrementally migrate critical modules to modern APIs and cloud-native infrastructure without disrupting live customers.',
      },
      {
        question: 'Can Plivexa integrate with our internal engineering team?',
        answer:
          'Yes. We work alongside your product managers, architects and engineers using your existing repositories, sprint cadence, code review standards and CI/CD pipelines.',
      },
      {
        question: 'How do you approach AI readiness and data security?',
        answer:
          'We enforce strict access controls, isolate tenant data, avoid training external models on proprietary inputs, and implement logging and evaluation before shipping AI features.',
      },
      {
        question: 'Do you build both MVPs for startups and enterprise-scale platforms?',
        answer:
          'Yes. We build focused, production-ready MVPs for early-stage teams as well as multi-tenant platforms and internal systems for established technology organizations.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'We provide structured handover, documentation, observability setup and ongoing engineering support to help your team iterate and scale smoothly.',
      },
    ],
    cta: {
      headline: 'Have a Technology Challenge Worth Solving?',
      description:
        'Partner with Plivexa to modernize your software platforms, accelerate delivery and apply AI responsibly.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'healthcare-pharmaceuticals',
    name: 'Healthcare & Pharmaceuticals',
    seoTitle: 'Healthcare & Pharmaceuticals Software Solutions | Plivexa Technologies',
    seoDescription:
      'Improve healthcare operations, streamline patient experiences and build secure operational software and AI workflows with Plivexa Technologies.',
    hero: {
      heading: 'Build Smarter Healthcare Experiences Through Technology.',
      description:
        'Improve healthcare operations, streamline patient experiences and unlock intelligent healthcare solutions with Plivexa.',
      image: INDUSTRY_IMAGE_MANIFEST['healthcare-pharmaceuticals'].hero,
      imageAlt: 'Healthcare operations and patient scheduling software dashboard',
    },
    challengesSection: {
      heading: 'Healthcare teams need connected systems, not administrative friction.',
      description:
        'Clinics, hospitals and healthcare organizations face growing operational demands across fragmented software tools.',
      items: [
        {
          title: 'Fragmented patient information',
          description: 'Disconnected portals and records create duplicate data entry and delays.',
          icon: 'database',
        },
        {
          title: 'Manual administrative processes',
          description: 'Paper intake forms and manual scheduling consume valuable staff time.',
          icon: 'clock',
        },
        {
          title: 'Healthcare data management complexity',
          description: 'Managing sensitive records across departments requires strict access control.',
          icon: 'shield',
        },
        {
          title: 'Limited operational visibility',
          description: 'Lack of unified reporting makes capacity and resource planning difficult.',
          icon: 'activity',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps healthcare organizations.',
      description:
        'We engineer reliable healthcare operations software, patient engagement portals and governed workflow automation that support your staff.',
      image: INDUSTRY_IMAGE_MANIFEST['healthcare-pharmaceuticals'].helps,
      imageAlt: 'Connected healthcare workflow and appointment platform',
      capabilities: [
        {
          title: 'Healthcare software development',
          description: 'Custom web and mobile portals built around clinic and hospital workflows.',
          icon: 'code',
        },
        {
          title: 'AI-powered healthcare applications',
          description: 'Assistive document processing and knowledge tools designed to support staff.',
          icon: 'cpu',
        },
        {
          title: 'Patient and appointment management systems',
          description: 'Streamlined booking, intake and follow-up experiences for patients.',
          icon: 'users',
        },
        {
          title: 'Healthcare workflow automation',
          description: 'Automated routing, reminders and operational reporting across departments.',
          icon: 'workflow',
        },
      ],
    },
    solutions: {
      heading: 'Healthcare technology solutions built for reliability',
      items: [
        {
          title: 'Hospital management systems',
          description: 'Coordinate admissions, department workflows and administrative records.',
          icon: 'building',
        },
        {
          title: 'Patient engagement platforms',
          description: 'Give patients clear access to appointments, forms and care updates.',
          icon: 'users',
        },
        {
          title: 'Appointment scheduling software',
          description: 'Manage provider availability, multi-location slots and automated reminders.',
          icon: 'clock',
        },
        {
          title: 'Healthcare data analytics',
          description: 'Track utilization, turnaround times and operational KPIs clearly.',
          icon: 'barChart',
        },
        {
          title: 'Medical document processing',
          description: 'Structure administrative forms, referrals and lab paperwork faster.',
          icon: 'fileText',
        },
        {
          title: 'AI-powered healthcare assistants',
          description: 'Support front-desk and administrative teams with grounded FAQ retrieval.',
          icon: 'cpu',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Digital patient management',
          description:
            'Unify patient intake, visit history and communication in a structured, role-governed web and mobile portal.',
          image: INDUSTRY_IMAGE_MANIFEST['healthcare-pharmaceuticals'].useCases[0],
          imageAlt: 'Digital patient management portal',
          serviceHref: '/services/web-development',
        },
        {
          title: 'Automated appointment workflows',
          description:
            'Reduce no-shows and front-desk bottlenecks with self-service scheduling, waitlist management and automated notifications.',
          image: INDUSTRY_IMAGE_MANIFEST['healthcare-pharmaceuticals'].useCases[1],
          imageAlt: 'Automated healthcare appointment scheduling workflow',
          serviceHref: '/services/workflow-management-software',
        },
        {
          title: 'Healthcare reporting and analytics',
          description:
            'Consolidate operational metrics across clinics and departments into clear, actionable administrative dashboards.',
          image: INDUSTRY_IMAGE_MANIFEST['healthcare-pharmaceuticals'].useCases[2],
          imageAlt: 'Healthcare operational analytics dashboard',
          serviceHref: '/services/predictive-analytics',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'Python',
      'React',
      'Node.js',
      'PostgreSQL',
      'TensorFlow',
      'OpenAI',
      'AWS',
      'Docker',
    ],
    faqs: [
      {
        question: 'What types of healthcare software does Plivexa build?',
        answer:
          'We build operational healthcare software including patient portals, appointment scheduling systems, hospital administration platforms, document processing tools and operational analytics dashboards.',
      },
      {
        question: 'Do your AI solutions replace medical professionals?',
        answer:
          'No. Our AI tools are strictly designed as administrative and operational assistants—such as structuring paperwork, automating scheduling or retrieving internal policy information—while qualified healthcare professionals retain all clinical decisions.',
      },
      {
        question: 'How do you handle sensitive healthcare data security?',
        answer:
          'We implement role-based access control, encryption in transit and at rest, audit logging and least-privilege API architectures aligned with your organization’s compliance requirements.',
      },
      {
        question: 'Can new portals integrate with our existing scheduling or billing systems?',
        answer:
          'Yes. We design clean integration layers and REST APIs to synchronize data with your existing clinic, laboratory or ERP systems.',
      },
      {
        question: 'How long does it take to launch a patient or clinic portal?',
        answer:
          'Focused scheduling and patient intake portals typically launch in 6 to 10 weeks, while multi-department hospital platforms are delivered in structured phases.',
      },
    ],
    cta: {
      headline: 'Ready to Build Smarter Healthcare Experiences?',
      description:
        'Connect with our engineering team to design reliable healthcare operations software and patient-centered platforms.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'banking-financial-services',
    name: 'Banking & Financial Services',
    seoTitle: 'Banking & Financial Services Software Solutions | Plivexa Technologies',
    seoDescription:
      'Build secure financial platforms, automate reconciliation and loan workflows, and turn financial data into clear insights with Plivexa Technologies.',
    hero: {
      heading: 'Power Financial Innovation With Intelligent Technology.',
      description:
        'Build secure financial platforms, automate operations and turn complex financial data into actionable insights.',
      image: INDUSTRY_IMAGE_MANIFEST['banking-financial-services'].hero,
      imageAlt: 'Financial operations and risk analytics platform interface',
    },
    challengesSection: {
      heading: 'Financial institutions demand speed without compromising control.',
      description:
        'Manual processes, fragmented ledgers and legacy systems make it harder to serve customers quickly and manage risk.',
      items: [
        {
          title: 'Complex financial workflows',
          description: 'Multi-stage approvals across underwriting and operations slow turnaround.',
          icon: 'workflow',
        },
        {
          title: 'Manual processing and reconciliation',
          description: 'Spreadsheet-based matching increases operational effort and error risk.',
          icon: 'fileText',
        },
        {
          title: 'Fraud monitoring and risk visibility',
          description: 'Teams need timely anomaly signals and consolidated exposure views.',
          icon: 'shield',
        },
        {
          title: 'Legacy banking systems',
          description: 'Older core systems limit digital onboarding and partner API connectivity.',
          icon: 'database',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps financial organizations.',
      description:
        'We engineer secure financial software, intelligent document extraction and automated workflows built for auditability and scale.',
      image: INDUSTRY_IMAGE_MANIFEST['banking-financial-services'].helps,
      imageAlt: 'FinTech lending and compliance workflow architecture',
      capabilities: [
        {
          title: 'Financial software development',
          description: 'Custom portals, lending platforms and high-integrity transaction systems.',
          icon: 'code',
        },
        {
          title: 'Intelligent document processing',
          description: 'Automated extraction and validation for KYC, statements and applications.',
          icon: 'fileText',
        },
        {
          title: 'AI-powered analytics',
          description: 'Risk visibility, portfolio reporting and anomaly detection dashboards.',
          icon: 'barChart',
        },
        {
          title: 'Secure workflow automation',
          description: 'Role-governed approvals, audit trails and automated reconciliation.',
          icon: 'shield',
        },
      ],
    },
    solutions: {
      heading: 'Financial technology solutions engineered for trust',
      items: [
        {
          title: 'Financial management platforms',
          description: 'Unify account workflows, reporting and operational oversight.',
          icon: 'layers',
        },
        {
          title: 'Loan management software',
          description: 'Streamline origination, underwriting queues and repayment tracking.',
          icon: 'fileText',
        },
        {
          title: 'Payment and reconciliation systems',
          description: 'Automate transaction matching, settlement checks and exception queues.',
          icon: 'zap',
        },
        {
          title: 'Risk analytics applications',
          description: 'Monitor exposure, delinquencies and portfolio health in real time.',
          icon: 'barChart',
        },
        {
          title: 'Customer onboarding automation',
          description: 'Digitize KYC document intake, verification steps and status tracking.',
          icon: 'users',
        },
        {
          title: 'Financial reporting dashboards',
          description: 'Deliver audit-ready executive and operational reporting.',
          icon: 'database',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Automated loan processing',
          description:
            'Accelerate credit intake, document verification and underwriter review with structured digital queues.',
          image: INDUSTRY_IMAGE_MANIFEST['banking-financial-services'].useCases[0],
          imageAlt: 'Automated loan origination and underwriting workflow',
          serviceHref: '/services/workflow-management-software',
        },
        {
          title: 'Financial data analysis',
          description:
            'Consolidate multi-source transaction and portfolio data into clear risk and performance dashboards.',
          image: INDUSTRY_IMAGE_MANIFEST['banking-financial-services'].useCases[1],
          imageAlt: 'Financial risk and portfolio analytics dashboard',
          serviceHref: '/services/predictive-analytics',
        },
        {
          title: 'Intelligent customer onboarding',
          description:
            'Simplify digital KYC intake and automated document checks to reduce onboarding drop-offs.',
          image: INDUSTRY_IMAGE_MANIFEST['banking-financial-services'].useCases[2],
          imageAlt: 'Digital KYC and financial onboarding interface',
          serviceHref: '/services/ai-workflow-automation',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'Python',
      'Java',
      'React',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'AWS',
      'Docker',
    ],
    faqs: [
      {
        question: 'How does Plivexa ensure security in financial software development?',
        answer:
          'We design with role-based access control, encrypted data storage and transport, immutable audit trails, strict input validation and isolated environments for sensitive financial workflows.',
      },
      {
        question: 'Can you integrate with existing banking cores and payment gateways?',
        answer:
          'Yes. We build resilient API integration layers, webhook handlers and reconciliation services to connect modern digital portals with legacy core systems and payment providers.',
      },
      {
        question: 'How can AI improve financial document processing?',
        answer:
          'AI document pipelines extract and structure fields from bank statements, invoices and KYC files, routing low-confidence items to human reviewers for fast verification.',
      },
      {
        question: 'Do you build custom loan management and NBFC platforms?',
        answer:
          'Yes. We engineer end-to-end loan origination, underwriting workflow, disbursement tracking and borrower self-service portals.',
      },
      {
        question: 'How are auditability and compliance supported?',
        answer:
          'Every approval, status transition, calculation and document action is logged with user identity and timestamps to support internal and external audits.',
      },
    ],
    cta: {
      headline: "Let's Build the Future of Financial Technology.",
      description:
        'Work with Plivexa to engineer secure, high-integrity financial platforms and automated workflows.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'manufacturing-automotive',
    name: 'Manufacturing & Automotive',
    seoTitle: 'Manufacturing & Automotive Software Solutions | Plivexa Technologies',
    seoDescription:
      'Connect factory operations, improve production visibility and optimize inventory and maintenance with custom manufacturing software from Plivexa Technologies.',
    hero: {
      heading: 'Make Manufacturing Smarter, Faster and More Connected.',
      description:
        'Connect business operations, improve production visibility and use intelligent technology to optimize manufacturing processes.',
      image: INDUSTRY_IMAGE_MANIFEST['manufacturing-automotive'].hero,
      imageAlt: 'Smart manufacturing plant and production telemetry dashboard',
    },
    challengesSection: {
      heading: 'Connected production starts with unified operational visibility.',
      description:
        'Manufacturers and automotive suppliers often struggle with siloed shop-floor tools and delayed reporting.',
      items: [
        {
          title: 'Disconnected production systems',
          description: 'Plant floor tools, ERP and spreadsheets rarely share real-time status.',
          icon: 'layers',
        },
        {
          title: 'Inventory visibility problems',
          description: 'Inaccurate raw material and WIP tracking causes line delays.',
          icon: 'database',
        },
        {
          title: 'Manual operational reporting',
          description: 'Shift logs compiled manually delay corrective quality actions.',
          icon: 'fileText',
        },
        {
          title: 'Equipment monitoring and maintenance complexity',
          description: 'Unplanned downtime disrupts schedules and increases maintenance costs.',
          icon: 'activity',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps manufacturing teams.',
      description:
        'We build connected manufacturing execution software, real-time dashboards and predictive analytics applications tailored to your plant operations.',
      image: INDUSTRY_IMAGE_MANIFEST['manufacturing-automotive'].helps,
      imageAlt: 'Connected factory MES and predictive maintenance platform',
      capabilities: [
        {
          title: 'Manufacturing management software',
          description: 'Custom MES and shop-floor applications tailored to your production lines.',
          icon: 'code',
        },
        {
          title: 'Production monitoring platforms',
          description: 'Live shift throughput, downtime tracking and quality checkpoint visibility.',
          icon: 'activity',
        },
        {
          title: 'Predictive analytics applications',
          description: 'Early maintenance and demand signals built from historical sensor and log data.',
          icon: 'barChart',
        },
        {
          title: 'Inventory and supply chain automation',
          description: 'Real-time raw material, batch traceability and reorder workflows.',
          icon: 'workflow',
        },
      ],
    },
    solutions: {
      heading: 'Manufacturing solutions designed for operational clarity',
      items: [
        {
          title: 'Manufacturing execution platforms',
          description: 'Coordinate work orders, shift handoffs and shop-floor status.',
          icon: 'layers',
        },
        {
          title: 'Inventory management systems',
          description: 'Track raw materials, work-in-progress and finished goods across plants.',
          icon: 'database',
        },
        {
          title: 'Production dashboards',
          description: 'Monitor line output, scrap rates and OEE metrics in real time.',
          icon: 'barChart',
        },
        {
          title: 'Predictive maintenance applications',
          description: 'Identify equipment anomalies early to plan maintenance windows.',
          icon: 'cpu',
        },
        {
          title: 'Quality management software',
          description: 'Digitize inspections, defect logging and batch traceability.',
          icon: 'shield',
        },
        {
          title: 'Supply chain visibility tools',
          description: 'Connect vendor schedules, inbound materials and dispatch tracking.',
          icon: 'truck',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Production monitoring',
          description:
            'Give plant managers live visibility into line output, shift efficiency and downtime reasons across units.',
          image: INDUSTRY_IMAGE_MANIFEST['manufacturing-automotive'].useCases[0],
          imageAlt: 'Live manufacturing production monitoring dashboard',
          serviceHref: '/services/erp-development',
        },
        {
          title: 'Inventory optimization',
          description:
            'Prevent material shortages and excess stock with real-time batch tracking and automated reorder thresholds.',
          image: INDUSTRY_IMAGE_MANIFEST['manufacturing-automotive'].useCases[1],
          imageAlt: 'Manufacturing inventory and WIP control interface',
          serviceHref: '/services/inventory-management-software',
        },
        {
          title: 'Predictive maintenance analytics',
          description:
            'Analyze equipment telemetry and service history to schedule preventive maintenance before breakdowns occur.',
          image: INDUSTRY_IMAGE_MANIFEST['manufacturing-automotive'].useCases[2],
          imageAlt: 'Predictive maintenance telemetry and alerts',
          serviceHref: '/services/predictive-analytics',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'Python',
      'React',
      'Node.js',
      'PostgreSQL',
      'MongoDB',
      'TensorFlow',
      'MQTT',
      'AWS',
    ],
    faqs: [
      {
        question: 'Can Plivexa connect our shop-floor systems with our existing ERP?',
        answer:
          'Yes. We build integration layers and APIs that synchronize production orders, inventory consumption and quality logs between shop-floor tools and your ERP.',
      },
      {
        question: 'Do you support MQTT and industrial sensor data ingestion?',
        answer:
          'Yes. We engineer reliable ingestion pipelines using protocols such as MQTT and REST to capture machine telemetry for monitoring and analytics.',
      },
      {
        question: 'How does predictive maintenance software work in practice?',
        answer:
          'We combine historical maintenance logs with equipment operating telemetry to surface anomaly alerts and help teams plan servicing during scheduled downtime.',
      },
      {
        question: 'Can we deploy across multiple plants and warehouses?',
        answer:
          'Yes. Our platforms support multi-plant hierarchies, role-based permissions and consolidated executive reporting across all locations.',
      },
      {
        question: 'Do you offer barcode and QR batch traceability?',
        answer:
          'Yes. We build scan-ready workflows for raw material receiving, WIP tracking, quality checks and finished goods dispatch.',
      },
    ],
    cta: {
      headline: 'Ready to Modernize Your Manufacturing Operations?',
      description:
        'Talk with Plivexa about connected production dashboards, inventory control and predictive analytics.',
    },
  },
  {
    category: 'Industry Solutions',
    slug: 'consumer-brands-retail',
    name: 'Consumer Brands & Retail',
    seoTitle: 'Consumer Brands & Retail Software Solutions | Plivexa Technologies',
    seoDescription:
      'Build connected commerce experiences, streamline retail inventory and personalize customer journeys with custom retail software from Plivexa Technologies.',
    hero: {
      heading: 'Create Smarter Retail Experiences That Drive Growth.',
      description:
        'Build connected commerce experiences, streamline retail operations and personalize customer journeys through technology.',
      image: INDUSTRY_IMAGE_MANIFEST['consumer-brands-retail'].hero,
      imageAlt: 'Omnichannel retail and e-commerce analytics platform',
    },
    challengesSection: {
      heading: 'Modern retail requires seamless experiences across every channel.',
      description:
        'Consumer brands face rising acquisition costs, multi-channel inventory complexity and fragmented customer data.',
      items: [
        {
          title: 'Fragmented customer experiences',
          description: 'Disconnected web, mobile and in-store journeys weaken brand loyalty.',
          icon: 'shoppingBag',
        },
        {
          title: 'Inventory management complexity',
          description: 'Syncing stock accurately across warehouses and storefronts is error-prone.',
          icon: 'database',
        },
        {
          title: 'Limited customer insights',
          description: 'Siloed order data hides repeat purchase patterns and retention drivers.',
          icon: 'barChart',
        },
        {
          title: 'Inefficient order management',
          description: 'Manual returns, split shipments and fulfillment updates slow operations.',
          icon: 'truck',
        },
      ],
    },
    howPlivexaHelps: {
      heading: 'How Plivexa helps consumer brands and retailers.',
      description:
        'We build fast storefronts, unified order and inventory systems, and AI-powered personalization that turn browsers into repeat buyers.',
      image: INDUSTRY_IMAGE_MANIFEST['consumer-brands-retail'].helps,
      imageAlt: 'Connected retail commerce and personalization architecture',
      capabilities: [
        {
          title: 'E-commerce development',
          description: 'High-speed custom storefronts and headless commerce experiences.',
          icon: 'shoppingBag',
        },
        {
          title: 'Retail management software',
          description: 'Centralized catalog, pricing, order routing and inventory control.',
          icon: 'layers',
        },
        {
          title: 'AI-powered personalization',
          description: 'Context-aware product recommendations and smart catalog discovery.',
          icon: 'sparkles',
        },
        {
          title: 'Customer analytics and automation',
          description: 'Unified customer profiles, cohort insights and lifecycle workflows.',
          icon: 'barChart',
        },
      ],
    },
    solutions: {
      heading: 'Retail technology solutions built for conversion and scale',
      items: [
        {
          title: 'E-commerce platforms',
          description: 'Fast, mobile-first digital storefronts with smooth checkout flows.',
          icon: 'shoppingBag',
        },
        {
          title: 'Inventory and order management',
          description: 'Synchronize stock, returns and fulfillment across channels.',
          icon: 'database',
        },
        {
          title: 'CRM and customer engagement',
          description: 'Track customer history, loyalty tiers and support interactions.',
          icon: 'users',
        },
        {
          title: 'Recommendation systems',
          description: 'Surface relevant products, bundles and cross-sell suggestions.',
          icon: 'sparkles',
        },
        {
          title: 'Retail analytics dashboards',
          description: 'Monitor SKU velocity, margin and campaign performance.',
          icon: 'barChart',
        },
        {
          title: 'Marketing workflow automation',
          description: 'Trigger timely post-purchase, restock and retention journeys.',
          icon: 'workflow',
        },
      ],
    },
    useCases: {
      heading: 'Where technology creates impact',
      items: [
        {
          title: 'Personalized product recommendations',
          description:
            'Help shoppers discover relevant products faster with real-time recommendations tuned to catalog and inventory.',
          image: INDUSTRY_IMAGE_MANIFEST['consumer-brands-retail'].useCases[0],
          imageAlt: 'AI product discovery and recommendation interface',
          serviceHref: '/services/recommendation-system-development',
        },
        {
          title: 'Unified order management',
          description:
            'Coordinate online storefronts, marketplace orders, split shipments and returns from one operational hub.',
          image: INDUSTRY_IMAGE_MANIFEST['consumer-brands-retail'].useCases[1],
          imageAlt: 'Unified omnichannel order management system',
          serviceHref: '/services/ecommerce-development',
        },
        {
          title: 'Customer engagement automation',
          description:
            'Connect purchase signals with CRM segments and automated customer support to increase repeat retention.',
          image: INDUSTRY_IMAGE_MANIFEST['consumer-brands-retail'].useCases[2],
          imageAlt: 'Retail customer retention and engagement analytics',
          serviceHref: '/services/crm-development',
        },
      ],
    },
    approach: STANDARD_APPROACH,
    technologies: [
      'React',
      'Next.js',
      'Node.js',
      'Python',
      'Shopify',
      'PostgreSQL',
      'Redis',
      'AWS',
    ],
    faqs: [
      {
        question: 'Can Plivexa build custom features on top of Shopify or headless commerce?',
        answer:
          'Yes. We build custom headless storefronts with Next.js and React as well as bespoke Shopify integrations, middleware and back-office apps.',
      },
      {
        question: 'How do you keep inventory synchronized across multiple sales channels?',
        answer:
          'We implement event-driven inventory sync services that update stock levels across your storefront, warehouses and marketplaces in near real time.',
      },
      {
        question: 'Can you add AI search and product recommendations to an existing store?',
        answer:
          'Yes. We integrate semantic search and personalized recommendation APIs into existing product catalogs without requiring a full platform rebuild.',
      },
      {
        question: 'Do you support B2B wholesale portals alongside D2C retail?',
        answer:
          'Yes. We build tiered pricing, bulk ordering, credit terms and dealer portals within unified commerce architectures.',
      },
      {
        question: 'How do you optimize storefront speed and mobile conversion?',
        answer:
          'We focus on server-side rendering, asset optimization, streamlined checkout steps and clean UX tailored to mobile shoppers.',
      },
    ],
    cta: {
      headline: "Let's Create Better Connected Commerce Experiences.",
      description:
        'Partner with Plivexa to build fast storefronts, unified retail operations and personalized shopping journeys.',
    },
  },
];
