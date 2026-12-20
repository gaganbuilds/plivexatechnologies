import { INDUSTRIES_PART_1 } from './part1';
import { INDUSTRIES_PART_2 } from './part2';
import type { IndustrySolutionConfig } from './types';

export * from './types';
export * from './images';

export const INDUSTRY_SOLUTIONS_LIST: IndustrySolutionConfig[] = [
  ...INDUSTRIES_PART_1,
  ...INDUSTRIES_PART_2,
];

export const INDUSTRY_SOLUTIONS: Record<string, IndustrySolutionConfig> =
  Object.fromEntries(
    INDUSTRY_SOLUTIONS_LIST.map((industry) => [industry.slug, industry])
  );

export function getIndustryBySlug(slug: string): IndustrySolutionConfig | undefined {
  return INDUSTRY_SOLUTIONS[slug];
}
