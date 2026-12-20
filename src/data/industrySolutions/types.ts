export type IndustryIconType =
  | 'code'
  | 'cpu'
  | 'cloud'
  | 'database'
  | 'workflow'
  | 'shield'
  | 'zap'
  | 'layers'
  | 'barChart'
  | 'globe'
  | 'clock'
  | 'activity'
  | 'building'
  | 'truck'
  | 'shoppingBag'
  | 'graduationCap'
  | 'play'
  | 'sprout'
  | 'users'
  | 'fileText'
  | 'sparkles'
  | 'smartphone';

export interface IndustryChallengeItem {
  title: string;
  description: string;
  icon: IndustryIconType;
}

export interface IndustryCapabilityItem {
  title: string;
  description: string;
  icon: IndustryIconType;
}

export interface IndustrySolutionCard {
  title: string;
  description: string;
  icon: IndustryIconType;
}

export interface IndustryUseCaseItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  serviceHref?: string;
}

export interface IndustryApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface IndustryFaqItem {
  question: string;
  answer: string;
}

export interface IndustrySolutionConfig {
  category: string;
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  challengesSection: {
    heading: string;
    description: string;
    items: IndustryChallengeItem[];
  };
  howPlivexaHelps: {
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
    capabilities: IndustryCapabilityItem[];
  };
  solutions: {
    heading: string;
    items: IndustrySolutionCard[];
  };
  useCases: {
    heading: string;
    items: IndustryUseCaseItem[];
  };
  approach: IndustryApproachStep[];
  technologies: string[];
  faqs: IndustryFaqItem[];
  cta: {
    headline: string;
    description: string;
  };
}
