export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'education',
    title: 'Education',
    description:
      'Build smarter learning experiences through digital education platforms, learning management systems and AI-powered learning tools.',
    image: '/assets/industries/01-education.webp',
    imageAlt: 'Modern contemporary university campus architecture in daylight',
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    description:
      'Transform property management, real estate operations and customer experiences with intelligent digital platforms.',
    image: '/assets/industries/02-real-estate.webp',
    imageAlt: 'Modern residential and commercial real estate architecture',
  },
  {
    id: 'construction',
    title: 'Construction',
    description:
      'Improve project coordination, resource management and operational visibility through connected construction technology.',
    image: '/assets/industries/03-construction.webp',
    imageAlt: 'Modern commercial construction site with structural steel and tower cranes',
  },
  {
    id: 'finance-fintech',
    title: 'Finance & FinTech',
    description:
      'Develop secure financial platforms, intelligent workflows and data-driven financial applications.',
    image: '/assets/industries/04-finance-fintech.webp',
    imageAlt: 'Modern glass financial district skyscrapers in daylight',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Enable connected healthcare experiences through patient platforms, workflow automation and intelligent health technology.',
    image: '/assets/industries/05-healthcare.webp',
    imageAlt: 'Bright modern hospital atrium and contemporary medical facility',
  },
  {
    id: 'legal-professional-services',
    title: 'Legal & Professional Services',
    description:
      'Streamline document management, case workflows and professional service operations with custom software and AI.',
    image: '/assets/industries/06-legal-services.webp',
    imageAlt: 'Modern executive boardroom for legal and professional services',
  },
  {
    id: 'logistics-transportation',
    title: 'Logistics & Transportation',
    description:
      'Connect supply chains, fleet operations and delivery workflows through intelligent logistics platforms.',
    image: '/assets/industries/07-logistics-transportation.webp',
    imageAlt: 'Elevated view of modern highway interchange and freight rail corridor',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description:
      'Improve production visibility, operational efficiency and industrial processes with connected digital systems.',
    image: '/assets/industries/08-manufacturing.webp',
    imageAlt: 'Clean modern automated manufacturing and precision engineering facility',
  },
  {
    id: 'retail-ecommerce',
    title: 'Retail & E-Commerce',
    description:
      'Create seamless commerce experiences with digital storefronts, inventory platforms and intelligent customer solutions.',
    image: '/assets/industries/09-retail-ecommerce.webp',
    imageAlt: 'Contemporary minimalist flagship retail interior with warm natural lighting',
  },
  {
    id: 'energy-utilities',
    title: 'Energy & Utilities',
    description:
      'Support energy operations with asset monitoring, data platforms and intelligent infrastructure solutions.',
    image: '/assets/industries/10-energy-utilities.webp',
    imageAlt: 'Modern renewable wind turbines and solar array across terrain',
  },
];
