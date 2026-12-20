export interface IndustryImageSet {
  hero: string;
  helps: string;
  useCases: [string, string, string];
}

const makeSet = (slug: string): IndustryImageSet => ({
  hero: `/assets/industry-visuals/${slug}-hero.webp`,
  helps: `/assets/industry-visuals/${slug}-helps.webp`,
  useCases: [
    `/assets/industry-visuals/${slug}-uc1.webp`,
    `/assets/industry-visuals/${slug}-uc2.webp`,
    `/assets/industry-visuals/${slug}-uc3.webp`,
  ],
});

export const INDUSTRY_IMAGE_MANIFEST: Record<string, IndustryImageSet> = {
  'technology-it': makeSet('technology-it'),
  'healthcare-pharmaceuticals': makeSet('healthcare-pharmaceuticals'),
  'banking-financial-services': makeSet('banking-financial-services'),
  'manufacturing-automotive': makeSet('manufacturing-automotive'),
  'consumer-brands-retail': makeSet('consumer-brands-retail'),
  'real-estate-infrastructure': makeSet('real-estate-infrastructure'),
  'education-edtech': makeSet('education-edtech'),
  'entertainment-sports': makeSet('entertainment-sports'),
  'logistics-supply-chain': makeSet('logistics-supply-chain'),
  'agriculture-agritech': makeSet('agriculture-agritech'),
};
