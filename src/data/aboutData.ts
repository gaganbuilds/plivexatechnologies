export interface AboutPillarCard {
  id: string;
  title: string;
  description: string;
  icon: 'rocket' | 'eye' | 'diamond';
}

export interface AboutDifferenceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface AboutExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon: 'brain' | 'code' | 'lightbulb' | 'layers' | 'workflow';
  href: string;
}

export interface AboutTeamMember {
  id: string;
  name: string;
  role: string;
  photoSrc: string | null;
}

export interface AboutImpactMetric {
  id: string;
  value: string;
  label: string;
  icon: 'briefcase' | 'users' | 'layers' | 'globe';
}

export const ABOUT_MISSION_VISION_VALUES: AboutPillarCard[] = [
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'To make advanced technology simple, accessible and impactful for businesses of all sizes.',
    icon: 'rocket',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'To become a trusted technology partner helping organizations build a smarter, more connected future.',
    icon: 'eye',
  },
  {
    id: 'values',
    title: 'Our Values',
    description:
      'Innovation. Integrity. Collaboration. Continuous improvement. Real-world impact.',
    icon: 'diamond',
  },
];

export const ABOUT_DIFFERENTIATORS: AboutDifferenceItem[] = [
  {
    id: 'business-first',
    number: '01',
    title: 'Business-First Thinking',
    description:
      'We start by understanding your goals and challenges before designing the right solution.',
  },
  {
    id: 'practical-innovation',
    number: '02',
    title: 'Practical Innovation',
    description:
      'We focus on technology that solves real problems and creates measurable value.',
  },
  {
    id: 'end-to-end',
    number: '03',
    title: 'End-to-End Expertise',
    description:
      'From strategy and development to implementation, we support the technology journey.',
  },
  {
    id: 'built-for-growth',
    number: '04',
    title: 'Built for Growth',
    description:
      'We design scalable solutions that can evolve alongside your business.',
  },
];

export const ABOUT_CORE_EXPERTISE: AboutExpertiseItem[] = [
  {
    id: 'ai-native',
    title: 'AI Native Services',
    description:
      'Intelligent applications and workflows with AI embedded from the ground up.',
    icon: 'brain',
    href: '/#service-cube',
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    description:
      'Scalable web applications, enterprise platforms and custom software engineering.',
    icon: 'code',
    href: '/#core-services',
  },
  {
    id: 'ai-consultancy',
    title: 'AI Consultancy',
    description:
      'Strategic AI roadmaps, feasibility assessment and responsible implementation.',
    icon: 'lightbulb',
    href: '/#contact',
  },
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI Products',
    description:
      'Production-ready AI assistants and integrated enterprise software products.',
    icon: 'layers',
    href: '/#capabilities',
  },
  {
    id: 'business-transformation',
    title: 'Business Transformation',
    description:
      'Workflow automation, system integration and operational modernization.',
    icon: 'workflow',
    href: '/#industries',
  },
];

/**
 * Editable team placeholder structure.
 * Replace with verified team member names, roles, and approved portraits when available.
 */
export const ABOUT_TEAM_PLACEHOLDERS: AboutTeamMember[] = [
  {
    id: 'team-1',
    name: 'Engineering Leadership',
    role: 'Architecture & Strategy',
    photoSrc: null,
  },
  {
    id: 'team-2',
    name: 'AI & Data Practice',
    role: 'Applied AI & ML Systems',
    photoSrc: null,
  },
  {
    id: 'team-3',
    name: 'Product Engineering',
    role: 'Full-Stack & Cloud Delivery',
    photoSrc: null,
  },
  {
    id: 'team-4',
    name: 'Client Delivery',
    role: 'Solutions & Partnerships',
    photoSrc: null,
  },
];

export const ABOUT_IMPACT_METRICS: AboutImpactMetric[] = [
  {
    id: 'projects-delivered',
    value: '30+',
    label: 'Projects Delivered',
    icon: 'briefcase',
  },
  {
    id: 'technology-experts',
    value: '20+',
    label: 'Technology Experts',
    icon: 'users',
  },
  {
    id: 'years-expertise',
    value: '3+',
    label: 'Years of Expertise',
    icon: 'layers',
  },
  {
    id: 'industries-served',
    value: '10+',
    label: 'Industries Served',
    icon: 'globe',
  },
];
