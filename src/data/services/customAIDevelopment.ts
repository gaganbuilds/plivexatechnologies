import type { ServiceConfig } from './types';

export const CUSTOM_AI_DEVELOPMENT_SERVICES: ServiceConfig[] = [
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'custom-ai-solutions',
    name: 'Custom AI Solution Development',
    seoTitle: 'Custom AI Solution Development | Plivexa Technologies',
    seoDescription:
      'Bespoke artificial intelligence systems engineered around your business data, operational workflows and reliability standards.',
    hero: {
      headline: 'Custom AI Solution Development',
      highlightWord: 'AI Solution',
      description:
        'We design and engineer tailored AI systems built around your proprietary data, domain rules and production reliability requirements.',
      image: '/assets/service-visuals/custom-ai-solutions-hero.webp',
      imageAlt: 'Custom enterprise AI architecture and neural network pathways',
    },
    about: {
      heading: 'AI Systems Engineered for Real Operational Needs',
      paragraphs: [
        'Off-the-shelf AI tools rarely fit specialized enterprise workflows, compliance constraints or internal data structures. Our Custom AI Solution Development service builds purpose-built intelligence integrated directly into your software ecosystem.',
        'From problem framing and model selection to evaluation pipelines and API deployment, we deliver practical AI systems teams can monitor, govern and scale.',
      ],
      image: '/assets/service-visuals/custom-ai-solutions-about.webp',
      imageAlt: 'AI engineers collaborating on bespoke enterprise AI architecture',
    },
    benefits: [
      {
        title: 'Domain-Specific Design',
        description: 'AI workflows tailored to your industry terminology, rules and edge cases.',
        icon: 'cpu',
      },
      {
        title: 'Data Privacy & Control',
        description: 'Controlled data pipelines with clear access boundaries and auditability.',
        icon: 'shield',
      },
      {
        title: 'Evaluation-Driven Quality',
        description: 'Structured test suites to measure accuracy and reliability before release.',
        icon: 'barChart',
      },
      {
        title: 'Seamless System Integration',
        description: 'Clean APIs connecting AI capabilities with your existing apps and databases.',
        icon: 'layers',
      },
      {
        title: 'Human-in-the-Loop Controls',
        description: 'Review steps and confidence thresholds where human oversight matters.',
        icon: 'workflow',
      },
      {
        title: 'Cloud-Ready Scalability',
        description: 'Containerized inference and orchestration built for growing workloads.',
        icon: 'zap',
      },
    ],
    industries: [
      { name: 'Finance', icon: 'finance' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Education', icon: 'education' },
      { name: 'Energy', icon: 'energy' },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'OpenAI APIs',
      'Anthropic APIs',
      'PyTorch',
      'Vector Databases',
      'Docker',
      'Cloud Platforms',
    ],
    faqs: [
      {
        question: 'When should a business invest in custom AI instead of off-the-shelf tools?',
        answer:
          'Custom AI is ideal when workflows involve proprietary data, strict security rules, multi-step internal processes or deep integration with existing enterprise software.',
      },
      {
        question: 'How do you validate that an AI solution is accurate enough for production?',
        answer:
          'We build evaluation datasets using real-world edge cases and track precision, latency and fallback behaviour before deploying to users.',
      },
      {
        question: 'Can custom AI models run on our preferred cloud environment?',
        answer:
          'Yes. We deploy across AWS, Azure, Google Cloud or private VPC environments depending on your governance requirements.',
      },
      {
        question: 'Do we need massive amounts of training data to get started?',
        answer:
          'Not always. Many solutions combine pre-trained foundation models with retrieval over your existing documents rather than training from scratch.',
      },
      {
        question: 'How do you handle ongoing model updates and monitoring?',
        answer:
          'We implement logging, prompt/model versioning and performance monitoring so updates can be tested safely over time.',
      },
    ],
    cta: {
      headline: 'Ready to Build a Custom AI Solution?',
      description:
        'Work with Plivexa to turn complex operational challenges into dependable AI systems.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'generative-ai-development',
    name: 'Generative AI Application Development',
    seoTitle: 'Generative AI Application Development | Plivexa Technologies',
    seoDescription:
      'Production-grade generative AI applications, content copilots, document synthesis and multimodal workflows built for enterprise teams.',
    hero: {
      headline: 'Generative AI Application Development',
      highlightWord: 'Generative AI',
      description:
        'We build production-ready generative AI applications that turn unstructured documents, prompts and business context into structured, reliable outputs.',
      image: '/assets/service-visuals/generative-ai-development-hero.webp',
      imageAlt: 'Generative AI application architecture and intelligent workflows',
    },
    about: {
      heading: 'Moving Generative AI Beyond Demos Into Production',
      paragraphs: [
        'Demoing a prompt is easy; shipping a dependable generative AI product is an engineering discipline. We build full-stack GenAI applications featuring streaming interfaces, structured JSON outputs, citation grounding and guardrails.',
        'Our teams help businesses embed text, code and document generation into internal tools and customer-facing products with predictable cost and latency controls.',
      ],
      image: '/assets/service-visuals/generative-ai-development-about.webp',
      imageAlt: 'Full-stack engineering of generative AI user interfaces',
    },
    benefits: [
      {
        title: 'Structured Output Reliability',
        description: 'Schema-validated responses that integrate cleanly with downstream software.',
        icon: 'code',
      },
      {
        title: 'Streaming & Responsive UX',
        description: 'Real-time token streaming and clear loading states for smooth user interaction.',
        icon: 'zap',
      },
      {
        title: 'Prompt & Guardrail Engineering',
        description: 'Input/output filtering and grounded system instructions to reduce off-topic drift.',
        icon: 'shield',
      },
      {
        title: 'Model-Agnostic Routing',
        description: 'Flexibility to switch or combine foundation models as capabilities evolve.',
        icon: 'layers',
      },
      {
        title: 'Token & Cost Observability',
        description: 'Caching, usage tracking and smart model tiering to manage operational spend.',
        icon: 'barChart',
      },
      {
        title: 'Enterprise Auth & Access',
        description: 'Role-based permissions ensuring users only generate from authorized data.',
        icon: 'sparkles',
      },
    ],
    industries: [
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Education', icon: 'education' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Customer Support', icon: 'support' },
      { name: 'Manufacturing', icon: 'manufacturing' },
    ],
    technologies: [
      'Python',
      'TypeScript',
      'React',
      'OpenAI APIs',
      'Anthropic APIs',
      'LangChain',
      'FastAPI',
      'PostgreSQL',
    ],
    faqs: [
      {
        question: 'What kind of generative AI applications does Plivexa build?',
        answer:
          'We build document drafting assistants, research synthesizers, automated report generators, knowledge copilots and customer-facing AI product features.',
      },
      {
        question: 'How do you minimize hallucinations in generative AI apps?',
        answer:
          'We ground responses using Retrieval-Augmented Generation (RAG), enforce strict source citations and validate outputs against structured schemas.',
      },
      {
        question: 'Can we choose which LLM provider powers our application?',
        answer:
          'Yes. We architect clean model abstraction layers supporting OpenAI, Anthropic, Gemini or self-hosted open-weights models.',
      },
      {
        question: 'How do you control API latency and token costs?',
        answer:
          'We use prompt optimization, semantic caching, streaming responses and right-sized models per task.',
      },
      {
        question: 'Is our company data used to train public AI models?',
        answer:
          'We configure enterprise API tiers and private deployments where your prompts and data are not used to train third-party public models.',
      },
    ],
    cta: {
      headline: 'Ready to Ship Your Generative AI Product?',
      description:
        'Build a reliable, grounded GenAI application tailored to your users and workflows.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'ai-chatbot-development',
    name: 'AI Chatbot Development',
    seoTitle: 'AI Chatbot Development | Plivexa Technologies',
    seoDescription:
      'Conversational AI chatbots for customer support, lead qualification and internal knowledge assistance with seamless human handoff.',
    hero: {
      headline: 'AI Chatbot Development',
      highlightWord: 'Chatbot',
      description:
        'We build intelligent conversational assistants that answer customer and employee questions accurately, guide workflows and escalate smoothly to human teams.',
      image: '/assets/service-visuals/ai-chatbot-development-hero.webp',
      imageAlt: 'Conversational AI chatbot experience and support workflow',
    },
    about: {
      heading: 'Conversational Assistants That Actually Resolve Queries',
      paragraphs: [
        'Traditional rule-based chatbots frustrate users with rigid decision trees. Our AI Chatbot Development combines natural language understanding, your verified knowledge base and live system integrations to deliver helpful, context-aware conversations.',
        'Every chatbot is engineered with clear guardrails, source-backed answers and seamless escalation to live support agents when human judgment is needed.',
      ],
      image: '/assets/service-visuals/ai-chatbot-development-about.webp',
      imageAlt: 'Customer experience and AI support workflow planning',
    },
    benefits: [
      {
        title: 'Context-Aware Conversations',
        description: 'Handles multi-turn follow-ups and natural phrasing without rigid scripts.',
        icon: 'sparkles',
      },
      {
        title: 'Knowledge-Grounded Answers',
        description: 'Pulls directly from your approved FAQs, manuals and product documentation.',
        icon: 'database',
      },
      {
        title: 'Smooth Human Handoff',
        description: 'Escalates complex cases to support teams with full conversation summaries.',
        icon: 'headphones',
      },
      {
        title: 'Omnichannel Deployment',
        description: 'Embeds cleanly into web apps, customer portals and messaging channels.',
        icon: 'globe',
      },
      {
        title: 'CRM & Ticketing Sync',
        description: 'Logs leads, creates support tickets and checks order or account status.',
        icon: 'workflow',
      },
      {
        title: 'Safe Guardrails & Tone',
        description: 'Consistent brand voice with topic boundaries and fallback responses.',
        icon: 'shield',
      },
    ],
    industries: [
      { name: 'Customer Support', icon: 'support' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Education', icon: 'education' },
      { name: 'Travel', icon: 'travel' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Legal & Services', icon: 'legal' },
    ],
    technologies: [
      'TypeScript',
      'React',
      'Python',
      'OpenAI APIs',
      'Vector Search',
      'WebSockets',
      'REST APIs',
      'PostgreSQL',
    ],
    faqs: [
      {
        question: 'How is an AI chatbot different from a standard live-chat widget?',
        answer:
          'An AI chatbot understands intent, searches your documentation in real time and resolves routine questions instantly before routing complex issues to your team.',
      },
      {
        question: 'Can the chatbot pull live data like order status or appointment slots?',
        answer:
          'Yes. Through secure tool calls and API integrations, the chatbot can fetch authorized real-time records or trigger booking actions.',
      },
      {
        question: 'What happens if the chatbot does not know the answer?',
        answer:
          'We configure strict confidence rules so it clearly acknowledges uncertainty and offers to connect the user with a human representative or capture an enquiry.',
      },
      {
        question: 'Can we update the chatbot’s knowledge without redeploying code?',
        answer:
          'Yes. We provide an ingestion workflow or admin interface where updating documents refreshes the chatbot’s knowledge index automatically.',
      },
      {
        question: 'Does the chatbot support multiple languages?',
        answer:
          'Yes. Modern language models support multilingual conversations, and we can configure language detection and localized responses.',
      },
    ],
    cta: {
      headline: 'Ready to Upgrade Your Customer Conversations?',
      description:
        'Deploy a reliable AI chatbot grounded in your knowledge base and integrated with your tools.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'ai-agent-development',
    name: 'AI Agent Development',
    seoTitle: 'AI Agent Development | Plivexa Technologies',
    seoDescription:
      'Autonomous and human-supervised AI agents that plan multi-step tasks, call business APIs and automate complex operational workflows.',
    hero: {
      headline: 'AI Agent Development',
      highlightWord: 'AI Agent',
      description:
        'We engineer reliable AI agents capable of reasoning across multi-step workflows, interacting with your business APIs and executing tasks with built-in oversight.',
      image: '/assets/service-visuals/ai-agent-development-hero.webp',
      imageAlt: 'Autonomous AI agent orchestration and connected tool nodes',
    },
    about: {
      heading: 'Goal-Oriented Agents With Built-In Governance',
      paragraphs: [
        'Unlike single-turn chatbots, AI agents can break down objectives, query multiple data sources, invoke software tools and verify results across multi-step processes.',
        'At Plivexa, we design agentic systems with deterministic state machines, strict tool permissions, retry handling and human approval checkpoints so automation remains safe and auditable.',
      ],
      image: '/assets/service-visuals/ai-agent-development-about.webp',
      imageAlt: 'Engineering multi-step AI agent orchestration pipelines',
    },
    benefits: [
      {
        title: 'Multi-Step Tool Execution',
        description: 'Agents query databases, call APIs and coordinate actions across systems.',
        icon: 'workflow',
      },
      {
        title: 'Human-in-the-Loop Approvals',
        description: 'Pause high-impact actions for human sign-off before execution.',
        icon: 'shield',
      },
      {
        title: 'Deterministic Guardrails',
        description: 'Structured state graphs and schema checks prevent runaway loops.',
        icon: 'code',
      },
      {
        title: 'Full Execution Tracing',
        description: 'Every tool call, input and decision is logged for clear auditability.',
        icon: 'barChart',
      },
      {
        title: 'Isolated Sandboxed Runs',
        description: 'Safe execution boundaries for code, document and browser tasks.',
        icon: 'layers',
      },
      {
        title: 'API & Webhook Triggers',
        description: 'Launch agents from user requests, schedules or business events.',
        icon: 'zap',
      },
    ],
    industries: [
      { name: 'Finance', icon: 'finance' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Customer Support', icon: 'support' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Real Estate', icon: 'realEstate' },
    ],
    technologies: [
      'Python',
      'LangGraph',
      'OpenAI & Anthropic APIs',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Observability Tools',
    ],
    faqs: [
      {
        question: 'What tasks are best suited for AI agents?',
        answer:
          'Research synthesis, ticket triage, data reconciliation, multi-system onboarding, document verification and structured report preparation.',
      },
      {
        question: 'How do you prevent AI agents from taking unintended actions?',
        answer:
          'We enforce least-privilege tool permissions, validate all parameters and require human confirmation for sensitive writes or external communications.',
      },
      {
        question: 'Can multiple specialized agents collaborate in one workflow?',
        answer:
          'Yes. We use orchestrated graphs where specialized retrieval, analysis and verification steps hand off cleanly.',
      },
      {
        question: 'How do you debug and monitor agent behaviour?',
        answer:
          'Every run emits structured step-by-step traces showing prompts, retrieved context, tool calls and latency.',
      },
      {
        question: 'Can AI agents integrate with our internal ERP or CRM?',
        answer:
          'Yes. We wrap your internal REST, GraphQL or database endpoints as typed, permission-checked agent tools.',
      },
    ],
    cta: {
      headline: 'Ready to Build Intelligent AI Agents?',
      description:
        'Transform complex multi-step workflows into governed, reliable agentic automation.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'rag-development',
    name: 'Retrieval-Augmented Generation (RAG) Development',
    seoTitle: 'RAG Development Services | Plivexa Technologies',
    seoDescription:
      'Enterprise Retrieval-Augmented Generation (RAG) systems for accurate, citation-backed search and Q&A over internal documents.',
    hero: {
      headline: 'Retrieval-Augmented Generation (RAG)',
      highlightWord: '(RAG)',
      description:
        'Turn your organization’s PDFs, wikis, policies and databases into an accurate, citation-backed AI knowledge system.',
      image: '/assets/service-visuals/rag-development-hero.webp',
      imageAlt: 'Enterprise RAG knowledge retrieval and vector indexing architecture',
    },
    about: {
      heading: 'Accurate Answers Grounded in Your Own Documents',
      paragraphs: [
        'Generic language models do not know your internal SOPs, contracts or product specifications. Retrieval-Augmented Generation (RAG) connects AI reasoning directly to your verified knowledge base so responses stay accurate and traceable.',
        'We engineer end-to-end RAG pipelines—including document parsing, smart chunking, hybrid semantic + keyword search, reranking and inline source citations.',
      ],
      image: '/assets/service-visuals/rag-development-about.webp',
      imageAlt: 'Enterprise document intelligence and search workflow',
    },
    benefits: [
      {
        title: 'Inline Source Citations',
        description: 'Every answer links back to exact source documents and page sections.',
        icon: 'sparkles',
      },
      {
        title: 'Hybrid Search Precision',
        description: 'Combines vector similarity with keyword matching and reranking.',
        icon: 'database',
      },
      {
        title: 'Permission-Aware Retrieval',
        description: 'Respects user access roles so teams only retrieve authorized files.',
        icon: 'shield',
      },
      {
        title: 'Complex Document Parsing',
        description: 'Clean extraction across PDFs, tables, spreadsheets, docs and wikis.',
        icon: 'layers',
      },
      {
        title: 'Continuous Index Sync',
        description: 'Incremental updates when source documents are added or edited.',
        icon: 'workflow',
      },
      {
        title: 'Retrieval Evaluation',
        description: 'Measured recall and faithfulness metrics to prevent hallucinated answers.',
        icon: 'barChart',
      },
    ],
    industries: [
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Education', icon: 'education' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Construction', icon: 'construction' },
      { name: 'Customer Support', icon: 'support' },
      { name: 'Energy', icon: 'energy' },
    ],
    technologies: [
      'Python',
      'Vector Databases',
      'Embeddings',
      'Hybrid Search',
      'LangChain',
      'FastAPI',
      'PostgreSQL (pgvector)',
      'Cloud Storage',
    ],
    faqs: [
      {
        question: 'What document formats can a RAG pipeline ingest?',
        answer:
          'PDFs, Word documents, spreadsheets, Markdown wikis, HTML pages, Notion exports and structured SQL records.',
      },
      {
        question: 'How do you handle tables and structured data inside PDFs?',
        answer:
          'We use layout-aware document parsers that preserve table rows, headings and metadata rather than flattening text.',
      },
      {
        question: 'Can we restrict which departments see sensitive documents?',
        answer:
          'Yes. We store document-level access metadata and filter vector queries by the authenticated user’s permissions.',
      },
      {
        question: 'How fresh is the knowledge base when files change?',
        answer:
          'We build incremental ingestion pipelines that re-index modified documents automatically without rebuilding the entire database.',
      },
      {
        question: 'Why use RAG instead of fine-tuning a model on our documents?',
        answer:
          'RAG is faster to update, far more cost-effective, avoids stale memorized facts and provides verifiable citations for every answer.',
      },
    ],
    cta: {
      headline: 'Ready to Unlock Your Internal Knowledge?',
      description:
        'Build a secure, citation-backed RAG system over your business documents.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'machine-learning-development',
    name: 'Machine Learning Model Development',
    seoTitle: 'Machine Learning Model Development | Plivexa Technologies',
    seoDescription:
      'Custom machine learning models for classification, forecasting, anomaly detection and automated scoring built for production.',
    hero: {
      headline: 'Machine Learning Model Development',
      highlightWord: 'Machine Learning',
      description:
        'We design, train and deploy custom machine learning models that uncover patterns in your operational data and power smarter predictions.',
      image: '/assets/service-visuals/machine-learning-development-hero.webp',
      imageAlt: 'Machine learning model training and evaluation architecture',
    },
    about: {
      heading: 'From Raw Data to Production ML Pipelines',
      paragraphs: [
        'When your business needs deterministic scoring, classification, anomaly detection or forecasting over tabular and time-series data, purpose-built machine learning models often outperform generic LLMs in speed, cost and accuracy.',
        'We handle data preparation, feature engineering, model experimentation, validation and containerized API deployment with reproducible tracking.',
      ],
      image: '/assets/service-visuals/machine-learning-development-about.webp',
      imageAlt: 'Data science and machine learning engineering environment',
    },
    benefits: [
      {
        title: 'Clean Feature Pipelines',
        description: 'Structured data cleaning and feature engineering tailored to your domain.',
        icon: 'database',
      },
      {
        title: 'Rigorous Model Validation',
        description: 'Cross-validation and holdout testing aligned with real business metrics.',
        icon: 'barChart',
      },
      {
        title: 'Low-Latency Inference',
        description: 'Fast, cost-efficient predictions served via clean REST endpoints.',
        icon: 'zap',
      },
      {
        title: 'Explainable Predictions',
        description: 'Feature importance insights so teams understand why a score was produced.',
        icon: 'sparkles',
      },
      {
        title: 'Reproducible MLOps',
        description: 'Versioned datasets, model artifacts and experiment tracking.',
        icon: 'layers',
      },
      {
        title: 'Drift Monitoring',
        description: 'Ongoing checks to detect data shifts and trigger timely retraining.',
        icon: 'shield',
      },
    ],
    industries: [
      { name: 'Finance', icon: 'finance' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Energy', icon: 'energy' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Construction', icon: 'construction' },
    ],
    technologies: [
      'Python',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'MLflow',
      'FastAPI',
    ],
    faqs: [
      {
        question: 'What business problems are best solved with custom ML models?',
        answer:
          'Demand forecasting, anomaly detection, churn scoring, lead prioritization, quality inspection and automated categorization.',
      },
      {
        question: 'Can you assess our data readiness before building a model?',
        answer:
          'Yes. We start with an exploratory data audit to evaluate data volume, quality, missing values and target feasibility.',
      },
      {
        question: 'How are trained models integrated into our applications?',
        answer:
          'We package models behind versioned FastAPI microservices or batch scoring pipelines connected to your data warehouse.',
      },
      {
        question: 'How do you ensure models stay accurate over time?',
        answer:
          'We track prediction distributions, feature drift and actual outcomes so models can be retrained on a clear schedule.',
      },
      {
        question: 'Do we retain ownership of the trained models and pipelines?',
        answer:
          'Yes. All training scripts, feature pipelines and model weights built for your project belong to you.',
      },
    ],
    cta: {
      headline: 'Ready to Put Your Data to Work?',
      description:
        'Build custom machine learning models engineered for accuracy and production reliability.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'nlp-development',
    name: 'Natural Language Processing Solutions',
    seoTitle: 'Natural Language Processing (NLP) Solutions | Plivexa Technologies',
    seoDescription:
      'NLP engineering for document classification, entity extraction, sentiment analysis and automated text processing at scale.',
    hero: {
      headline: 'Natural Language Processing Solutions',
      highlightWord: 'Natural Language',
      description:
        'Extract structured insights, classify documents and automate text-heavy workflows with custom NLP pipelines built for accuracy.',
      image: '/assets/service-visuals/nlp-development-hero.webp',
      imageAlt: 'Natural language processing and document intelligence analysis',
    },
    about: {
      heading: 'Turning Unstructured Text Into Structured Business Data',
      paragraphs: [
        'Organizations process massive volumes of emails, contracts, support tickets, invoices and feedback forms every day. Our NLP solutions automatically parse, classify, summarize and extract key entities from unstructured text.',
        'We combine modern transformer models with domain-specific validation rules so extracted data flows cleanly into your CRMs, ERPs and analytics platforms.',
      ],
      image: '/assets/service-visuals/nlp-development-about.webp',
      imageAlt: 'Enterprise text analytics and document workflow',
    },
    benefits: [
      {
        title: 'Accurate Entity Extraction',
        description: 'Pull dates, clauses, line items, names and codes from complex documents.',
        icon: 'code',
      },
      {
        title: 'Automated Classification',
        description: 'Route incoming emails, tickets and forms to the right teams automatically.',
        icon: 'workflow',
      },
      {
        title: 'Sentiment & Topic Insights',
        description: 'Track customer feedback themes and emerging issues across channels.',
        icon: 'barChart',
      },
      {
        title: 'Multilingual Capability',
        description: 'Process and normalize text across multiple regional and global languages.',
        icon: 'globe',
      },
      {
        title: 'High-Throughput Batching',
        description: 'Process thousands of documents reliably via asynchronous queues.',
        icon: 'zap',
      },
      {
        title: 'Structured JSON Output',
        description: 'Ready-to-ingest payloads for databases, CRMs and downstream APIs.',
        icon: 'database',
      },
    ],
    industries: [
      { name: 'Legal & Services', icon: 'legal' },
      { name: 'Customer Support', icon: 'support' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Education', icon: 'education' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Logistics', icon: 'logistics' },
    ],
    technologies: [
      'Python',
      'spaCy',
      'Hugging Face',
      'Transformers',
      'FastAPI',
      'PostgreSQL',
      'OCR Pipelines',
      'Cloud Queues',
    ],
    faqs: [
      {
        question: 'What types of text workflows can NLP automate?',
        answer:
          'Contract clause extraction, support ticket tagging, resume parsing, feedback theme analysis and automated document summarization.',
      },
      {
        question: 'Can NLP pipelines handle scanned PDFs?',
        answer:
          'Yes. We pair OCR engines with layout-aware NLP extraction so scanned forms and PDFs are parsed accurately.',
      },
      {
        question: 'How do you handle domain-specific terminology or abbreviations?',
        answer:
          'We incorporate custom glossaries, few-shot examples or fine-tuned models tailored to your industry vocabulary.',
      },
      {
        question: 'Can extracted data trigger actions in our existing software?',
        answer:
          'Yes. Extracted entities can automatically populate CRM fields, create tickets or flag records for review.',
      },
      {
        question: 'How do you measure NLP extraction accuracy?',
        answer:
          'We benchmark precision, recall and F1 scores against an annotated sample set from your real documents.',
      },
    ],
    cta: {
      headline: 'Ready to Automate Text-Heavy Workflows?',
      description:
        'Transform unstructured documents and messages into clean, actionable data.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'computer-vision-development',
    name: 'Computer Vision Solutions',
    seoTitle: 'Computer Vision Solutions | Plivexa Technologies',
    seoDescription:
      'Custom computer vision systems for visual inspection, object detection, OCR document capture and automated image analysis.',
    hero: {
      headline: 'Computer Vision Solutions',
      highlightWord: 'Computer Vision',
      description:
        'Automate visual inspection, document capture and image analysis with custom computer vision pipelines engineered for real-world environments.',
      image: '/assets/service-visuals/computer-vision-development-hero.webp',
      imageAlt: 'Automated manufacturing and computer vision inspection environment',
    },
    about: {
      heading: 'Visual Intelligence Built for Real-World Conditions',
      paragraphs: [
        'From manufacturing quality checks and warehouse barcode/label verification to automated document digitization, computer vision helps teams process visual information faster and more consistently.',
        'We build detection, segmentation, OCR and image-classification pipelines designed to handle real lighting, angle and camera variations in production.',
      ],
      image: '/assets/service-visuals/computer-vision-development-about.webp',
      imageAlt: 'Site inspection and visual monitoring infrastructure',
    },
    benefits: [
      {
        title: 'Object & Defect Detection',
        description: 'Identify components, anomalies or safety conditions across image feeds.',
        icon: 'cpu',
      },
      {
        title: 'Intelligent Document OCR',
        description: 'Extract text and fields from receipts, IDs, forms and shipping labels.',
        icon: 'layers',
      },
      {
        title: 'Edge & Cloud Deployment',
        description: 'Run inference in the cloud or on local edge hardware for low latency.',
        icon: 'zap',
      },
      {
        title: 'Real-World Robustness',
        description: 'Models trained and augmented for varied lighting and camera angles.',
        icon: 'shield',
      },
      {
        title: 'Review & Alert Dashboards',
        description: 'Visual bounding-box overlays and confidence thresholds for operators.',
        icon: 'barChart',
      },
      {
        title: 'API & Camera Integration',
        description: 'Connect cleanly with mobile uploads, webcams and industrial streams.',
        icon: 'smartphone',
      },
    ],
    industries: [
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Construction', icon: 'construction' },
      { name: 'Retail', icon: 'retail' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Energy', icon: 'energy' },
      { name: 'Finance', icon: 'finance' },
    ],
    technologies: [
      'Python',
      'PyTorch',
      'OpenCV',
      'YOLO',
      'ONNX Runtime',
      'FastAPI',
      'Docker',
      'Cloud GPU',
    ],
    faqs: [
      {
        question: 'What are common business use cases for computer vision?',
        answer:
          'Automated defect detection, warehouse package counting, PPE safety verification, document OCR and retail shelf monitoring.',
      },
      {
        question: 'Can computer vision models run on mobile devices or edge servers?',
        answer:
          'Yes. We optimize and quantize models (e.g., ONNX) for fast inference on edge hardware as well as cloud GPUs.',
      },
      {
        question: 'How many sample images are needed to train a custom detector?',
        answer:
          'Using transfer learning, many detection tasks can start with a few hundred well-labeled images and improve iteratively.',
      },
      {
        question: 'Do you help with image annotation and dataset preparation?',
        answer:
          'Yes. We define labeling guidelines, quality checks and augmentation pipelines to build clean training datasets.',
      },
      {
        question: 'How are visual alerts surfaced to our team?',
        answer:
          'Detections can trigger webhooks, populate dashboards with annotated snapshots or log events in your operations system.',
      },
    ],
    cta: {
      headline: 'Ready to Automate Visual Inspection & OCR?',
      description:
        'Deploy custom computer vision tailored to your cameras, documents and workflows.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'predictive-analytics',
    name: 'Predictive Analytics Development',
    seoTitle: 'Predictive Analytics Development | Plivexa Technologies',
    seoDescription:
      'Predictive analytics and forecasting platforms that turn historical business data into forward-looking operational intelligence.',
    hero: {
      headline: 'Predictive Analytics Development',
      highlightWord: 'Predictive Analytics',
      description:
        'Turn historical business data into forward-looking forecasts, risk signals and actionable planning dashboards.',
      image: '/assets/service-visuals/predictive-analytics-hero.webp',
      imageAlt: 'Predictive analytics dashboards and business planning team',
    },
    about: {
      heading: 'Anticipate Demand, Risk and Operational Bottlenecks',
      paragraphs: [
        'Traditional BI tells you what happened yesterday. Predictive analytics helps operations, finance and supply-chain leaders anticipate what is likely to happen next so they can allocate resources proactively.',
        'We build end-to-end forecasting and scoring pipelines paired with clear, interactive dashboards that explain key drivers behind every projection.',
      ],
      image: '/assets/service-visuals/predictive-analytics-about.webp',
      imageAlt: 'Strategic planning with predictive analytics insights',
    },
    benefits: [
      {
        title: 'Demand & Revenue Forecasting',
        description: 'Time-series models capturing seasonality, trends and external signals.',
        icon: 'barChart',
      },
      {
        title: 'Churn & Risk Scoring',
        description: 'Early warning indicators to prioritize retention and risk mitigation.',
        icon: 'shield',
      },
      {
        title: 'Unified Data Pipelines',
        description: 'Automated ETL connecting ERP, CRM and operational data sources.',
        icon: 'database',
      },
      {
        title: 'Clear Driver Explanations',
        description: 'Transparent factor breakdowns so decision-makers trust projections.',
        icon: 'sparkles',
      },
      {
        title: 'Scenario Simulation',
        description: 'Explore what-if assumptions across inventory, staffing or pricing.',
        icon: 'workflow',
      },
      {
        title: 'Executive Dashboards',
        description: 'Clean, role-based reporting interfaces built for everyday planning.',
        icon: 'layers',
      },
    ],
    industries: [
      { name: 'Retail', icon: 'retail' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Manufacturing', icon: 'manufacturing' },
      { name: 'Energy', icon: 'energy' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Travel', icon: 'travel' },
    ],
    technologies: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Time-Series Modeling',
      'PostgreSQL',
      'React',
      'Data Warehouses',
      'Cloud Pipelines',
    ],
    faqs: [
      {
        question: 'What kind of historical data is needed for predictive analytics?',
        answer:
          'Clean, timestamped records of transactions, inventory, usage or customer events—typically 12+ months for seasonal forecasting.',
      },
      {
        question: 'Can predictive analytics integrate with our existing BI tools?',
        answer:
          'Yes. Predictions can be written directly to your SQL warehouse for tools like Power BI or Tableau, or displayed in a custom React dashboard.',
      },
      {
        question: 'How do you handle noisy or incomplete business data?',
        answer:
          'We build automated validation, outlier handling and imputation steps into the data pipeline before training.',
      },
      {
        question: 'Do forecasts update automatically as new data arrives?',
        answer:
          'Yes. Scheduled batch pipelines refresh predictions daily or weekly and monitor forecast error against actuals.',
      },
      {
        question: 'Will our team understand why a forecast changes?',
        answer:
          'Yes. We include feature-attribution breakdowns and confidence intervals so planners see the reasoning behind every number.',
      },
    ],
    cta: {
      headline: 'Ready for Forward-Looking Decision Making?',
      description:
        'Build a predictive analytics platform tailored to your operational data and planning cycles.',
    },
  },
  {
    categoryId: 'custom-ai-development',
    category: 'Custom AI Development',
    slug: 'recommendation-system-development',
    name: 'Recommendation System Development',
    seoTitle: 'Recommendation System Development | Plivexa Technologies',
    seoDescription:
      'Personalized recommendation engines for e-commerce, content platforms and B2B catalogs built for relevance and speed.',
    hero: {
      headline: 'Recommendation System Development',
      highlightWord: 'Recommendation',
      description:
        'Deliver relevant product, content and service suggestions in real time with custom recommendation engines built around user behaviour.',
      image: '/assets/service-visuals/recommendation-system-development-hero.webp',
      imageAlt: 'Personalized digital commerce and recommendation engine',
    },
    about: {
      heading: 'Relevant Discovery That Helps Users Find What Matters',
      paragraphs: [
        'Large catalogs and content libraries overwhelm users when search and browsing feel generic. Our Recommendation System Development builds ranking and matching engines that adapt to user intent, context and item similarity.',
        'Whether powering e-commerce cross-sells, learning-path suggestions or B2B catalog matching, we engineer fast, measurable recommendation APIs.',
      ],
      image: '/assets/service-visuals/recommendation-system-development-about.webp',
      imageAlt: 'Real-time ranking and recommendation engine engineering',
    },
    benefits: [
      {
        title: 'Hybrid Ranking Models',
        description: 'Combines collaborative behaviour, item attributes and semantic embeddings.',
        icon: 'sparkles',
      },
      {
        title: 'Cold-Start Handling',
        description: 'Smart attribute and content-based matching for new items and new users.',
        icon: 'layers',
      },
      {
        title: 'Sub-Second Serving',
        description: 'Cached candidate retrieval and fast scoring APIs for live storefronts.',
        icon: 'zap',
      },
      {
        title: 'Business Rule Controls',
        description: 'Respect inventory availability, margin rules and merchandising priorities.',
        icon: 'shield',
      },
      {
        title: 'A/B Testing Ready',
        description: 'Built-in instrumentation to compare ranking strategies cleanly.',
        icon: 'barChart',
      },
      {
        title: 'Continuous Learning',
        description: 'Scheduled retraining pipelines that adapt as catalogs and tastes evolve.',
        icon: 'workflow',
      },
    ],
    industries: [
      { name: 'Retail', icon: 'retail' },
      { name: 'Education', icon: 'education' },
      { name: 'Travel', icon: 'travel' },
      { name: 'Real Estate', icon: 'realEstate' },
      { name: 'Finance', icon: 'finance' },
      { name: 'Healthcare', icon: 'healthcare' },
      { name: 'Logistics', icon: 'logistics' },
      { name: 'Customer Support', icon: 'support' },
    ],
    technologies: [
      'Python',
      'Vector Search',
      'PyTorch',
      'Redis',
      'FastAPI',
      'PostgreSQL',
      'Event Streaming',
      'Cloud Hosting',
    ],
    faqs: [
      {
        question: 'Where can recommendation engines be placed in our product?',
        answer:
          'Homepages, product detail pages (“related items”), cart cross-sells, personalized emails, learning feeds and internal knowledge portals.',
      },
      {
        question: 'How do you recommend new products that have no click history yet?',
        answer:
          'We use content-based embeddings from titles, descriptions and categories so new items surface immediately.',
      },
      {
        question: 'Can we exclude out-of-stock or restricted items automatically?',
        answer:
          'Yes. Real-time business filters run during candidate ranking so unavailable or restricted items are never shown.',
      },
      {
        question: 'Will recommendations slow down our website or app?',
        answer:
          'No. Candidate generation and caching keep API responses fast, typically under tens of milliseconds.',
      },
      {
        question: 'How do we measure if the recommendation engine is working?',
        answer:
          'We integrate clean click, add-to-cart and conversion event tracking so you can run A/B comparisons.',
      },
    ],
    cta: {
      headline: 'Ready to Personalize Product Discovery?',
      description:
        'Build a fast, business-aware recommendation engine tailored to your catalog and users.',
    },
  },
];
