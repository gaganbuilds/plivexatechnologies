export interface PortfolioProject {
  id: string;
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  featuredImage: string;
  imageAlt: string;
  summary: string;
  clientName: string;
  industry: string;
  market: string;
  technologies: string;
  challenge: string;
  solution: string;
  benefits: string;
  liveUrl?: string;
}

/**
 * Centralized portfolio & case study data for Plivexa Technologies.
 * Both FeaturedProjectsSection cards and CaseStudyPage consume this single source of truth.
 * Add `liveUrl` only when an actual live project website URL is available.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ai-powered-business-automation',
    slug: 'ai-powered-business-automation',
    category: 'AI & AUTOMATION',
    title: 'AI-Powered Business Automation',
    shortDescription:
      'Intelligent workflow automation designed to simplify repetitive business operations.',
    featuredImage: '/assets/plivexa-ai-innovation.webp',
    imageAlt: 'AI-powered workflow automation and neural network visualization',
    summary:
      'Delivered in just six weeks, the platform streamlined operational workflows across multiple business locations, improved data visibility and introduced intelligent automation to support faster, more informed decisions.',
    clientName: 'Enterprise Operations Group',
    industry: 'Enterprise Services & Automation',
    market: 'Global',
    technologies: 'AI, Python, Workflow Automation, Cloud Infrastructure',
    challenge:
      'The client was managing operational workflows across multiple business units using disconnected tools and manual processes. Limited real-time visibility, fragmented reporting and repetitive operational tasks made it difficult to coordinate activities and identify bottlenecks.',
    solution:
      'Plivexa designed and developed an intelligent automation platform that unified core operational data into a single environment. The solution introduced automated document and task routing, centralized reporting and AI-assisted insights to help teams monitor workflows and act faster.',
    benefits:
      'The solution established a more connected and organized operational environment. Teams gained improved visibility into daily activities, reduced reliance on repetitive manual processes and gained a modular foundation for future automation.',
  },
  {
    id: 'enterprise-financial-platform',
    slug: 'enterprise-financial-platform',
    category: 'FINANCE',
    title: 'Enterprise Financial Platform',
    shortDescription:
      'Connected digital systems for financial data processing and operational visibility.',
    featuredImage: '/assets/industries/04-finance-fintech.webp',
    imageAlt: 'Modern financial district skyscrapers representing enterprise finance platforms',
    summary:
      'A unified financial operations platform engineered to consolidate multi-source transaction data, standardize reporting workflows and give finance teams reliable, real-time operational visibility.',
    clientName: 'Financial Services Partner',
    industry: 'Finance & FinTech',
    market: 'Global',
    technologies: 'React, TypeScript, Cloud APIs, Data Engineering',
    challenge:
      'Finance and operations teams relied on siloed spreadsheets and legacy reporting exports to reconcile multi-entity data, creating delays in month-end reviews and limiting cross-team visibility.',
    solution:
      'Plivexa engineered a connected financial data platform with automated ingestion pipelines, role-based dashboards and structured audit-ready reporting interfaces built on a scalable cloud architecture.',
    benefits:
      'The organization gained a single source of truth for operational financial data, cleaner reconciliation workflows and structured reporting that scales smoothly as transaction volume grows.',
  },
  {
    id: 'smart-agriculture-data-platform',
    slug: 'smart-agriculture-data-platform',
    category: 'AGRITECH',
    title: 'Smart Agriculture & Data Platform',
    shortDescription:
      'Data-driven technology designed to improve agricultural monitoring and decision-making.',
    featuredImage: '/assets/industries/10-energy-utilities.webp',
    imageAlt: 'Sustainable land and infrastructure aerial view for smart agriculture analytics',
    summary:
      'A modern AgriTech data platform combining field telemetry, environmental indicators and intuitive analytics dashboards to support timely, data-informed operational planning.',
    clientName: 'AgriTech Operations Network',
    industry: 'AgriTech & Resource Management',
    market: 'Regional & Global',
    technologies: 'Data Analytics, IoT Pipelines, Python, Cloud Infrastructure',
    challenge:
      'Field teams collected sensor, weather and resource usage records across separate systems, making it hard to spot regional trends or coordinate resource planning across sites.',
    solution:
      'Plivexa built a centralized data and analytics platform that aggregates field inputs into structured datasets, pairing automated data validation with clean visual dashboards for planning teams.',
    benefits:
      'Operational planners gained clearer visibility across distributed sites, consistent historical data for seasonal planning and a reliable platform for integrating future predictive models.',
  },
  {
    id: 'enterprise-software-modernization',
    slug: 'enterprise-software-modernization',
    category: 'ENTERPRISE',
    title: 'Enterprise Software Modernization',
    shortDescription:
      'Modern software architecture designed to improve system integration and scalability.',
    featuredImage: '/assets/plivexa-software-engineering.webp',
    imageAlt: 'Enterprise software engineering architecture and modern displays',
    summary:
      'A phased modernization initiative transforming legacy monolithic workflows into a modular, API-driven web and cloud architecture designed for reliability and long-term maintainability.',
    clientName: 'Enterprise Technology Group',
    industry: 'Enterprise Software & B2B Services',
    market: 'Global',
    technologies: 'TypeScript, React, Microservices, Cloud & DevOps',
    challenge:
      'Aging legacy software made routine feature updates slow and complicated integrations with modern partner APIs, limiting the organization’s ability to roll out new digital capabilities.',
    solution:
      'Plivexa architected a modular service layer and modern web application front end, introducing automated CI/CD pipelines, clean API contracts and incremental migration paths that avoided operational disruption.',
    benefits:
      'Engineering teams gained faster release cycles, cleaner system integrations and a scalable software foundation ready for ongoing product evolution.',
  },
  {
    id: 'intelligent-healthcare-management',
    slug: 'intelligent-healthcare-management',
    category: 'HEALTHCARE',
    title: 'Intelligent Healthcare Management',
    shortDescription:
      'Digital solutions designed to streamline healthcare workflows and information management.',
    featuredImage: '/assets/industries/05-healthcare.webp',
    imageAlt: 'Bright modern healthcare facility atrium representing connected care systems',
    summary:
      'A connected healthcare workflow platform designed to organize clinical scheduling, administrative coordination and structured information access with clarity and security.',
    clientName: 'Healthcare Operations Network',
    industry: 'Healthcare & Clinical Services',
    market: 'Global',
    technologies: 'AI Assistants, Web Applications, Cloud Infrastructure',
    challenge:
      'Administrative and care-coordination teams managed scheduling, documentation and internal handoffs across disconnected tools, increasing manual coordination overhead.',
    solution:
      'Plivexa developed a unified healthcare management portal featuring structured intake workflows, role-aware information access and AI-assisted document organization built with security-first architecture.',
    benefits:
      'Teams benefited from smoother cross-department coordination, clearer information visibility and reduced administrative friction across everyday workflows.',
  },
];

export function getPortfolioProjectBySlug(
  slug: string
): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug);
}
