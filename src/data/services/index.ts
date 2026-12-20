import { AI_AUGMENTATION_SERVICES } from './aiAugmentation';
import { CUSTOM_AI_DEVELOPMENT_SERVICES } from './customAIDevelopment';
import { ENTERPRISE_SOFTWARE_SERVICES } from './enterpriseSoftware';
import { SOFTWARE_DEVELOPMENT_SERVICES } from './softwareDevelopment';
import {
  SERVICE_CATEGORY_LABELS,
  type ServiceCategoryId,
  type ServiceConfig,
} from './types';

export type {
  ServiceBenefit,
  ServiceCategoryId,
  ServiceConfig,
  ServiceFaqItem,
  ServiceIndustryItem,
} from './types';
export { SERVICE_CATEGORY_LABELS } from './types';

export const ALL_SERVICES: ServiceConfig[] = [
  ...SOFTWARE_DEVELOPMENT_SERVICES,
  ...CUSTOM_AI_DEVELOPMENT_SERVICES,
  ...ENTERPRISE_SOFTWARE_SERVICES,
  ...AI_AUGMENTATION_SERVICES,
];

export interface ServiceCategoryGroup {
  categoryId: ServiceCategoryId;
  categoryName: string;
  services: ServiceConfig[];
}

export const SERVICE_CATEGORIES_GROUPED: ServiceCategoryGroup[] = [
  {
    categoryId: 'software-development',
    categoryName: SERVICE_CATEGORY_LABELS['software-development'],
    services: SOFTWARE_DEVELOPMENT_SERVICES,
  },
  {
    categoryId: 'custom-ai-development',
    categoryName: SERVICE_CATEGORY_LABELS['custom-ai-development'],
    services: CUSTOM_AI_DEVELOPMENT_SERVICES,
  },
  {
    categoryId: 'enterprise-software',
    categoryName: SERVICE_CATEGORY_LABELS['enterprise-software'],
    services: ENTERPRISE_SOFTWARE_SERVICES,
  },
  {
    categoryId: 'ai-augmentation',
    categoryName: SERVICE_CATEGORY_LABELS['ai-augmentation'],
    services: AI_AUGMENTATION_SERVICES,
  },
];

export function getServiceBySlug(slug: string): ServiceConfig | undefined {
  const normalized = slug.trim().toLowerCase();
  return ALL_SERVICES.find((service) => service.slug === normalized);
}
