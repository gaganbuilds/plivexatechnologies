import type { ServiceConfig } from './types';

export const AI_AUGMENTATION_SERVICES: ServiceConfig[] = [
  {
    categoryId: 'ai-augmentation',
    category: 'AI Augmentation Services',
    slug: 'ai-integration',
    name: 'AI Integration & Implementation',
    seoTitle: 'AI Integration & Implementation | Plivexa Technologies',
    seoDescription:
      'Seamlessly integrate generative AI, LLM APIs and intelligent automation into your existing web, mobile and enterprise software.',
    hero: {
      headline: 'AI Integration & Implementation',
      highlightWord: 'AI Integration',
      description:
        'Embed practical AI capabilities directly into your existing software products, databases and internal tools without rebuilding from scratch.',
      image: '/assets/service-visuals/ai-integration-hero.webp',
      imageAlt: 'AI integration into existing enterprise software architecture',
    },
    about: {
      heading: 'Upgrade Existing Software With Practical Intelligence',
      paragraphs: [
        'You do not need to replace working software to benefit from modern AI. Our AI Integration & Implementation service connects language models, semantic search and classification pipelines directly into your current stack.',
        'We handle API orchestration, latency caching, rate-limit resilience, data privacy boundaries and evaluation testing so AI features feel native to your product.',
      ],
      image: '/assets/service-visuals/ai-integration-about.webp',
      imageAlt: 'Engineers integrating AI APIs into production software',
    },
    benefits: [
      {
        title: 'Zero-Rewrite Adoption',
        description: 'Add AI features cleanly via modular microservices and typed APIs.',
        icon: 'code',
      },
      {
        title: 'Resilient API Orchestration',
        description: 'Retries, timeouts, fallbacks and rate-limit handling built for production.',
        icon: 'shield',
      },
      {
        title: 'Semantic Search Upgrade',
        description: 'Replace rigid keyword search with natural-language intent matching.',
        icon: 'database',
      },
      {
        title: 'Latency & Cost Controls',
        description: 'Response caching, streaming UX and smart model routing.',
        icon: 'zap',
      },
      {
        title: 'Clean UI Integration',
        description: 'Inline AI actions embedded naturally where users already work.',
        icon: 'sparkles',
      },
      {
        title: 'Usage & Quality Telemetry',
        description: 'Track adoption, response quality and token spend in one view.',
        icon: 'barChart',
      },
    ],
    industries: [
      { name: 'Finance', icon: 'finance' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Education', icon: 'education' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Customer Support', icon: 'support' },
    ],
    technologies: [
      'Python',
      'TypeScript',
      'OpenAI APIs',
      'Anthropic APIs',
      'FastAPI',
      'REST & Webhooks',
      'PostgreSQL (pgvector)',
      'Cloud Functions',
    ],
    faqs: [
      {
        question: 'Can you add AI features to our existing React, Node.js or Python app?',
        answer:
          'Yes. We build clean API endpoints and frontend components that integrate directly into your existing codebase.',
      },
      {
        question: 'How long does a typical AI integration take?',
        answer:
          'Focused integrations like smart search, summarization or ticket classification typically take 3 to 6 weeks.',
      },
      {
        question: 'What happens if an external AI provider experiences downtime?',
        answer:
          'We implement graceful fallback states, timeout handling and optional secondary model routing so your core app stays reliable.',
      },
      {
        question: 'How do you keep sensitive customer data secure during AI calls?',
        answer:
          'We use enterprise zero-data-retention API configurations, strip unnecessary PII and enforce strict access checks.',
      },
      {
        question: 'Can we test AI accuracy before rolling it out to all users?',
        answer:
          'Yes. We support feature flags and staged rollouts with evaluation benchmarks before full release.',
      },
    ],
    cta: {
      headline: 'Ready to Embed AI Into Your Software?',
      description:
        'Connect reliable AI capabilities to your existing applications without disrupting operations.',
    },
  },
  {
    categoryId: 'ai-augmentation',
    category: 'AI Augmentation Services',
    slug: 'ai-copilot-integration',
    name: 'AI Copilot & Assistant Integration',
    seoTitle: 'AI Copilot & Assistant Integration | Plivexa Technologies',
    seoDescription:
      'Custom in-app AI copilots and internal employee assistants that understand user context, answer questions and accelerate daily tasks.',
    hero: {
      headline: 'AI Copilot & Assistant Integration',
      highlightWord: 'AI Copilot',
      description:
        'Equip your teams and customers with context-aware in-app AI copilots that summarize records, draft responses and guide complex tasks.',
      image: '/assets/service-visuals/ai-copilot-integration-hero.webp',
      imageAlt: 'Team using an integrated enterprise AI copilot',
    },
    about: {
      heading: 'Context-Aware Assistants Built Inside Your Product',
      paragraphs: [
        'Generic chat windows force employees to copy-paste data out of their work tools. Our AI Copilot & Assistant Integration embeds an intelligent assistant directly inside your dashboard, CRM or SaaS application with live awareness of what the user is viewing.',
        'Copilots can summarize long records, draft communications, retrieve policy citations and trigger approved actions with a single click.',
      ],
      image: '/assets/service-visuals/ai-copilot-integration-about.webp',
      imageAlt: 'Developers building contextual AI copilot interfaces',
    },
    benefits: [
      {
        title: 'Screen & Record Context',
        description: 'Copilot understands the active customer, ticket, project or document.',
        icon: 'sparkles',
      },
      {
        title: 'One-Click Action Drafts',
        description: 'Generate email replies, summaries and structured form entries fast.',
        icon: 'zap',
      },
      {
        title: 'Permission-Scoped Access',
        description: 'Assistant only reads records the logged-in user is authorized to see.',
        icon: 'shield',
      },
      {
        title: 'Knowledge & Data Retrieval',
        description: 'Combines live database records with internal SOPs and guidelines.',
        icon: 'database',
      },
      {
        title: 'User Review Before Commit',
        description: 'Every generated action is previewed and confirmed by the user.',
        icon: 'workflow',
      },
      {
        title: 'Clean Side-Panel UX',
        description: 'Keyboard-accessible copilot drawer that never crowds core workspaces.',
        icon: 'layers',
      },
    ],
    industries: [
      { name: 'Customer Support', icon: 'support' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Education', icon: 'education' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Logistics', icon: 'logistics' },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'Streaming APIs',
      'RAG & Vector Search',
      'Tool Calling',
      'FastAPI',
      'PostgreSQL',
    ],
    faqs: [
      {
        question: 'How is an in-app AI copilot different from a public chatbot?',
        answer:
          'An in-app copilot reads the user’s active workspace context, respects their exact permissions and can prefill forms or trigger approved workflows.',
      },
      {
        question: 'Can the copilot execute actions in our database?',
        answer:
          'Yes—using human-confirmed tool calls where the copilot proposes an action and the user approves it before execution.',
      },
      {
        question: 'Will the copilot slow down our main application?',
        answer:
          'No. The copilot runs asynchronously with streaming responses so your primary UI remains completely responsive.',
      },
      {
        question: 'Can we customize the copilot’s tone and instructions per department?',
        answer:
          'Yes. Different roles (e.g., support vs. finance) can have tailored prompts, tools and knowledge sources.',
      },
      {
        question: 'How do you track whether teams find the copilot helpful?',
        answer:
          'We include lightweight thumbs-up/down feedback, acceptance rates on drafts and usage analytics.',
      },
    ],
    cta: {
      headline: 'Ready to Add a Copilot to Your Product?',
      description:
        'Give your users and teams a context-aware AI assistant built into their daily workflow.',
    },
  },
  {
    categoryId: 'ai-augmentation',
    category: 'AI Augmentation Services',
    slug: 'ai-workflow-automation',
    name: 'AI Workflow Automation',
    seoTitle: 'AI Workflow Automation | Plivexa Technologies',
    seoDescription:
      'Automate repetitive document processing, email triage, data entry and cross-system operations with governed AI workflow automation.',
    hero: {
      headline: 'AI Workflow Automation',
      highlightWord: 'Automation',
      description:
        'Eliminate repetitive manual tasks by connecting email, documents, APIs and AI reasoning into dependable automated pipelines.',
      image: '/assets/service-visuals/ai-workflow-automation-hero.webp',
      imageAlt: 'Automated AI workflow pipeline and system integrations',
    },
    about: {
      heading: 'Intelligent Automation Across Tools That Don’t Talk',
      paragraphs: [
        'Traditional automation breaks whenever inputs are unstructured—like PDF invoices, free-text emails or varied spreadsheets. AI Workflow Automation bridges that gap by combining deterministic API orchestration with intelligent extraction and classification.',
        'We automate end-to-end operational flows with retry queues, exception routing and clear audit logs so teams focus on high-judgment work.',
      ],
      image: '/assets/service-visuals/ai-workflow-automation-about.webp',
      imageAlt: 'Operations team reviewing automated business workflows',
    },
    benefits: [
      {
        title: 'Unstructured Input Handling',
        description: 'Extract clean fields from emails, PDFs, forms and support messages.',
        icon: 'sparkles',
      },
      {
        title: 'Cross-App Synchronization',
        description: 'Connect CRMs, ERPs, spreadsheets, Slack, email and billing systems.',
        icon: 'workflow',
      },
      {
        title: 'Exception & Review Queues',
        description: 'Low-confidence items route cleanly to humans instead of failing silently.',
        icon: 'shield',
      },
      {
        title: 'Event & Schedule Triggers',
        description: 'Run automations instantly on webhooks or on predictable schedules.',
        icon: 'zap',
      },
      {
        title: 'Reliable Retry Queues',
        description: 'Dead-letter handling and idempotent jobs prevent duplicate records.',
        icon: 'layers',
      },
      {
        title: 'Execution Logs & Alerts',
        description: 'Full visibility into processed items, errors and operational throughput.',
        icon: 'barChart',
      },
    ],
    industries: [
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Customer Support', icon: 'support' },
    ],
    technologies: [
      'Python',
      'Node.js',
      'Webhooks & REST',
      'OpenAI / Anthropic APIs',
      'OCR & Document AI',
      'Redis / Queues',
      'PostgreSQL',
      'Cloud Functions',
    ],
    faqs: [
      {
        question: 'Which repetitive workflows deliver the fastest ROI with AI automation?',
        answer:
          'Invoice and purchase-order data entry, inbound lead/ticket triage, onboarding document checks and automated weekly reporting.',
      },
      {
        question: 'What happens when an incoming document is unclear or incomplete?',
        answer:
          'We configure confidence checks so uncertain items are flagged in an exception queue for quick human review.',
      },
      {
        question: 'Can AI automation connect to tools that only have email or CSV exports?',
        answer:
          'Yes. Pipelines can watch dedicated inboxes, parse CSV/Excel attachments and push structured data into your target systems.',
      },
      {
        question: 'How do you prevent duplicate actions if a webhook fires twice?',
        answer:
          'Every job uses idempotency keys and state tracking so records are never processed twice.',
      },
      {
        question: 'Can we start with one workflow and expand later?',
        answer:
          'Yes. Most clients automate one high-volume workflow first, validate reliability, and then expand across departments.',
      },
    ],
    cta: {
      headline: 'Ready to Automate Manual Workflows?',
      description:
        'Connect your tools and eliminate repetitive data work with governed AI automation.',
    },
  },
];
