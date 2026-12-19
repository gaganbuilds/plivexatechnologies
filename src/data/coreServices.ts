export interface CollageImage {
  id: string;
  src: string;
  alt: string;
  spanClass: string;
}

export type ServiceIconKey =
  | 'brain'
  | 'code'
  | 'lightbulb'
  | 'layers'
  | 'workflow';

export interface CoreServiceCard {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  href: string;
}

export const COLLAGE_IMAGES: CollageImage[] = [
  {
    id: 'healthcare',
    src: '/assets/services/01-healthcare-team.webp',
    alt: 'Healthcare professionals collaborating in a modern medical environment',
    spanClass: 'col-span-1 sm:col-span-2 lg:col-span-2',
  },
  {
    id: 'construction',
    src: '/assets/services/02-construction-engineers.webp',
    alt: 'Construction and infrastructure engineers collaborating on site',
    spanClass: 'col-span-1 sm:col-span-3 lg:col-span-3',
  },
  {
    id: 'technology',
    src: '/assets/services/03-software-developers.webp',
    alt: 'Software engineers collaborating at workstations in a technology office',
    spanClass: 'col-span-1 sm:col-span-4 lg:col-span-4',
  },
  {
    id: 'business',
    src: '/assets/services/04-business-strategy.webp',
    alt: 'Business professionals discussing strategy in a contemporary office',
    spanClass: 'col-span-1 sm:col-span-3 lg:col-span-3',
  },
];

export const CORE_SERVICES: CoreServiceCard[] = [
  {
    id: 'ai-native-services',
    title: 'AI-Native Services',
    description:
      'Build intelligent systems with AI embedded into applications, workflows and business processes. We help turn AI capabilities into practical, integrated software experiences.',
    icon: 'brain',
    href: '#capabilities',
  },
  {
    id: 'software-development-services',
    title: 'Software Development Services',
    description:
      'Design and develop scalable web applications, mobile solutions and custom software tailored to your business requirements.',
    icon: 'code',
    href: '#case-studies',
  },
  {
    id: 'ai-consultancy',
    title: 'AI Consultancy',
    description:
      'Identify meaningful AI opportunities, define implementation strategies and plan responsible AI adoption aligned with your business objectives.',
    icon: 'lightbulb',
    href: '#contact',
  },
  {
    id: 'enterprise-ai-products',
    title: 'Enterprise AI Products',
    description:
      'Develop enterprise-ready AI applications, intelligent assistants and integrated products designed to support complex organizational workflows.',
    icon: 'layers',
    href: '#capabilities',
  },
  {
    id: 'business-transformation',
    title: 'Business Transformation',
    description:
      'Modernize business processes through intelligent automation, system integration and technology-led operational improvements.',
    icon: 'workflow',
    href: '#industries',
  },
];
