export type TechnologyGroupId = 'ai-development' | 'ai-transformation';

export type TechnologyIconType =
  | 'cpu'
  | 'sparkles'
  | 'database'
  | 'shield'
  | 'code'
  | 'zap'
  | 'layers'
  | 'workflow'
  | 'barChart'
  | 'globe'
  | 'clock'
  | 'messageSquare'
  | 'fileText'
  | 'server'
  | 'bot'
  | 'compass';

export interface TechnologyCardItem {
  title: string;
  description: string;
  icon: TechnologyIconType;
}

export interface TechnologyUseCaseItem {
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
  href?: string;
}

export interface TechnologyApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface TechnologyFaqItem {
  question: string;
  answer: string;
}

export interface TechnologyConfig {
  groupId: TechnologyGroupId;
  groupLabel: string;
  category: string;
  slug: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    heading: string;
    description: string;
    image: string;
    fallbackImage: string;
    imageAlt: string;
  };
  overview: {
    heading: string;
    description: string;
    capabilities: TechnologyCardItem[];
  };
  challenges: {
    heading: string;
    description: string;
    image: string;
    fallbackImage: string;
    imageAlt: string;
    items: TechnologyCardItem[];
  };
  solutions: {
    heading: string;
    subtitle: string;
    items: TechnologyCardItem[];
  };
  useCases: {
    heading: string;
    items: TechnologyUseCaseItem[];
  };
  approach: TechnologyApproachStep[];
  technologies: string[];
  faqs: TechnologyFaqItem[];
  cta: {
    headline: string;
    description: string;
  };
}
