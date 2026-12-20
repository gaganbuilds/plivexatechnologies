export type ServiceCategoryId =
  | 'software-development'
  | 'custom-ai-development'
  | 'enterprise-software'
  | 'ai-augmentation';

export interface ServiceBenefit {
  title: string;
  description: string;
  icon:
    | 'code'
    | 'smartphone'
    | 'shield'
    | 'zap'
    | 'layers'
    | 'headphones'
    | 'cpu'
    | 'workflow'
    | 'database'
    | 'sparkles'
    | 'barChart'
    | 'globe';
}

export interface ServiceIndustryItem {
  name: string;
  icon:
    | 'education'
    | 'realEstate'
    | 'construction'
    | 'finance'
    | 'healthcare'
    | 'legal'
    | 'logistics'
    | 'retail'
    | 'manufacturing'
    | 'support'
    | 'travel'
    | 'energy';
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceConfig {
  categoryId: ServiceCategoryId;
  category: string;
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    headline: string;
    highlightWord: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  about: {
    heading: string;
    paragraphs: [string, string];
    image: string;
    imageAlt: string;
  };
  benefits: ServiceBenefit[];
  industries: ServiceIndustryItem[];
  technologies: string[];
  faqs: ServiceFaqItem[];
  cta: {
    headline: string;
    description: string;
  };
}

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategoryId, string> = {
  'software-development': 'Software Development',
  'custom-ai-development': 'Custom AI Development',
  'enterprise-software': 'Enterprise Software Development',
  'ai-augmentation': 'AI Augmentation Services',
};
