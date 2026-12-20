import { TECHNOLOGY_IMAGE_MANIFEST } from './images';
import { TECH_STANDARD_APPROACH } from './part1';
import type { TechnologyConfig } from './types';

export const TECHNOLOGIES_PART_2: TechnologyConfig[] = [
  {
    groupId: 'ai-transformation',
    groupLabel: 'AI TRANSFORMATION',
    category: 'Technologies',
    slug: 'ai-automation',
    name: 'AI Automation',
    shortDescription:
      'Connected business workflows combining orchestration, APIs and AI models.',
    seoTitle: 'AI Automation | Plivexa Technologies',
    seoDescription:
      'Transform repetitive business operations into intelligent, connected workflows powered by AI with Plivexa Technologies.',
    hero: {
      heading: 'AI Automation',
      description:
        'Transform repetitive business operations into intelligent, connected workflows powered by AI.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation'].hero.local,
      fallbackImage: '/assets/plivexa-software-engineering.webp',
      imageAlt: 'Automated industrial and operational workflow environment',
    },
    overview: {
      heading: 'Workflow Orchestration Meets AI',
      description:
        'AI automation combines deterministic workflow orchestration, business rules and API integrations with AI classification, extraction and summarization—eliminating manual data bottlenecks reliably.',
      capabilities: [
        {
          title: 'Intelligent Workflow Design',
          description: 'Map triggers, validations and exception paths cleanly.',
          icon: 'workflow',
        },
        {
          title: 'AI-Powered Task Execution',
          description: 'Classify emails, extract document fields and draft responses.',
          icon: 'cpu',
        },
        {
          title: 'Business System Integration',
          description: 'Connect CRMs, accounting, spreadsheets and internal APIs.',
          icon: 'layers',
        },
        {
          title: 'Workflow Monitoring',
          description: 'Track execution logs, retries and error alerts in real time.',
          icon: 'barChart',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Growing teams lose hours each week to manual copy-pasting and disconnected software.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation'].overview.local,
      fallbackImage: '/assets/plivexa-business-value.webp',
      imageAlt: 'Operations specialist managing connected digital workflows',
      items: [
        {
          title: 'Repetitive manual processes',
          description: 'Routine triage, formatting and routing drain team bandwidth.',
          icon: 'clock',
        },
        {
          title: 'Data entry across multiple systems',
          description: 'Re-keying information between forms and ERPs causes errors.',
          icon: 'fileText',
        },
        {
          title: 'Disconnected applications',
          description: 'Tools operate in silos without reliable webhook or API sync.',
          icon: 'layers',
        },
        {
          title: 'Operational bottlenecks',
          description: 'Manual approvals and reporting slow down customer turnaround.',
          icon: 'zap',
        },
      ],
    },
    solutions: {
      heading: 'Our AI Automation Solutions',
      subtitle:
        'Practical, observable automations built around your existing tools and approvals.',
      items: [
        {
          title: 'Document processing automation',
          description: 'Parse invoices, receipts and forms into structured records.',
          icon: 'fileText',
        },
        {
          title: 'Email and communication automation',
          description: 'Classify, summarize and route inbound messages automatically.',
          icon: 'messageSquare',
        },
        {
          title: 'Business workflow automation',
          description: 'Orchestrate multi-step handoffs across departments.',
          icon: 'workflow',
        },
        {
          title: 'Data extraction and processing',
          description: 'Clean, validate and sync records across databases and sheets.',
          icon: 'database',
        },
        {
          title: 'AI-powered approval workflows',
          description: 'Pre-screen submissions and highlight anomalies for reviewers.',
          icon: 'shield',
        },
        {
          title: 'Intelligent reporting automation',
          description: 'Compile recurring operational summaries on schedule.',
          icon: 'barChart',
        },
      ],
    },
    useCases: {
      heading: 'Where AI Automation Creates Impact',
      items: [
        {
          title: 'Automated invoice processing',
          description:
            'Extract vendor, line-item and tax fields from incoming PDFs and push verified entries to accounting.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation'].uc1.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Automated warehouse and invoice scanning operations',
          href: '/services/ai-workflow-automation',
        },
        {
          title: 'Document data extraction',
          description:
            'Turn unstructured attachments and forms into clean, validated records ready for your CRM or ERP.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation'].uc2.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Financial and document extraction workstation',
          href: '/services/nlp-development',
        },
        {
          title: 'Cross-platform business workflows',
          description:
            'Keep sales, fulfillment and support tools synchronized automatically via resilient webhooks and APIs.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation'].uc3.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Network infrastructure connecting cross-platform workflows',
          href: '/services/workflow-management-software',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'Python',
      'n8n',
      'Make',
      'Zapier',
      'LangChain',
      'OpenAI',
      'Node.js',
      'REST APIs',
    ],
    faqs: [
      {
        question: 'When do you use n8n, Make or Zapier vs. custom Python/Node.js pipelines?',
        answer:
          'We use visual orchestrators like n8n or Make for rapid SaaS integrations, and custom Python/Node.js services when workflows require complex logic, high volume or strict hosting control.',
      },
      {
        question: 'Can we keep human approval steps inside an automated workflow?',
        answer:
          'Yes. We regularly include Slack, email or dashboard approval checkpoints before high-stakes actions execute.',
      },
      {
        question: 'What happens if an external API is temporarily unavailable?',
        answer:
          'We build retry queues, dead-letter handling and instant error notifications so no records are silently dropped.',
      },
      {
        question: 'Can AI automation work with our legacy software?',
        answer:
          'Yes. We connect via REST APIs, webhooks, database connectors or structured file/email ingestion.',
      },
      {
        question: 'How quickly can an initial automation go live?',
        answer:
          'Targeted document or CRM automations typically launch within 2 to 4 weeks.',
      },
    ],
    cta: {
      headline: 'Ready to Automate Manual Workflows?',
      description:
        'Connect your tools and eliminate repetitive operational work with Plivexa.',
    },
  },
  {
    groupId: 'ai-transformation',
    groupLabel: 'AI TRANSFORMATION',
    category: 'Technologies',
    slug: 'ai-automation-agency',
    name: 'AI Automation Agency',
    shortDescription:
      'End-to-end AI operational transformation from process audit to deployment.',
    seoTitle: 'AI Automation Agency | Plivexa Technologies',
    seoDescription:
      'Build and implement intelligent automation systems that reduce repetitive work and improve business operations with Plivexa Technologies.',
    hero: {
      heading: 'AI Automation Agency',
      description:
        'Build and implement intelligent automation systems that reduce repetitive work and improve business operations.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation-agency'].hero.local,
      fallbackImage: '/assets/plivexa-ai-consulting.webp',
      imageAlt: 'Consulting team planning AI operational transformation',
    },
    overview: {
      heading: 'End-to-End Operational Transformation',
      description:
        'As an engineering-led AI automation partner, Plivexa handles everything from process auditing and architecture design to custom API development, AI integration and ongoing optimization.',
      capabilities: [
        {
          title: 'Business Process Analysis',
          description: 'Identify high-ROI bottlenecks across sales, ops and admin.',
          icon: 'compass',
        },
        {
          title: 'Automation Architecture',
          description: 'Design resilient, maintainable workflows with clear governance.',
          icon: 'layers',
        },
        {
          title: 'AI Integration',
          description: 'Embed LLMs, extraction and routing into daily operations.',
          icon: 'cpu',
        },
        {
          title: 'Continuous Optimization',
          description: 'Monitor runtimes, refine prompts and expand automation coverage.',
          icon: 'zap',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Organizations know automation is needed, but lack internal engineering capacity to connect systems cleanly.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation-agency'].overview.local,
      fallbackImage: '/assets/plivexa-business-value.webp',
      imageAlt: 'Strategy workshop identifying operational bottlenecks',
      items: [
        {
          title: 'Time-consuming operational processes',
          description: 'Manual coordination slows down onboarding, billing and delivery.',
          icon: 'clock',
        },
        {
          title: 'Multiple disconnected tools',
          description: 'CRM, forms, project boards and email operate independently.',
          icon: 'layers',
        },
        {
          title: 'Growing administrative workloads',
          description: 'Scaling headcount for repetitive admin tasks hurts margins.',
          icon: 'barChart',
        },
        {
          title: 'Difficulty spotting automation wins',
          description: 'Teams need structured ROI prioritization before building.',
          icon: 'compass',
        },
      ],
    },
    solutions: {
      heading: 'Our Agency Automation Solutions',
      subtitle:
        'Turnkey implementation of connected AI workflows across your revenue and operations teams.',
      items: [
        {
          title: 'End-to-end business automation',
          description: 'Unify lead intake, onboarding, billing and reporting.',
          icon: 'workflow',
        },
        {
          title: 'AI-powered customer operations',
          description: 'Triage support tickets and draft grounded responses faster.',
          icon: 'messageSquare',
        },
        {
          title: 'Sales workflow automation',
          description: 'Enrich leads, update CRM stages and automate follow-ups.',
          icon: 'zap',
        },
        {
          title: 'Operations automation',
          description: 'Coordinate task assignments, alerts and SLA tracking.',
          icon: 'layers',
        },
        {
          title: 'Document and data automation',
          description: 'Extract and validate structured records from incoming files.',
          icon: 'fileText',
        },
        {
          title: 'Custom AI agent implementation',
          description: 'Deploy governed agents for multi-step internal processes.',
          icon: 'bot',
        },
      ],
    },
    useCases: {
      heading: 'Where Agency Automation Creates Impact',
      items: [
        {
          title: 'Automated lead management',
          description:
            'Capture website and ad leads, enrich company details, assign owners and trigger instant follow-ups in HubSpot or your CRM.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation-agency'].uc1.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Sales team reviewing automated lead pipeline',
          href: '/services/crm-development',
        },
        {
          title: 'Intelligent business administration',
          description:
            'Automate client onboarding checklists, contract generation triggers and weekly status digests.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation-agency'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Corporate team coordinating digital transformation',
          href: '/services/ai-workflow-automation',
        },
        {
          title: 'Integrated customer operations',
          description:
            'Connect helpdesk, billing and internal chat so customer requests are resolved with full context.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-automation-agency'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Operations board mapping connected customer workflows',
          href: '/services/ai-integration',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'n8n',
      'Make',
      'Zapier',
      'Python',
      'OpenAI',
      'LangChain',
      'HubSpot APIs',
      'REST APIs',
    ],
    faqs: [
      {
        question: 'How does working with Plivexa as an AI Automation Agency work?',
        answer:
          'We start with a process audit to map your current tools and bottlenecks, prioritize high-impact workflows, and deliver production automations in weekly sprints.',
      },
      {
        question: 'Do we need an internal technical team to maintain the automations?',
        answer:
          'No. We provide clean documentation, error monitoring dashboards and ongoing support retainers if you want us to manage updates.',
      },
      {
        question: 'Can you self-host n8n on our own cloud infrastructure?',
        answer:
          'Yes. We regularly deploy self-hosted n8n and custom Python workers on your AWS or private cloud for greater data control.',
      },
      {
        question: 'Which CRMs and business tools can you integrate?',
        answer:
          'We integrate HubSpot, Salesforce, Zoho, Slack, Google Workspace, Microsoft 365, Stripe, PostgreSQL and custom REST APIs.',
      },
      {
        question: 'How do you measure automation success?',
        answer:
          'We track hours saved, turnaround time reduction, error rates and workflow reliability metrics.',
      },
    ],
    cta: {
      headline: 'Ready to Scale Operations Without Adding Manual Work?',
      description:
        'Partner with Plivexa to design and deploy end-to-end AI automation.',
    },
  },
  {
    groupId: 'ai-transformation',
    groupLabel: 'AI TRANSFORMATION',
    category: 'Technologies',
    slug: 'machine-learning-consulting',
    name: 'Machine Learning Consulting',
    shortDescription:
      'Predictive modeling, forecasting and MLOps engineered for production.',
    seoTitle: 'Machine Learning Consulting | Plivexa Technologies',
    seoDescription:
      'Turn business data into intelligent models, predictive insights and production-ready machine learning applications with Plivexa Technologies.',
    hero: {
      heading: 'Machine Learning Consulting',
      description:
        'Turn business data into intelligent models, predictive insights and production-ready machine learning applications.',
      image: TECHNOLOGY_IMAGE_MANIFEST['machine-learning-consulting'].hero.local,
      fallbackImage: '/assets/plivexa-ai-innovation.webp',
      imageAlt: 'Data science workstation displaying machine learning metrics',
    },
    overview: {
      heading: 'From Raw Data to Production ML',
      description:
        'Successful machine learning covers the full lifecycle: framing the right business objective, cleaning and engineering features, training and validating models, and deploying monitored MLOps pipelines.',
      capabilities: [
        {
          title: 'ML Strategy and Problem Framing',
          description: 'Translate business KPIs into measurable prediction targets.',
          icon: 'compass',
        },
        {
          title: 'Model Development',
          description: 'Train and benchmark tabular, time-series and deep learning models.',
          icon: 'cpu',
        },
        {
          title: 'Model Deployment',
          description: 'Serve batch or real-time predictions via containerized APIs.',
          icon: 'server',
        },
        {
          title: 'MLOps and Monitoring',
          description: 'Track model drift, feature quality and retraining schedules.',
          icon: 'barChart',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Many organizations collect rich historical data but struggle to turn it into reliable operational predictions.',
      image: TECHNOLOGY_IMAGE_MANIFEST['machine-learning-consulting'].overview.local,
      fallbackImage: '/assets/plivexa-software-engineering.webp',
      imageAlt: 'Analytics dashboard showing predictive model performance',
      items: [
        {
          title: 'Underutilized business data',
          description: 'Years of transaction and operational logs sit unused in silos.',
          icon: 'database',
        },
        {
          title: 'Unclear ML opportunities',
          description: 'Teams struggle to separate high-value use cases from hype.',
          icon: 'compass',
        },
        {
          title: 'Model performance limitations',
          description: 'Noisy features and data leakage hurt real-world accuracy.',
          icon: 'barChart',
        },
        {
          title: 'Deployment and monitoring complexity',
          description: 'Keeping models accurate over time requires MLOps discipline.',
          icon: 'server',
        },
      ],
    },
    solutions: {
      heading: 'Our Machine Learning Solutions',
      subtitle:
        'Custom statistical and deep learning systems engineered for measurable business decisions.',
      items: [
        {
          title: 'Predictive modeling',
          description: 'Anticipate operational demand, risk and resource needs.',
          icon: 'barChart',
        },
        {
          title: 'Classification systems',
          description: 'Categorize tickets, transactions, leads and documents accurately.',
          icon: 'layers',
        },
        {
          title: 'Regression applications',
          description: 'Estimate pricing, turnaround times and continuous metrics.',
          icon: 'cpu',
        },
        {
          title: 'Forecasting solutions',
          description: 'Model seasonal demand, inventory and capacity planning.',
          icon: 'clock',
        },
        {
          title: 'Recommendation engines',
          description: 'Personalize product, content and next-best-action discovery.',
          icon: 'sparkles',
        },
        {
          title: 'ML model deployment and monitoring',
          description: 'Containerized inference APIs with MLflow tracking and alerts.',
          icon: 'server',
        },
      ],
    },
    useCases: {
      heading: 'Where Machine Learning Creates Impact',
      items: [
        {
          title: 'Demand forecasting',
          description:
            'Improve inventory and staffing plans using time-series models trained on historical sales and seasonality.',
          image: TECHNOLOGY_IMAGE_MANIFEST['machine-learning-consulting'].uc1.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'High-performance compute cluster for ML training',
          href: '/services/predictive-analytics',
        },
        {
          title: 'Customer churn prediction',
          description:
            'Identify at-risk accounts early from usage and support signals so retention teams can act proactively.',
          image: TECHNOLOGY_IMAGE_MANIFEST['machine-learning-consulting'].uc2.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Retail and customer operations analytics environment',
          href: '/services/machine-learning-development',
        },
        {
          title: 'Intelligent recommendations',
          description:
            'Increase engagement and average order value with hybrid collaborative and content-based recommenders.',
          image: TECHNOLOGY_IMAGE_MANIFEST['machine-learning-consulting'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Financial and product analytics monitor',
          href: '/services/recommendation-system-development',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'Python',
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'XGBoost',
      'MLflow',
      'FastAPI',
      'Docker',
    ],
    faqs: [
      {
        question: 'How much historical data do we need for machine learning?',
        answer:
          'It depends on the problem. Tabular models like XGBoost can perform well with thousands of clean records, and we assess data readiness during Discovery before modeling.',
      },
      {
        question: 'Do you help clean and structure messy data first?',
        answer:
          'Yes. Feature engineering, missing-value handling and reproducible data pipelines are core parts of every ML engagement.',
      },
      {
        question: 'How are ML models deployed into our applications?',
        answer:
          'We package models as Dockerized FastAPI services or scheduled batch jobs with MLflow versioning and monitoring.',
      },
      {
        question: 'How do you prevent models from degrading over time?',
        answer:
          'We monitor input data drift and prediction distributions, and establish clear retraining triggers.',
      },
      {
        question: 'Can you explain why a model made a specific prediction?',
        answer:
          'Yes. We use feature-importance and explainability tooling so business teams understand key drivers.',
      },
    ],
    cta: {
      headline: 'Ready to Turn Your Data Into Predictive Intelligence?',
      description:
        'Work with Plivexa to build, deploy and monitor production machine learning.',
    },
  },
  {
    groupId: 'ai-transformation',
    groupLabel: 'AI TRANSFORMATION',
    category: 'Technologies',
    slug: 'ai-strategy-consulting',
    name: 'AI Strategy Consulting',
    shortDescription:
      'Practical AI roadmaps, readiness assessments and governance planning.',
    seoTitle: 'AI Strategy Consulting | Plivexa Technologies',
    seoDescription:
      'Turn your AI ambitions into a practical roadmap aligned with business objectives, operational priorities and measurable outcomes.',
    hero: {
      heading: 'AI Strategy Consulting',
      description:
        'Turn your AI ambitions into a practical roadmap aligned with business objectives, operational priorities and measurable outcomes.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-strategy-consulting'].hero.local,
      fallbackImage: '/assets/plivexa-ai-consulting.webp',
      imageAlt: 'Executive boardroom session for AI strategy consulting',
    },
    overview: {
      heading: 'Clarity Before Capital Commitment',
      description:
        'Successful AI adoption starts with business clarity—identifying where AI creates real operational leverage, evaluating data and infrastructure readiness, and sequencing pilots into a governable roadmap.',
      capabilities: [
        {
          title: 'AI Opportunity Assessment',
          description: 'Benchmark high-impact workflows across departments.',
          icon: 'compass',
        },
        {
          title: 'Business Process Evaluation',
          description: 'Audit data quality, systems and integration feasibility.',
          icon: 'layers',
        },
        {
          title: 'AI Roadmap Development',
          description: 'Sequence quick wins and foundational platform investments.',
          icon: 'barChart',
        },
        {
          title: 'AI Governance Planning',
          description: 'Establish privacy, security and human-oversight standards.',
          icon: 'shield',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Leadership teams face pressure to adopt AI, but scattered experiments rarely deliver business value.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-strategy-consulting'].overview.local,
      fallbackImage: '/assets/plivexa-business-value.webp',
      imageAlt: 'Business presentation reviewing AI transformation priorities',
      items: [
        {
          title: 'Unclear AI adoption priorities',
          description: 'Too many ideas compete without clear ROI or feasibility ranking.',
          icon: 'compass',
        },
        {
          title: 'Uncertain business value',
          description: 'Teams struggle to tie AI pilots to measurable cost or revenue KPIs.',
          icon: 'barChart',
        },
        {
          title: 'Disconnected AI initiatives',
          description: 'Isolated tools create shadow IT and duplicated spend.',
          icon: 'layers',
        },
        {
          title: 'Data readiness and governance concerns',
          description: 'Unclear policies around privacy and accuracy stall approvals.',
          icon: 'shield',
        },
      ],
    },
    solutions: {
      heading: 'Our AI Strategy Solutions',
      subtitle:
        'Structured advisory engagements that bridge executive goals and engineering execution.',
      items: [
        {
          title: 'AI readiness assessments',
          description: 'Evaluate data, cloud infrastructure and team capabilities.',
          icon: 'shield',
        },
        {
          title: 'AI opportunity identification',
          description: 'Map high-leverage automation, RAG and analytics candidates.',
          icon: 'compass',
        },
        {
          title: 'AI implementation roadmaps',
          description: 'Phased delivery plans with realistic timelines and budgets.',
          icon: 'layers',
        },
        {
          title: 'AI use-case prioritization',
          description: 'Score initiatives by business impact, effort and risk.',
          icon: 'barChart',
        },
        {
          title: 'AI governance frameworks',
          description: 'Define data handling, model evaluation and review standards.',
          icon: 'fileText',
        },
        {
          title: 'AI proof-of-concept planning',
          description: 'Scope focused 2–4 week PoCs with clear success criteria.',
          icon: 'zap',
        },
      ],
    },
    useCases: {
      heading: 'Where AI Strategy Creates Impact',
      items: [
        {
          title: 'Enterprise AI adoption planning',
          description:
            'Align leadership, IT and operations around a unified, phased AI architecture instead of ad-hoc tools.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-strategy-consulting'].uc1.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Corporate leadership discussing enterprise AI adoption',
          href: '/services/custom-ai-solutions',
        },
        {
          title: 'AI opportunity evaluation',
          description:
            'Audit departments systematically to uncover workflows where AI delivers measurable time and quality gains.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-strategy-consulting'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Modern corporate headquarters',
          href: '/services/ai-integration',
        },
        {
          title: 'AI transformation roadmaps',
          description:
            'Move from strategy decks into scoped technical blueprints ready for engineering execution.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-strategy-consulting'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Executive planning AI transformation roadmap on laptop',
          href: '/services/prototype-mvp-development',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'OpenAI',
      'Microsoft Azure AI',
      'AWS',
      'Google Cloud',
      'Python',
      'Power BI',
      'MLflow',
    ],
    faqs: [
      {
        question: 'What deliverables do we receive from an AI Strategy engagement?',
        answer:
          'You receive a prioritized use-case matrix, data and architecture readiness audit, governance guidelines, and a phased implementation roadmap with cost/timeline estimates.',
      },
      {
        question: 'Is AI Strategy Consulting only for large enterprises?',
        answer:
          'No. Growing mid-market businesses and funded startups use our advisory sprints to avoid costly missteps before investing in engineering.',
      },
      {
        question: 'Can Plivexa also build the solutions on the roadmap?',
        answer:
          'Yes. Our consulting architects work directly with our software and AI engineering teams so strategy translates smoothly into production.',
      },
      {
        question: 'How long does an AI readiness and roadmap assessment take?',
        answer:
          'Typically 2 to 3 weeks depending on the number of departments and systems involved.',
      },
      {
        question: 'Do you help us decide between build vs. buy?',
        answer:
          'Yes. We objectively recommend off-the-shelf tools where they fit, and custom engineering only where it creates clear differentiation or ROI.',
      },
    ],
    cta: {
      headline: 'Ready to Build a Practical AI Roadmap?',
      description:
        'Connect with Plivexa to align your AI investments with real business outcomes.',
    },
  },
  {
    groupId: 'ai-transformation',
    groupLabel: 'AI TRANSFORMATION',
    category: 'Technologies',
    slug: 'sovereign-ai',
    name: 'Sovereign AI',
    shortDescription:
      'Private, self-hosted AI infrastructure with full control over models and data.',
    seoTitle: 'Sovereign AI | Plivexa Technologies',
    seoDescription:
      'Deploy private AI systems with greater control over your infrastructure, open-weight models, data and governance with Plivexa Technologies.',
    hero: {
      heading: 'Sovereign AI',
      description:
        'Deploy private AI systems with greater control over your infrastructure, models, data and governance.',
      image: TECHNOLOGY_IMAGE_MANIFEST['sovereign-ai'].hero.local,
      fallbackImage: '/assets/plivexa-ai-innovation.webp',
      imageAlt: 'Enterprise server racks for private Sovereign AI deployment',
    },
    overview: {
      heading: 'Own Your Models, Infrastructure and Data',
      description:
        'Sovereign AI enables organizations to run open-weight language and embedding models inside their own VPC or on-premise GPU infrastructure—reducing external API dependencies and strengthening data governance.',
      capabilities: [
        {
          title: 'Private Model Deployment',
          description: 'Serve open-weight LLMs inside your isolated cloud or data center.',
          icon: 'server',
        },
        {
          title: 'On-Premise AI Infrastructure',
          description: 'Configure GPU clusters, vLLM and container orchestration.',
          icon: 'layers',
        },
        {
          title: 'Data Governance and Security',
          description: 'Keep prompts, documents and logs within your network boundary.',
          icon: 'shield',
        },
        {
          title: 'Model Optimization',
          description: 'Apply quantization, batching and caching for efficient inference.',
          icon: 'zap',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Regulated and data-sensitive organizations need AI capabilities without sending proprietary data to external endpoints.',
      image: TECHNOLOGY_IMAGE_MANIFEST['sovereign-ai'].overview.local,
      fallbackImage: '/assets/plivexa-software-engineering.webp',
      imageAlt: 'Private data center corridor for Sovereign AI',
      items: [
        {
          title: 'Sensitive data exposure concerns',
          description: 'Teams need strict control over where prompts and files travel.',
          icon: 'shield',
        },
        {
          title: 'Dependence on external AI services',
          description: 'Third-party API changes or rate limits can disrupt operations.',
          icon: 'globe',
        },
        {
          title: 'Infrastructure and compliance needs',
          description: 'Internal policies often mandate VPC or on-premise hosting.',
          icon: 'server',
        },
        {
          title: 'Unpredictable model usage costs',
          description: 'High-volume per-token billing can escalate quickly at scale.',
          icon: 'barChart',
        },
      ],
    },
    solutions: {
      heading: 'Our Sovereign AI Solutions',
      subtitle:
        'Private, self-hosted AI stacks engineered around open-weight models and your infrastructure.',
      items: [
        {
          title: 'Self-hosted LLM deployment',
          description: 'Run Llama, Mistral or Qwen models on dedicated GPU nodes.',
          icon: 'server',
        },
        {
          title: 'Private RAG infrastructure',
          description: 'Keep embeddings, vector stores and inference fully internal.',
          icon: 'database',
        },
        {
          title: 'Open-weight model integration',
          description: 'Select and tune open models suited to your domain tasks.',
          icon: 'cpu',
        },
        {
          title: 'On-premise AI applications',
          description: 'Deploy internal copilots inside air-gapped or VPC networks.',
          icon: 'layers',
        },
        {
          title: 'Private enterprise AI assistants',
          description: 'Role-governed chat and document assistants for internal teams.',
          icon: 'bot',
        },
        {
          title: 'AI infrastructure optimization',
          description: 'Right-size GPUs, quantization and vLLM serving throughput.',
          icon: 'zap',
        },
      ],
    },
    useCases: {
      heading: 'Where Sovereign AI Creates Impact',
      items: [
        {
          title: 'Private enterprise knowledge systems',
          description:
            'Query sensitive internal policies, engineering specs and reports using self-hosted RAG and open-weight LLMs.',
          image: TECHNOLOGY_IMAGE_MANIFEST['sovereign-ai'].uc1.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Dedicated GPU server hardware for private AI',
          href: '/services/rag-development',
        },
        {
          title: 'Internal AI assistants',
          description:
            'Provide teams with a fast internal copilot running entirely inside your virtual private cloud.',
          image: TECHNOLOGY_IMAGE_MANIFEST['sovereign-ai'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Security operations center monitoring private AI',
          href: '/services/ai-copilot-integration',
        },
        {
          title: 'Controlled AI environments',
          description:
            'Operate repeatable, version-locked model inference without unexpected external provider updates.',
          image: TECHNOLOGY_IMAGE_MANIFEST['sovereign-ai'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Fiber optic network infrastructure for private cloud AI',
          href: '/services/custom-ai-solutions',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'Llama',
      'Mistral',
      'Qwen',
      'vLLM',
      'Ollama',
      'Hugging Face',
      'Kubernetes',
      'Docker',
      'NVIDIA CUDA',
    ],
    faqs: [
      {
        question: 'What is Sovereign AI in practical business terms?',
        answer:
          'Sovereign AI means hosting open-weight AI models, vector databases and application APIs on infrastructure you control—such as your own cloud VPC or on-premise servers.',
      },
      {
        question: 'Can open-weight models match our business accuracy needs?',
        answer:
          'Modern open-weight models like Llama, Mistral and Qwen—paired with well-engineered RAG and task-specific evaluation—handle summarization, extraction and Q&A effectively.',
      },
      {
        question: 'What infrastructure is required to self-host an LLM?',
        answer:
          'Requirements depend on model size and concurrency. We benchmark quantized and full-precision models using vLLM or Ollama to right-size your GPU footprint.',
      },
      {
        question: 'Does Sovereign AI guarantee compliance automatically?',
        answer:
          'No single tool guarantees compliance on its own. Self-hosting gives your security and legal teams greater control over data residency, access logs and network isolation.',
      },
      {
        question: 'Can we start in a private cloud VPC and later move on-premise?',
        answer:
          'Yes. Because we containerize the entire stack with Docker and Kubernetes, workloads can be deployed across private cloud or on-premise GPU servers.',
      },
    ],
    cta: {
      headline: 'Ready to Deploy Private, Self-Hosted AI?',
      description:
        'Talk with Plivexa about architecting Sovereign AI on infrastructure you control.',
    },
  },
];
