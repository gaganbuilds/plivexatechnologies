import { TECHNOLOGY_IMAGE_MANIFEST } from './images';
import type { TechnologyApproachStep, TechnologyConfig } from './types';

export const TECH_STANDARD_APPROACH: TechnologyApproachStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand your business objectives and technical landscape.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Architect the right AI model, data and integration pipeline.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Develop, evaluate and implement with engineering discipline.',
  },
  {
    step: '04',
    title: 'Evolve',
    description: 'Optimize, monitor and scale continuously in production.',
  },
];

export const TECHNOLOGIES_PART_1: TechnologyConfig[] = [
  {
    groupId: 'ai-development',
    groupLabel: 'AI DEVELOPMENT',
    category: 'Technologies',
    slug: 'custom-ai-development',
    name: 'Custom AI Development',
    shortDescription:
      'Purpose-built AI applications engineered around your data and workflows.',
    seoTitle: 'Custom AI Development | Plivexa Technologies',
    seoDescription:
      'Build intelligent software tailored to your business operations, proprietary data and long-term objectives with Plivexa Technologies.',
    hero: {
      heading: 'Custom AI Development',
      description:
        'Build intelligent software tailored to your business operations, data and long-term objectives.',
      image: TECHNOLOGY_IMAGE_MANIFEST['custom-ai-development'].hero.local,
      fallbackImage: '/assets/plivexa-ai-innovation.webp',
      imageAlt: 'Software engineering workstation for custom AI development',
    },
    overview: {
      heading: 'Why Custom AI Over Off-the-Shelf Tools?',
      description:
        'Off-the-shelf AI tools rarely align with proprietary business logic, internal data schemas or governance standards. Custom AI engineering designs models, retrieval layers and APIs around your exact operational workflows.',
      capabilities: [
        {
          title: 'Custom AI Application Development',
          description: 'Full-stack AI software built around your domain requirements.',
          icon: 'code',
        },
        {
          title: 'AI Model Integration',
          description: 'Combine foundation models and domain-tuned models cleanly.',
          icon: 'cpu',
        },
        {
          title: 'Enterprise AI Architecture',
          description: 'Secure, modular pipelines with role-based access and logging.',
          icon: 'layers',
        },
        {
          title: 'AI Deployment and Optimization',
          description: 'Latency tuning, evaluation harnesses and cost governance.',
          icon: 'zap',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Moving from AI experimentation to dependable production software requires solving practical engineering hurdles.',
      image: TECHNOLOGY_IMAGE_MANIFEST['custom-ai-development'].overview.local,
      fallbackImage: '/assets/plivexa-software-engineering.webp',
      imageAlt: 'Enterprise infrastructure supporting custom AI deployment',
      items: [
        {
          title: 'Generic AI tools miss specialized workflows',
          description: 'Standard SaaS AI rarely handles domain-specific rules and approvals.',
          icon: 'code',
        },
        {
          title: 'Fragmented business data',
          description: 'Records scattered across ERPs, CRMs and files block reliable AI.',
          icon: 'database',
        },
        {
          title: 'Complex system integration',
          description: 'Connecting AI models safely to live internal APIs takes discipline.',
          icon: 'workflow',
        },
        {
          title: 'Prototype-to-production gap',
          description: 'Demos often fail under real traffic, edge cases and cost limits.',
          icon: 'shield',
        },
      ],
    },
    solutions: {
      heading: 'Our Custom AI Solutions',
      subtitle:
        'Tailored intelligent systems engineered to integrate with your existing software and teams.',
      items: [
        {
          title: 'Custom AI applications',
          description: 'End-to-end intelligent products built for your users.',
          icon: 'code',
        },
        {
          title: 'Intelligent document processing',
          description: 'Extract, validate and structure data from PDFs and forms.',
          icon: 'fileText',
        },
        {
          title: 'AI-powered business platforms',
          description: 'Embed decision support directly inside operational portals.',
          icon: 'layers',
        },
        {
          title: 'Predictive intelligence systems',
          description: 'Surface operational trends and risk signals from historical data.',
          icon: 'barChart',
        },
        {
          title: 'Enterprise AI integrations',
          description: 'Connect AI services cleanly with your CRM, ERP and databases.',
          icon: 'workflow',
        },
        {
          title: 'Custom AI assistants',
          description: 'Role-aware assistants grounded in your internal procedures.',
          icon: 'bot',
        },
      ],
    },
    useCases: {
      heading: 'Where Custom AI Creates Impact',
      items: [
        {
          title: 'Intelligent document processing',
          description:
            'Automate extraction and classification across invoices, contracts and onboarding paperwork with human review queues.',
          image: TECHNOLOGY_IMAGE_MANIFEST['custom-ai-development'].uc1.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Engineering team building document processing pipelines',
          href: '/services/custom-ai-solutions',
        },
        {
          title: 'Business decision-support systems',
          description:
            'Combine structured operational databases with AI summaries so leaders get timely, verifiable answers.',
          image: TECHNOLOGY_IMAGE_MANIFEST['custom-ai-development'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Developer monitor showing operational intelligence tools',
          href: '/services/predictive-analytics',
        },
        {
          title: 'AI-powered internal applications',
          description:
            'Equip support, operations and sales teams with custom internal tools built around your permissions.',
          image: TECHNOLOGY_IMAGE_MANIFEST['custom-ai-development'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Workstation running custom internal AI application',
          href: '/services/ai-integration',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'Python',
      'TensorFlow',
      'PyTorch',
      'Scikit-learn',
      'OpenAI',
      'Hugging Face',
      'FastAPI',
      'Docker',
    ],
    faqs: [
      {
        question: 'When should a business choose Custom AI over off-the-shelf AI SaaS?',
        answer:
          'Custom AI is ideal when you need tight integration with proprietary databases, strict data governance, custom domain workflows or predictable unit economics at scale.',
      },
      {
        question: 'Do you help prepare and connect fragmented internal data?',
        answer:
          'Yes. We build clean ingestion, normalization and indexing pipelines across your databases, document stores and third-party APIs.',
      },
      {
        question: 'How do you evaluate AI reliability before production launch?',
        answer:
          'We create benchmark test sets from real business scenarios, track accuracy and latency metrics, and build fallback and human-review workflows.',
      },
      {
        question: 'Can custom AI integrate with our existing web or mobile apps?',
        answer:
          'Yes. We expose AI capabilities via clean REST or streaming APIs that plug into your existing frontend and backend services.',
      },
      {
        question: 'Who owns the custom codebase and pipelines?',
        answer:
          'Your organization retains full ownership of the custom application code, prompts, pipelines and configurations we build for you.',
      },
    ],
    cta: {
      headline: 'Ready to Build Custom AI Around Your Business?',
      description:
        'Talk with Plivexa about engineering dependable, production-grade AI software.',
    },
  },
  {
    groupId: 'ai-development',
    groupLabel: 'AI DEVELOPMENT',
    category: 'Technologies',
    slug: 'generative-ai-development',
    name: 'Generative AI Development',
    shortDescription:
      'LLM, multimodal and copilot applications built for real-world production.',
    seoTitle: 'Generative AI Development | Plivexa Technologies',
    seoDescription:
      'Build next-generation AI experiences with powerful generative AI models, tailored to your business needs by Plivexa Technologies.',
    hero: {
      heading: 'Generative AI Development',
      description:
        'Build next-generation AI experiences with powerful generative AI models, tailored to your business needs.',
      image: TECHNOLOGY_IMAGE_MANIFEST['generative-ai-development'].hero.local,
      fallbackImage: '/assets/plivexa-ai-innovation.webp',
      imageAlt: 'Generative AI development workstation',
    },
    overview: {
      heading: 'What is Generative AI?',
      description:
        'Generative AI refers to AI systems powered by large language and multimodal models that create structured text, summaries, code and insights from learned patterns and grounded enterprise context.',
      capabilities: [
        {
          title: 'Powerful Model Integration',
          description: 'Leverage leading LLMs like GPT, Claude and Gemini responsibly.',
          icon: 'cpu',
        },
        {
          title: 'Custom AI Solutions',
          description: 'Build tailored generative AI applications for your workflows.',
          icon: 'zap',
        },
        {
          title: 'Scalable Architecture',
          description: 'Deploy resilient, low-latency services for real-world traffic.',
          icon: 'database',
        },
        {
          title: 'Responsible AI Implementation',
          description: 'Implement guardrails, grounding and access controls by design.',
          icon: 'shield',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Generative AI brings immense opportunities, but production adoption requires careful engineering.',
      image: TECHNOLOGY_IMAGE_MANIFEST['generative-ai-development'].overview.local,
      fallbackImage: '/assets/plivexa-ai-consulting.webp',
      imageAlt: 'Developer building generative AI interfaces',
      items: [
        {
          title: 'High development complexity',
          description: 'Prompt orchestration, context windows and streaming UX require rigor.',
          icon: 'code',
        },
        {
          title: 'Data privacy and security',
          description: 'Protecting sensitive company data across model APIs is essential.',
          icon: 'shield',
        },
        {
          title: 'Managing costs at scale',
          description: 'Token routing, caching and model selection keep usage predictable.',
          icon: 'database',
        },
        {
          title: 'Moving prototypes into production',
          description: 'Turning notebooks into monitored, reliable apps takes engineering.',
          icon: 'barChart',
        },
      ],
    },
    solutions: {
      heading: 'Our Generative AI Solutions',
      subtitle:
        'From copilots to content engines, we build solutions that help teams work smarter and scale faster.',
      items: [
        {
          title: 'AI-powered content generation',
          description: 'Draft structured reports, product copy and summaries consistently.',
          icon: 'fileText',
        },
        {
          title: 'Intelligent chatbots and copilots',
          description: 'Assist customers and employees inside your existing tools.',
          icon: 'messageSquare',
        },
        {
          title: 'RAG-based knowledge systems',
          description: 'Ground answers in verified internal documents with citations.',
          icon: 'database',
        },
        {
          title: 'Multimodal AI solutions',
          description: 'Process text, images and documents in unified workflows.',
          icon: 'sparkles',
        },
        {
          title: 'AI document automation',
          description: 'Summarize, classify and extract structured fields automatically.',
          icon: 'layers',
        },
        {
          title: 'Custom generative AI applications',
          description: 'Purpose-built GenAI products tailored to your domain.',
          icon: 'cpu',
        },
      ],
    },
    useCases: {
      heading: 'Where Generative AI Creates Impact',
      items: [
        {
          title: 'Automated content generation',
          description:
            'Accelerate drafting of product descriptions, executive summaries and structured communications with brand guardrails.',
          image: TECHNOLOGY_IMAGE_MANIFEST['generative-ai-development'].uc1.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Digital design and content creation workstation',
          href: '/services/generative-ai-development',
        },
        {
          title: 'Intelligent business insights',
          description:
            'Transform dense reports, customer feedback and operational logs into clear, actionable briefs.',
          image: TECHNOLOGY_IMAGE_MANIFEST['generative-ai-development'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Analytics monitor displaying business insights',
          href: '/services/ai-copilot-integration',
        },
        {
          title: 'Smarter customer support',
          description:
            'Deploy grounded AI assistants that resolve common inquiries accurately and hand off complex cases cleanly.',
          image: TECHNOLOGY_IMAGE_MANIFEST['generative-ai-development'].uc3.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Customer support specialist with computer workstation',
          href: '/services/ai-chatbot-development',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'OpenAI',
      'Google Gemini',
      'Anthropic Claude',
      'LangChain',
      'LangGraph',
      'Hugging Face',
      'Python',
      'PyTorch',
    ],
    faqs: [
      {
        question: 'What is Generative AI and how does it help businesses?',
        answer:
          'Generative AI uses large language and multimodal models to draft content, summarize documents, answer questions from internal knowledge and assist users in natural language.',
      },
      {
        question: 'Which GenAI models do you work with?',
        answer:
          'We work with OpenAI, Anthropic Claude, Google Gemini and open-weight models via Hugging Face, selecting the best fit for accuracy, latency and budget.',
      },
      {
        question: 'How do you prevent hallucinations in enterprise GenAI apps?',
        answer:
          'We ground model responses using Retrieval-Augmented Generation (RAG), strict system constraints, structured outputs and automated evaluation checks.',
      },
      {
        question: 'Is Generative AI secure for enterprise use?',
        answer:
          'Yes, when architected properly with zero-data-retention API tiers or private deployments, role-based access control and audit logging.',
      },
      {
        question: 'What is a typical timeline for a Generative AI application?',
        answer:
          'Focused pilots and internal copilots typically ship in 4 to 8 weeks, followed by iterative scaling and monitoring.',
      },
    ],
    cta: {
      headline: 'Ready to Build with Generative AI?',
      description:
        "Let's turn your ideas into grounded, production-ready generative AI solutions.",
    },
  },
  {
    groupId: 'ai-development',
    groupLabel: 'AI DEVELOPMENT',
    category: 'Technologies',
    slug: 'llm-rag-development',
    name: 'LLM & RAG Development',
    shortDescription:
      'Language-model applications grounded in your verified company knowledge.',
    seoTitle: 'LLM & RAG Development | Plivexa Technologies',
    seoDescription:
      'Build intelligent language-model applications and Retrieval-Augmented Generation (RAG) systems grounded in your own business data.',
    hero: {
      heading: 'LLM & RAG Development',
      description:
        'Build intelligent language-model applications grounded in your own business knowledge and data.',
      image: TECHNOLOGY_IMAGE_MANIFEST['llm-rag-development'].hero.local,
      fallbackImage: '/assets/plivexa-ai-innovation.webp',
      imageAlt: 'Digital archive and knowledge retrieval workstation',
    },
    overview: {
      heading: 'Grounded Intelligence With LLM & RAG',
      description:
        'Retrieval-Augmented Generation connects large language models to your live documents, databases and policies at query time—delivering relevant, citation-backed answers without retraining foundation models.',
      capabilities: [
        {
          title: 'LLM Application Development',
          description: 'Structured prompting, streaming APIs and reliable output schemas.',
          icon: 'code',
        },
        {
          title: 'Retrieval-Augmented Generation',
          description: 'Hybrid semantic + keyword search with reranking and citations.',
          icon: 'database',
        },
        {
          title: 'Enterprise Knowledge Integration',
          description: 'Sync PDFs, wikis, tickets and SQL sources with permission filters.',
          icon: 'layers',
        },
        {
          title: 'AI Evaluation and Optimization',
          description: 'Automated retrieval precision and answer-faithfulness testing.',
          icon: 'barChart',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Raw language models cannot answer questions accurately about private, fast-changing company information.',
      image: TECHNOLOGY_IMAGE_MANIFEST['llm-rag-development'].overview.local,
      fallbackImage: '/assets/plivexa-software-engineering.webp',
      imageAlt: 'Server rack powering enterprise vector search',
      items: [
        {
          title: 'Models lack company-specific knowledge',
          description: 'Public LLMs do not know your internal SOPs, catalogs or policies.',
          icon: 'database',
        },
        {
          title: 'Hallucinated or unsupported responses',
          description: 'Ungrounded outputs create risk in legal, ops and support teams.',
          icon: 'shield',
        },
        {
          title: 'Fragmented organizational knowledge',
          description: 'Information is buried across drives, PDFs, wikis and tickets.',
          icon: 'fileText',
        },
        {
          title: 'Secure retrieval of private information',
          description: 'Users must only retrieve documents they are authorized to view.',
          icon: 'layers',
        },
      ],
    },
    solutions: {
      heading: 'Our LLM & RAG Solutions',
      subtitle:
        'Accurate, permission-aware knowledge systems built for real enterprise workflows.',
      items: [
        {
          title: 'Enterprise RAG systems',
          description: 'End-to-end ingestion, chunking, embedding and citation pipelines.',
          icon: 'database',
        },
        {
          title: 'Document intelligence platforms',
          description: 'Query complex contracts, manuals and technical specifications.',
          icon: 'fileText',
        },
        {
          title: 'Internal knowledge assistants',
          description: 'Help employees find SOPs, HR policies and engineering docs fast.',
          icon: 'bot',
        },
        {
          title: 'Semantic search applications',
          description: 'Upgrade keyword search to intent-aware hybrid retrieval.',
          icon: 'compass',
        },
        {
          title: 'Multi-document question answering',
          description: 'Synthesize answers across dozens of related files with sources.',
          icon: 'layers',
        },
        {
          title: 'LLM-powered research assistants',
          description: 'Accelerate due diligence, policy review and analyst workflows.',
          icon: 'sparkles',
        },
      ],
    },
    useCases: {
      heading: 'Where LLM & RAG Create Impact',
      items: [
        {
          title: 'Enterprise knowledge search',
          description:
            'Replace slow folder hunting with instant semantic search across wikis, PDFs and shared drives.',
          image: TECHNOLOGY_IMAGE_MANIFEST['llm-rag-development'].uc1.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Researcher querying enterprise knowledge base on laptop',
          href: '/services/rag-development',
        },
        {
          title: 'Intelligent document question answering',
          description:
            'Ask natural-language questions over long technical manuals or agreements with exact page citations.',
          image: TECHNOLOGY_IMAGE_MANIFEST['llm-rag-development'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Modern office workspace reviewing document answers',
          href: '/services/nlp-development',
        },
        {
          title: 'Internal company knowledge assistants',
          description:
            'Deliver an always-available internal assistant that answers onboarding, IT and operations questions accurately.',
          image: TECHNOLOGY_IMAGE_MANIFEST['llm-rag-development'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Document digitization and knowledge indexing environment',
          href: '/services/ai-copilot-integration',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'OpenAI',
      'Anthropic',
      'LangChain',
      'LlamaIndex',
      'Pinecone',
      'Qdrant',
      'Chroma',
      'PostgreSQL',
      'Python',
    ],
    faqs: [
      {
        question: 'How does RAG improve LLM accuracy compared to standard prompting?',
        answer:
          'RAG retrieves the most relevant passages from your verified documents at query time and instructs the model to answer strictly from that context with citations.',
      },
      {
        question: 'Can RAG enforce user-level document permissions?',
        answer:
          'Yes. We attach access-control metadata to indexed chunks so retrieval filters results according to each user’s role and department permissions.',
      },
      {
        question: 'What document formats can be indexed?',
        answer:
          'We process PDFs, Word documents, spreadsheets, Markdown, HTML pages, knowledge base articles and structured SQL/API records.',
      },
      {
        question: 'How do you keep the knowledge base up to date?',
        answer:
          'We build incremental sync pipelines that re-index updated or newly added files automatically without rebuilding the entire store.',
      },
      {
        question: 'Which vector databases do you support?',
        answer:
          'We implement PostgreSQL (pgvector), Pinecone, Qdrant and Chroma depending on your scale, hosting preference and latency needs.',
      },
    ],
    cta: {
      headline: 'Ready to Ground AI in Your Company Knowledge?',
      description:
        'Work with Plivexa to build secure, citation-backed LLM and RAG systems.',
    },
  },
  {
    groupId: 'ai-development',
    groupLabel: 'AI DEVELOPMENT',
    category: 'Technologies',
    slug: 'ai-agents',
    name: 'AI Agents for Business',
    shortDescription:
      'Tool-using AI agents that plan, coordinate and execute multi-step workflows.',
    seoTitle: 'AI Agents for Business | Plivexa Technologies',
    seoDescription:
      'Develop intelligent AI agents that interact with tools, execute tasks and coordinate multi-step business workflows with Plivexa Technologies.',
    hero: {
      heading: 'AI Agents for Business',
      description:
        'Develop intelligent AI agents that interact with tools, execute tasks and coordinate multi-step business workflows.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-agents'].hero.local,
      fallbackImage: '/assets/plivexa-ai-innovation.webp',
      imageAlt: 'Operations center monitoring multi-step AI agent workflows',
    },
    overview: {
      heading: 'How Business AI Agents Work',
      description:
        'AI agents go beyond single-turn chat by combining LLM reasoning, structured tool calling, state planning and governed execution—allowing systems to look up records, trigger APIs and coordinate multi-step processes safely.',
      capabilities: [
        {
          title: 'Autonomous Task Execution',
          description: 'Execute multi-step workflows with clear state tracking and retries.',
          icon: 'zap',
        },
        {
          title: 'Multi-Agent Orchestration',
          description: 'Coordinate specialized planner, retriever and verifier agents.',
          icon: 'workflow',
        },
        {
          title: 'Tool and API Integration',
          description: 'Connect agents safely to CRMs, ERPs, ticketing and internal APIs.',
          icon: 'code',
        },
        {
          title: 'Agent Monitoring and Guardrails',
          description: 'Enforce human approvals, action limits and full execution traces.',
          icon: 'shield',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Complex operations stall when teams manually stitch together information across disconnected tools.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-agents'].overview.local,
      fallbackImage: '/assets/plivexa-software-engineering.webp',
      imageAlt: 'Architects designing multi-agent orchestration',
      items: [
        {
          title: 'Repetitive multi-step processes',
          description: 'Triage, enrichment and reporting tasks consume hours of skilled time.',
          icon: 'clock',
        },
        {
          title: 'Disconnected enterprise tools',
          description: 'Teams copy data manually between email, CRM and ops platforms.',
          icon: 'layers',
        },
        {
          title: 'Manual cross-system coordination',
          description: 'Approvals and follow-ups slip through the cracks between teams.',
          icon: 'workflow',
        },
        {
          title: 'Limited workflow visibility',
          description: 'Leaders lack clear audit trails of automated vs. manual actions.',
          icon: 'barChart',
        },
      ],
    },
    solutions: {
      heading: 'Our AI Agent Solutions',
      subtitle:
        'Governed agentic systems designed for predictable tool execution and human oversight.',
      items: [
        {
          title: 'Custom AI agents',
          description: 'Purpose-built agents tailored to your specific operational rules.',
          icon: 'bot',
        },
        {
          title: 'Multi-agent systems',
          description: 'Divide complex tasks across specialized, verifiable sub-agents.',
          icon: 'workflow',
        },
        {
          title: 'Research and analysis agents',
          description: 'Gather, synthesize and format structured briefs from multiple sources.',
          icon: 'compass',
        },
        {
          title: 'Enterprise task automation agents',
          description: 'Handle ticket routing, record enrichment and exception checks.',
          icon: 'zap',
        },
        {
          title: 'Customer operations agents',
          description: 'Look up order or account context and prepare verified resolutions.',
          icon: 'messageSquare',
        },
        {
          title: 'AI-powered internal assistants',
          description: 'Help staff execute routine multi-system actions via natural language.',
          icon: 'cpu',
        },
      ],
    },
    useCases: {
      heading: 'Where AI Agents Create Impact',
      items: [
        {
          title: 'Automated research workflows',
          description:
            'Gather data from internal repositories and approved APIs to produce structured analyst summaries.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-agents'].uc1.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Multi-screen operational research workstation',
          href: '/services/ai-agent-development',
        },
        {
          title: 'Intelligent operations coordination',
          description:
            'Monitor incoming requests, validate required fields and route tasks with human-in-the-loop checkpoints.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-agents'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Automated operations coordination systems',
          href: '/services/ai-workflow-automation',
        },
        {
          title: 'Multi-system task execution',
          description:
            'Connect CRM, billing and support APIs so routine updates happen reliably with full audit logs.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-agents'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Engineering team reviewing multi-system integrations',
          href: '/services/ai-integration',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'Python',
      'LangGraph',
      'LangChain',
      'CrewAI',
      'AutoGen',
      'OpenAI',
      'Anthropic',
      'FastAPI',
    ],
    faqs: [
      {
        question: 'How do AI agents differ from standard chatbots?',
        answer:
          'Chatbots primarily answer questions in conversation, whereas AI agents can plan steps, call external APIs or tools, inspect results and complete multi-step workflows.',
      },
      {
        question: 'How do you keep AI agents from taking unintended actions?',
        answer:
          'We enforce strict tool schemas, permission scopes, action budgets and human-in-the-loop approval gates before any high-impact write operation.',
      },
      {
        question: 'Can we trace every step an agent takes?',
        answer:
          'Yes. Every prompt, tool call, API response and decision state is logged for debugging, auditing and performance evaluation.',
      },
      {
        question: 'Which orchestration frameworks do you use?',
        answer:
          'We build with LangGraph, LangChain, CrewAI, AutoGen and custom Python/FastAPI state machines depending on reliability requirements.',
      },
      {
        question: 'Can AI agents work alongside our existing team?',
        answer:
          'Yes. Agents can prepare drafts, gather context and queue actions for one-click approval by your staff.',
      },
    ],
    cta: {
      headline: 'Ready to Deploy Governed AI Agents?',
      description:
        'Partner with Plivexa to turn multi-step operational workflows into reliable agentic systems.',
    },
  },
  {
    groupId: 'ai-development',
    groupLabel: 'AI DEVELOPMENT',
    category: 'Technologies',
    slug: 'ai-chatbot-development',
    name: 'AI Chatbot Development',
    shortDescription:
      'Conversational assistants integrated with your knowledge base and CRM.',
    seoTitle: 'AI Chatbot Development | Plivexa Technologies',
    seoDescription:
      'Build intelligent conversational assistants that understand your business and deliver useful customer experiences with Plivexa Technologies.',
    hero: {
      heading: 'AI Chatbot Development',
      description:
        'Build intelligent conversational assistants that understand your business and deliver useful customer experiences.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-chatbot-development'].hero.local,
      fallbackImage: '/assets/plivexa-ai-consulting.webp',
      imageAlt: 'Smartphone conversational AI interface',
    },
    overview: {
      heading: 'Modern Conversational AI for Business',
      description:
        'Modern AI chatbots combine natural-language understanding, grounded knowledge retrieval and live CRM/API connectivity—moving far beyond rigid decision trees to resolve real customer and employee requests.',
      capabilities: [
        {
          title: 'Conversational AI Design',
          description: 'Natural, brand-aligned dialogue flows with clear escalation.',
          icon: 'messageSquare',
        },
        {
          title: 'Knowledge-Based Responses',
          description: 'Grounded answers from your docs, FAQs and product catalogs.',
          icon: 'database',
        },
        {
          title: 'CRM and API Integration',
          description: 'Check order status, book slots and log leads automatically.',
          icon: 'workflow',
        },
        {
          title: 'Conversation Evaluation',
          description: 'Track resolution rates, fallback triggers and response quality.',
          icon: 'barChart',
        },
      ],
    },
    challenges: {
      heading: 'Business Challenges',
      description:
        'Support and sales teams face growing inquiry volumes across web, mobile and messaging channels.',
      image: TECHNOLOGY_IMAGE_MANIFEST['ai-chatbot-development'].overview.local,
      fallbackImage: '/assets/plivexa-business-value.webp',
      imageAlt: 'Customer support specialist handling omnichannel inquiries',
      items: [
        {
          title: 'High customer support workload',
          description: 'Agents spend too much time answering repetitive Tier-1 questions.',
          icon: 'clock',
        },
        {
          title: 'Repetitive customer queries',
          description: 'Order status, pricing and policy questions flood support queues.',
          icon: 'messageSquare',
        },
        {
          title: 'Limited availability of assistance',
          description: 'Customers expect accurate answers outside standard office hours.',
          icon: 'globe',
        },
        {
          title: 'Inconsistent customer responses',
          description: 'Manual replies vary across agents and channels without central docs.',
          icon: 'shield',
        },
      ],
    },
    solutions: {
      heading: 'Our AI Chatbot Solutions',
      subtitle:
        'Helpful, grounded conversational interfaces across web, WhatsApp and internal tools.',
      items: [
        {
          title: 'Customer support chatbots',
          description: 'Resolve common inquiries accurately with seamless human handoff.',
          icon: 'messageSquare',
        },
        {
          title: 'Website AI assistants',
          description: 'Guide visitors to the right products, services and answers.',
          icon: 'globe',
        },
        {
          title: 'Internal employee chatbots',
          description: 'Answer IT, HR and operations questions inside team tools.',
          icon: 'bot',
        },
        {
          title: 'Sales qualification bots',
          description: 'Capture requirements, qualify leads and route them to CRM.',
          icon: 'zap',
        },
        {
          title: 'WhatsApp conversational assistants',
          description: 'Support customers directly on their preferred messaging channel.',
          icon: 'messageSquare',
        },
        {
          title: 'Knowledge-based virtual assistants',
          description: 'Deliver citation-backed answers from your approved documentation.',
          icon: 'database',
        },
      ],
    },
    useCases: {
      heading: 'Where AI Chatbots Create Impact',
      items: [
        {
          title: 'Automated customer support',
          description:
            'Provide instant, accurate answers grounded in your help center and escalate complex tickets with full context.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-chatbot-development'].uc1.local,
          fallbackImage: '/assets/plivexa-ai-consulting.webp',
          imageAlt: 'Help desk support environment',
          href: '/services/ai-chatbot-development',
        },
        {
          title: 'Lead qualification',
          description:
            'Engage website visitors conversationally, collect project scope and sync qualified leads into your CRM.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-chatbot-development'].uc2.local,
          fallbackImage: '/assets/plivexa-business-value.webp',
          imageAlt: 'Sales consultation and digital lead qualification',
          href: '/services/crm-development',
        },
        {
          title: 'Internal employee assistance',
          description:
            'Help employees look up policies, onboarding steps and IT procedures without waiting on manual tickets.',
          image: TECHNOLOGY_IMAGE_MANIFEST['ai-chatbot-development'].uc3.local,
          fallbackImage: '/assets/plivexa-software-engineering.webp',
          imageAlt: 'Mobile assistant interface for internal support',
          href: '/services/ai-copilot-integration',
        },
      ],
    },
    approach: TECH_STANDARD_APPROACH,
    technologies: [
      'OpenAI',
      'Dialogflow',
      'Rasa',
      'LangChain',
      'Python',
      'Node.js',
      'React',
      'FastAPI',
    ],
    faqs: [
      {
        question: 'Can the chatbot hand off conversations to human agents?',
        answer:
          'Yes. When a query falls outside confidence thresholds or a user requests a person, the bot transfers the full transcript and context to your support team.',
      },
      {
        question: 'Can you deploy chatbots on WhatsApp as well as our website?',
        answer:
          'Yes. We build unified conversational backends that serve web chat widgets, mobile apps and WhatsApp Business channels.',
      },
      {
        question: 'How do you prevent the chatbot from making up answers?',
        answer:
          'We ground responses in your approved knowledge base using RAG and configure strict fallback messages when information is unavailable.',
      },
      {
        question: 'Can the chatbot integrate with our CRM or booking system?',
        answer:
          'Yes. Through secure tool APIs, the assistant can create CRM leads, check order status or schedule appointments.',
      },
      {
        question: 'How do we monitor chatbot performance after launch?',
        answer:
          'We provide conversation logs, resolution tracking and feedback analytics so your team can refine knowledge gaps continuously.',
      },
    ],
    cta: {
      headline: 'Ready to Upgrade Your Customer Conversations?',
      description:
        'Connect with Plivexa to deploy a grounded, CRM-integrated AI chatbot.',
    },
  },
];
