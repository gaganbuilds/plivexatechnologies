export interface BrandLogoItem {
  id: string;
  name: string;
  /** Path under /assets/brand-logos/ — set to null to render a clean text wordmark fallback */
  logoSrc: string | null;
  alt: string;
  /** Optional sizing constraint so wide vs. tall logos stay visually balanced */
  sizeClass?: string;
}

/**
 * Centralized brand logo showcase list (12 items: 6x2 desktop grid).
 * Replace `logoSrc` with final client logo paths under `/assets/brand-logos/` when ready.
 */
export const TRUSTED_BRAND_LOGOS: BrandLogoItem[] = [
  {
    id: 'honda',
    name: 'HONDA',
    logoSrc: '/assets/brand-logos/01-honda.svg',
    alt: 'Honda logo',
    sizeClass: 'max-h-[46px] max-w-[110px]',
  },
  {
    id: 'oregon',
    name: 'OREGON',
    logoSrc: null,
    alt: 'Oregon logo',
  },
  {
    id: 'chart-industries',
    name: 'CHART',
    logoSrc: null,
    alt: 'Chart Industries logo',
  },
  {
    id: 'open-masters-games',
    name: 'OPEN MASTERS GAMES Abu Dhabi 2026',
    logoSrc: null,
    alt: 'Open Masters Games Abu Dhabi 2026 logo',
  },
  {
    id: 'exxonmobil',
    name: 'ExxonMobil',
    logoSrc: null,
    alt: 'ExxonMobil logo',
  },
  {
    id: 'hp',
    name: 'HP',
    logoSrc: '/assets/brand-logos/06-hp.svg',
    alt: 'HP logo',
    sizeClass: 'max-h-[52px] max-w-[52px]',
  },
  {
    id: 'itc-limited',
    name: 'ITC Limited',
    logoSrc: '/assets/brand-logos/07-itc-limited.svg',
    alt: 'ITC Limited logo',
    sizeClass: 'max-h-[68px] max-w-[90px]',
  },
  {
    id: 'mahindra-first-choice',
    name: 'Mahindra First Choice',
    logoSrc: null,
    alt: 'Mahindra First Choice logo',
  },
  {
    id: 'birlasoft',
    name: 'birlasoft',
    logoSrc: null,
    alt: 'Birlasoft logo',
  },
  {
    id: 'deloitte',
    name: 'Deloitte.',
    logoSrc: null,
    alt: 'Deloitte logo',
  },
  {
    id: 'pernod-ricard',
    name: 'Pernod Ricard',
    logoSrc: null,
    alt: 'Pernod Ricard logo',
  },
  {
    id: 'johnson-and-johnson',
    name: 'Johnson & Johnson',
    logoSrc: null,
    alt: 'Johnson & Johnson logo',
  },
];
