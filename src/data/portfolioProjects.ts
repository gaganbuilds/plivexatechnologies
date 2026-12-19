export interface PortfolioProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

/**
 * Editable sample portfolio concepts for Plivexa Technologies.
 * Replace with verified client projects and detail routes as they become available.
 */
export const PORTFOLIO_PROJECTS: PortfolioProjectItem[] = [
  {
    id: 'ai-powered-business-automation',
    category: 'AI & AUTOMATION',
    title: 'AI-Powered Business Automation',
    description:
      'Intelligent workflow automation designed to simplify repetitive business operations.',
    image: '/assets/plivexa-ai-innovation.webp',
    imageAlt: 'AI-powered workflow automation and neural network visualization',
    href: '#capabilities',
  },
  {
    id: 'enterprise-financial-platform',
    category: 'FINANCE',
    title: 'Enterprise Financial Platform',
    description:
      'Connected digital systems for financial data processing and operational visibility.',
    image: '/assets/industries/04-finance-fintech.webp',
    imageAlt: 'Modern financial district skyscrapers representing enterprise finance platforms',
    href: '#case-studies',
  },
  {
    id: 'smart-agriculture-data-platform',
    category: 'AGRITECH',
    title: 'Smart Agriculture & Data Platform',
    description:
      'Data-driven technology designed to improve agricultural monitoring and decision-making.',
    image: '/assets/industries/10-energy-utilities.webp',
    imageAlt: 'Sustainable land and infrastructure aerial view for smart agriculture analytics',
    href: '#industries',
  },
  {
    id: 'enterprise-software-modernization',
    category: 'ENTERPRISE',
    title: 'Enterprise Software Modernization',
    description:
      'Modern software architecture designed to improve system integration and scalability.',
    image: '/assets/plivexa-software-engineering.webp',
    imageAlt: 'Enterprise software engineering architecture and modern displays',
    href: '#core-services',
  },
  {
    id: 'intelligent-healthcare-management',
    category: 'HEALTHCARE',
    title: 'Intelligent Healthcare Management',
    description:
      'Digital solutions designed to streamline healthcare workflows and information management.',
    image: '/assets/industries/05-healthcare.webp',
    imageAlt: 'Bright modern healthcare facility atrium representing connected care systems',
    href: '#contact',
  },
];
