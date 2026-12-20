import { TECHNOLOGIES_PART_1 } from './part1';
import { TECHNOLOGIES_PART_2 } from './part2';
import type { TechnologyConfig } from './types';

export * from './types';
export * from './images';

export const TECHNOLOGY_PAGES_LIST: TechnologyConfig[] = [
  ...TECHNOLOGIES_PART_1,
  ...TECHNOLOGIES_PART_2,
];

export const TECHNOLOGY_PAGES: Record<string, TechnologyConfig> =
  Object.fromEntries(
    TECHNOLOGY_PAGES_LIST.map((tech) => [tech.slug, tech])
  );

export const TECHNOLOGY_GROUPS = [
  {
    id: 'ai-development' as const,
    label: 'AI DEVELOPMENT',
    items: TECHNOLOGIES_PART_1,
  },
  {
    id: 'ai-transformation' as const,
    label: 'AI TRANSFORMATION',
    items: TECHNOLOGIES_PART_2,
  },
];

export function getTechnologyBySlug(slug: string): TechnologyConfig | undefined {
  return TECHNOLOGY_PAGES[slug];
}
