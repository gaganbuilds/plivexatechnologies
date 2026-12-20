import type { ServiceConfig } from './types';

export const ENTERPRISE_SOFTWARE_SERVICES: ServiceConfig[] = [
  {
    categoryId: 'enterprise-software',
    category: 'Enterprise Software Development',
    slug: 'cms-development',
    name: 'Enterprise CMS Development',
    seoTitle: 'Enterprise CMS Development | Plivexa Technologies',
    seoDescription:
      'Headless and custom Enterprise CMS platforms with role-based publishing workflows, multi-site governance and fast content delivery.',
    hero: {
      headline: 'Enterprise CMS Development',
      highlightWord: 'CMS',
      description:
        'Empower editorial and marketing teams with headless and custom CMS platforms featuring structured workflows, governance and multi-channel delivery.',
      image: '/assets/service-visuals/cms-development-hero.webp',
      imageAlt: 'Enterprise content management architecture and editorial interface',
    },
    about: {
      heading: 'Structured Content Governance Without Publishing Bottlenecks',
      paragraphs: [
        'Growing organizations outgrow rigid templates when multiple teams, regions and digital channels need to publish consistently. We engineer headless and custom CMS platforms that separate structured content from presentation.',
        'With role-based approvals, version history, localization support and fast CDN delivery, your content teams ship updates confidently without developer intervention.',
      ],
      image: '/assets/service-visuals/cms-development-about.webp',
      imageAlt: 'Content strategy and digital publishing team collaboration',
    },
    benefits: [
      {
        title: 'Headless Omnichannel Delivery',
        description: 'Publish once across web apps, mobile apps and partner portals via APIs.',
        icon: 'globe',
      },
      {
        title: 'Approval & Role Workflows',
        description: 'Draft, review and publish permissions tailored to editorial governance.',
        icon: 'shield',
      },
      {
        title: 'Reusable Content Blocks',
        description: 'Modular schemas so teams assemble landing pages safely without breaking layout.',
        icon: 'layers',
      },
      {
        title: 'Multi-Region Localization',
        description: 'Structured language variants and regional publishing controls.',
        icon: 'workflow',
      },
      {
        title: 'Fast Cached Performance',
        description: 'Static generation and edge caching for instant page rendering.',
        icon: 'zap',
      },
      {
        title: 'AI Editorial Assistance',
        description: 'Optional metadata tagging, summarization and content search helpers.',
        icon: 'sparkles',
      },
    ],
    industries: [
      { name: 'Education', icon: 'education' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Travel', icon: 'travel' },
      { name: 'Manufacturing', icon: 'manufacturing' },
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'GraphQL & REST',
      'PostgreSQL',
      'Cloud CDN',
      'Headless CMS',
    ],
    faqs: [
      {
        question: 'Why choose a headless CMS over a traditional monolithic CMS?',
        answer:
          'A headless CMS delivers structured content via APIs to React, Next.js and mobile apps, offering better security, faster performance and cleaner design control.',
      },
      {
        question: 'Can non-technical editors create new pages without developers?',
        answer:
          'Yes. We design modular page-builder schemas with live previews so editors compose pages safely within brand guidelines.',
      },
      {
        question: 'Can you migrate content from WordPress or a legacy CMS?',
        answer:
          'Yes. We write automated migration scripts to transfer articles, media assets, metadata and URL redirects cleanly.',
      },
      {
        question: 'Do you support multi-language or multi-brand websites?',
        answer:
          'Yes. Content models can manage multiple locales and regional sites from a single unified editorial workspace.',
      },
      {
        question: 'How do you handle SEO in a headless CMS setup?',
        answer:
          'We configure editable meta titles, descriptions, canonical URLs, structured JSON-LD and automated XML sitemaps.',
      },
    ],
    cta: {
      headline: 'Ready to Modernize Your Content Platform?',
      description:
        'Build a flexible, governed Enterprise CMS tailored to your publishing teams.',
    },
  },
  {
    categoryId: 'enterprise-software',
    category: 'Enterprise Software Development',
    slug: 'erp-development',
    name: 'ERP Software Development',
    seoTitle: 'ERP Software Development | Plivexa Technologies',
    seoDescription:
      'Custom ERP software development unifying finance, procurement, inventory, HR and operations into one scalable enterprise platform.',
    hero: {
      headline: 'ERP Software Development',
      highlightWord: 'ERP Software',
      description:
        'Unify finance, procurement, inventory, HR and core operations inside a custom ERP platform built around your exact business processes.',
      image: '/assets/service-visuals/erp-development-hero.webp',
      imageAlt: 'Enterprise resource planning architecture and operations center',
    },
    about: {
      heading: 'Connected Operations Without Off-the-Shelf Rigidity',
      paragraphs: [
        'Generic ERP suites often force businesses to bend their operations around rigid modules and heavy licensing overhead. Our ERP Software Development builds unified, modular platforms tailored to how your organization actually operates.',
        'From multi-entity accounting and purchase approvals to production tracking and executive reporting, we connect departments in real time.',
      ],
      image: '/assets/service-visuals/erp-development-about.webp',
      imageAlt: 'Cross-functional operations and resource planning',
    },
    benefits: [
      {
        title: 'Unified Departmental Data',
        description: 'Eliminate duplicate spreadsheets across finance, procurement and ops.',
        icon: 'database',
      },
      {
        title: 'Custom Approval Workflows',
        description: 'Multi-level sign-offs for purchase orders, budgets and requisitions.',
        icon: 'workflow',
      },
      {
        title: 'Role-Based Access & Audits',
        description: 'Granular permissions and immutable audit trails for compliance.',
        icon: 'shield',
      },
      {
        title: 'Modular Architecture',
        description: 'Roll out core modules first and expand departments incrementally.',
        icon: 'layers',
      },
      {
        title: 'Third-Party Integrations',
        description: 'Connect banking feeds, tax systems, e-commerce and logistics APIs.',
        icon: 'code',
      },
      {
        title: 'Real-Time Executive Reports',
        description: 'Live operational KPIs, cost tracking and financial visibility.',
        icon: 'barChart',
      },
    ],
    industries: [
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Construction', icon: 'construction' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Education', icon: 'education' },
      { name: 'Energy', icon: 'energy' },
      { name: 'Finance', icon: 'finance' },
    ],
    technologies: [
      'TypeScript',
      'React',
      'Python',
      'Node.js',
      'PostgreSQL',
      'REST APIs',
      'Docker',
      'Cloud Infrastructure',
    ],
    faqs: [
      {
        question: 'Why build a custom ERP instead of buying an off-the-shelf suite?',
        answer:
          'Custom ERPs fit your exact workflows, avoid paying per-seat for unused modules and integrate cleanly with proprietary systems.',
      },
      {
        question: 'Can we build and launch the ERP in phases?',
        answer:
          'Yes. We typically start with your highest-friction modules—such as inventory or procurement—and roll out additional departments iteratively.',
      },
      {
        question: 'Can you migrate data from our legacy ERP or spreadsheets?',
        answer:
          'Yes. We design validated ETL migration scripts to clean and import historical records safely.',
      },
      {
        question: 'How do you handle security and user permissions?',
        answer:
          'Every module enforces role-based access control, encrypted transport and detailed audit logging for sensitive actions.',
      },
      {
        question: 'Can AI reporting or forecasting be built into the ERP?',
        answer:
          'Yes. We can embed natural-language reporting queries, anomaly alerts and demand forecasting directly inside the platform.',
      },
    ],
    cta: {
      headline: 'Ready to Connect Your Business Operations?',
      description:
        'Build a unified ERP platform tailored to your departments, workflows and growth.',
    },
  },
  {
    categoryId: 'enterprise-software',
    category: 'Enterprise Software Development',
    slug: 'crm-development',
    name: 'CRM Software Development',
    seoTitle: 'CRM Software Development | Plivexa Technologies',
    seoDescription:
      'Custom CRM software development for pipeline management, customer engagement, automated follow-ups and AI-assisted sales insights.',
    hero: {
      headline: 'CRM Software Development',
      highlightWord: 'CRM Software',
      description:
        'Build a tailored CRM platform that tracks every customer interaction, automates pipeline follow-ups and aligns sales, marketing and support teams.',
      image: '/assets/service-visuals/crm-development-hero.webp',
      imageAlt: 'Sales and client relationship team collaborating on CRM insights',
    },
    about: {
      heading: 'Customer Relationships Structured Around Your Sales Cycle',
      paragraphs: [
        'When sales, onboarding and support teams work across disconnected tools, customer context gets lost. Our CRM Software Development creates a single, intuitive customer workspace tailored to your sales stages and account structure.',
        'We integrate email, calendar, quoting, support tickets and AI-assisted call/note summaries so teams spend less time on manual data entry and more time serving clients.',
      ],
      image: '/assets/service-visuals/crm-development-about.webp',
      imageAlt: 'Account management and CRM workflow optimization',
    },
    benefits: [
      {
        title: 'Tailored Pipeline Stages',
        description: 'Deal stages, custom fields and qualification rules matching your sales motion.',
        icon: 'workflow',
      },
      {
        title: '360° Account Timeline',
        description: 'Unified history of emails, calls, proposals, tickets and renewals.',
        icon: 'database',
      },
      {
        title: 'Automated Follow-Ups',
        description: 'Task reminders, lead routing and SLA alerts without manual chasing.',
        icon: 'zap',
      },
      {
        title: 'AI Lead & Note Insights',
        description: 'Optional meeting summaries, lead scoring and next-step suggestions.',
        icon: 'sparkles',
      },
      {
        title: 'Role & Territory Controls',
        description: 'Clear visibility boundaries for regional teams, managers and partners.',
        icon: 'shield',
      },
      {
        title: 'Pipeline & Revenue Analytics',
        description: 'Real-time conversion funnels, stage velocity and forecast views.',
        icon: 'barChart',
      },
    ],
    industries: [
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Education', icon: 'education' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Customer Support', icon: 'support' },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Email & Calendar APIs',
      'REST APIs',
      'Cloud Hosting',
    ],
    faqs: [
      {
        question: 'When does a custom CRM make more sense than a generic SaaS CRM?',
        answer:
          'When you have complex multi-party deals, industry-specific compliance, custom quoting calculators or want to eliminate escalating per-seat licensing fees.',
      },
      {
        question: 'Can the CRM sync with Gmail, Outlook and WhatsApp/SMS?',
        answer:
          'Yes. We integrate email, calendar and messaging providers so customer communications log automatically to the right account.',
      },
      {
        question: 'Can we import leads and contacts from our current CRM?',
        answer:
          'Yes. We handle clean CSV and API data migration with deduplication and field mapping.',
      },
      {
        question: 'Can AI features assist our sales reps inside the CRM?',
        answer:
          'Yes. We can add automated email drafting, meeting-note summarization and next-best-action reminders.',
      },
      {
        question: 'Will the CRM work smoothly on mobile devices for field reps?',
        answer:
          'Yes. The interface is fully responsive and can be paired with a dedicated mobile companion app if needed.',
      },
    ],
    cta: {
      headline: 'Ready to Unify Your Customer Pipeline?',
      description:
        'Build a custom CRM engineered for your sales workflows, integrations and growth.',
    },
  },
  {
    categoryId: 'enterprise-software',
    category: 'Enterprise Software Development',
    slug: 'hrms-development',
    name: 'HRMS Software Development',
    seoTitle: 'HRMS Software Development | Plivexa Technologies',
    seoDescription:
      'Custom HRMS software development for onboarding, attendance, leave management, performance reviews and employee self-service portals.',
    hero: {
      headline: 'HRMS Software Development',
      highlightWord: 'HRMS',
      description:
        'Simplify people operations with a custom HRMS platform covering onboarding, leave management, performance workflows and employee self-service.',
      image: '/assets/service-visuals/hrms-development-hero.webp',
      imageAlt: 'People operations and modern HRMS platform collaboration',
    },
    about: {
      heading: 'Modern People Operations Built Around Your Policies',
      paragraphs: [
        'Every organization has unique leave policies, approval hierarchies, shift schedules and onboarding checklists. Our HRMS Software Development delivers an intuitive, unified portal tailored to your HR workflows.',
        'Employees get clean self-service access to documents, requests and directories, while HR and leadership gain accurate workforce visibility without spreadsheet chaos.',
      ],
      image: '/assets/service-visuals/hrms-development-about.webp',
      imageAlt: 'HR leadership reviewing workforce operations',
    },
    benefits: [
      {
        title: 'Digital Onboarding Flows',
        description: 'Automated checklists, document collection and IT/team provisioning tasks.',
        icon: 'workflow',
      },
      {
        title: 'Leave & Attendance Tracking',
        description: 'Custom accrual rules, holiday calendars and manager approval queues.',
        icon: 'zap',
      },
      {
        title: 'Employee Self-Service',
        description: 'Clean portal for profiles, payslips, requests and company policies.',
        icon: 'smartphone',
      },
      {
        title: 'Performance & Goal Cycles',
        description: 'Structured review templates, feedback check-ins and appraisal tracking.',
        icon: 'barChart',
      },
      {
        title: 'Strict Data Privacy',
        description: 'Role-scoped access controls and encrypted storage for sensitive records.',
        icon: 'shield',
      },
      {
        title: 'AI Policy Assistant',
        description: 'Optional internal HR chatbot answering employee handbook questions.',
        icon: 'sparkles',
      },
    ],
    industries: [
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Education', icon: 'education' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Construction', icon: 'construction' },
      { name: 'Legal & Services', icon: 'legal' },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Role-Based Auth',
      'REST APIs',
      'Cloud Storage',
    ],
    faqs: [
      {
        question: 'Can the HRMS support our specific leave and shift policies?',
        answer:
          'Yes. We model your exact accrual rules, carry-forward caps, regional holidays and multi-shift schedules.',
      },
      {
        question: 'How do you protect sensitive employee records?',
        answer:
          'We implement strict role-based access control, encrypted storage, secure session management and audit logging.',
      },
      {
        question: 'Can the HRMS integrate with payroll or accounting software?',
        answer:
          'Yes. We build API connectors or structured export feeds for attendance, overtime and payroll runs.',
      },
      {
        question: 'Can employees access the HRMS from their phones?',
        answer:
          'Yes. Employee self-service works smoothly on mobile browsers and can be paired with a mobile app.',
      },
      {
        question: 'Can we add an AI assistant for HR policy questions?',
        answer:
          'Yes. Using RAG over your employee handbook, staff can get instant, citation-backed answers on policies and benefits.',
      },
    ],
    cta: {
      headline: 'Ready to Streamline People Operations?',
      description:
        'Build a custom HRMS designed around your workforce, policies and growth.',
    },
  },
  {
    categoryId: 'enterprise-software',
    category: 'Enterprise Software Development',
    slug: 'inventory-management-software',
    name: 'Inventory & Warehouse Management Software',
    seoTitle: 'Inventory & Warehouse Management Software | Plivexa Technologies',
    seoDescription:
      'Custom inventory and warehouse management systems (WMS) for real-time stock visibility, barcode scanning, order picking and replenishment.',
    hero: {
      headline: 'Inventory & Warehouse Management',
      highlightWord: 'Warehouse',
      description:
        'Gain real-time stock accuracy across warehouses with custom inventory and WMS software built for barcode scanning, picking and automated reordering.',
      image: '/assets/service-visuals/inventory-management-software-hero.webp',
      imageAlt: 'Modern warehouse and logistics inventory operations',
    },
    about: {
      heading: 'Real-Time Stock Visibility From Receiving to Dispatch',
      paragraphs: [
        'Stockouts, overstocking and manual spreadsheet counts erode margins and slow fulfillment. Our Inventory & Warehouse Management Software tracks every SKU, bin location, batch and transfer in real time.',
        'Designed for warehouse floor speed and back-office clarity, the system integrates barcode/QR workflows, low-stock alerts and seamless e-commerce or ERP synchronization.',
      ],
      image: '/assets/service-visuals/inventory-management-software-about.webp',
      imageAlt: 'Warehouse inventory tracking and supply chain coordination',
    },
    benefits: [
      {
        title: 'Multi-Warehouse Tracking',
        description: 'Monitor stock levels, bin locations and inter-warehouse transfers live.',
        icon: 'layers',
      },
      {
        title: 'Barcode & QR Workflows',
        description: 'Fast mobile or handheld scanning for receiving, picking and cycle counts.',
        icon: 'smartphone',
      },
      {
        title: 'Automated Reorder Alerts',
        description: 'Configurable safety-stock thresholds and supplier purchase triggers.',
        icon: 'zap',
      },
      {
        title: 'Batch & Expiry Traceability',
        description: 'Track lot numbers, serials and FIFO/FEFO picking rules accurately.',
        icon: 'shield',
      },
      {
        title: 'Order & Channel Sync',
        description: 'Connect online storefronts, marketplaces and ERP accounting seamlessly.',
        icon: 'workflow',
      },
      {
        title: 'Demand & Turnover Reports',
        description: 'Spot slow-moving SKUs and optimize warehouse space utilization.',
        icon: 'barChart',
      },
    ],
    industries: [
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Construction', icon: 'construction' },
      { name: 'Energy', icon: 'energy' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Education', icon: 'education' },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Barcode/QR APIs',
      'REST & Webhooks',
      'Cloud Hosting',
    ],
    faqs: [
      {
        question: 'Can the system manage multiple warehouses or retail locations?',
        answer:
          'Yes. You can track stock per warehouse, aisle and bin, and manage inter-branch transfer orders with full audit trails.',
      },
      {
        question: 'Does it work with handheld barcode scanners and mobile devices?',
        answer:
          'Yes. The floor interface supports Bluetooth/USB barcode scanners as well as mobile camera scanning.',
      },
      {
        question: 'Can it sync inventory with our e-commerce store?',
        answer:
          'Yes. Stock deductions and order fulfillments synchronize automatically via webhooks and scheduled jobs.',
      },
      {
        question: 'Do you support batch, lot and serial number tracking?',
        answer:
          'Yes. We support lot/batch numbers, expiry dates and FIFO/FEFO allocation rules for regulated or perishable goods.',
      },
      {
        question: 'Can AI demand forecasting be added to inventory planning?',
        answer:
          'Yes. Historical sales and lead-time data can feed predictive reorder recommendations.',
      },
    ],
    cta: {
      headline: 'Ready for Real-Time Warehouse Accuracy?',
      description:
        'Build custom inventory and WMS software tailored to your SKUs, warehouses and channels.',
    },
  },
  {
    categoryId: 'enterprise-software',
    category: 'Enterprise Software Development',
    slug: 'workflow-management-software',
    name: 'Workflow & Business Process Management Software',
    seoTitle: 'Workflow & BPM Software Development | Plivexa Technologies',
    seoDescription:
      'Custom workflow and business process management (BPM) software to digitize approvals, track SLAs and eliminate manual operational bottlenecks.',
    hero: {
      headline: 'Workflow & Process Management',
      highlightWord: 'Workflow',
      description:
        'Replace email chains and manual handoffs with structured, auditable business process software engineered around your operational rules.',
      image: '/assets/service-visuals/workflow-management-software-hero.webp',
      imageAlt: 'Structured business process and workflow management platform',
    },
    about: {
      heading: 'Turn Scattered Approvals Into Predictable Execution',
      paragraphs: [
        'As organizations grow, critical processes—from vendor onboarding and contract reviews to capex approvals—often stall in spreadsheets and email threads. Our Workflow & BPM Software turns these steps into transparent, trackable digital pipelines.',
        'Teams get clear task queues, SLA timers, automated escalations and full visibility into where every request stands.',
      ],
      image: '/assets/service-visuals/workflow-management-software-about.webp',
      imageAlt: 'Operations leaders designing streamlined process workflows',
    },
    benefits: [
      {
        title: 'Custom Process Pipelines',
        description: 'Model multi-stage approvals, conditional branching and parallel reviews.',
        icon: 'workflow',
      },
      {
        title: 'SLA & Bottleneck Tracking',
        description: 'Spot delayed stages early with automated reminders and escalations.',
        icon: 'barChart',
      },
      {
        title: 'Complete Audit History',
        description: 'Timestamped log of every comment, attachment, approval and change.',
        icon: 'shield',
      },
      {
        title: 'Cross-System Triggers',
        description: 'Automatically update CRMs, ERPs or Slack/email when stages complete.',
        icon: 'zap',
      },
      {
        title: 'Dynamic Form Builder',
        description: 'Collect structured inputs with validation rules at each process step.',
        icon: 'layers',
      },
      {
        title: 'AI Triage & Summarization',
        description: 'Optional AI classification and document summaries for faster reviews.',
        icon: 'sparkles',
      },
    ],
    industries: [
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Construction', icon: 'construction' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Education', icon: 'education' },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Job Queues',
      'REST & Webhooks',
      'Cloud Hosting',
    ],
    faqs: [
      {
        question: 'What types of internal processes can BPM software digitize?',
        answer:
          'Vendor onboarding, procurement approvals, contract reviews, compliance checklists, IT service requests and project handoffs.',
      },
      {
        question: 'Can approval routing change based on amount or department?',
        answer:
          'Yes. Conditional rules can route requests dynamically by budget threshold, region, risk tier or department.',
      },
      {
        question: 'Can external partners or clients participate in a workflow?',
        answer:
          'Yes. We can provide secure, scoped portal links for external vendors or clients to upload documents or sign off.',
      },
      {
        question: 'How does the system notify users of pending tasks?',
        answer:
          'Built-in in-app task queues paired with configurable email, Slack or Teams notifications.',
      },
      {
        question: 'Can we export audit trails for compliance reviews?',
        answer:
          'Yes. Full timestamped activity logs and attached approvals can be exported in structured formats.',
      },
    ],
    cta: {
      headline: 'Ready to Streamline Your Business Processes?',
      description:
        'Build custom workflow software that keeps approvals, teams and systems moving smoothly.',
    },
  },
];
