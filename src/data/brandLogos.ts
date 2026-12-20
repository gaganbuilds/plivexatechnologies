export interface BrandLogoItem {
  id: string;
  name: string;
  logoSrc: string;
  alt: string;
  sizeClass: string;
}

/**
 * Actual brand logo assets located in /public/assets/brand-logos/.
 */
export const TRUSTED_BRAND_LOGOS: BrandLogoItem[] = [
  {
    id: 'codedepth',
    name: 'CodeDepth',
    logoSrc: '/assets/brand-logos/039d22d5-fea4-4396-81a1-a7d9ebbch8335.png',
    alt: 'CodeDepth logo',
    sizeClass: 'max-h-[46px] sm:max-h-[50px] max-w-[165px] sm:max-w-[180px]',
  },
  {
    id: 'craftedge-technologies',
    name: 'CraftEdge Technologies',
    logoSrc: '/assets/brand-logos/24.04.2026_11.37.46_REC.png',
    alt: 'CraftEdge Technologies logo',
    sizeClass: 'max-h-[44px] sm:max-h-[48px] max-w-[160px] sm:max-w-[175px]',
  },
  {
    id: 'ldit',
    name: 'LearnDepth Innovation and Technology',
    logoSrc: '/assets/brand-logos/LDIT Logo.png',
    alt: 'LearnDepth Innovation and Technology (LDIT) logo',
    sizeClass: 'max-h-[52px] sm:max-h-[58px] max-w-[165px] sm:max-w-[185px]',
  },
  {
    id: 'startup-vichaar',
    name: 'Startup Vichaar',
    logoSrc: '/assets/brand-logos/startup_vichaar.png',
    alt: 'Startup Vichaar logo',
    sizeClass: 'max-h-[60px] sm:max-h-[68px] max-w-[130px] sm:max-w-[145px]',
  },
  {
    id: 'harivana-foundation',
    name: 'Harivana Foundation',
    logoSrc: '/assets/brand-logos/ChatGPT Image May 31, 2026, 02_07_58 PM.png',
    alt: 'Harivana Foundation logo',
    sizeClass: 'max-h-[76px] sm:max-h-[84px] max-w-[84px]',
  },
  {
    id: 'learndepth-academy',
    name: 'LearnDepth Academy',
    logoSrc: '/assets/brand-logos/LearnDepth Academy Official logo.png',
    alt: 'LearnDepth Academy official logo',
    sizeClass: 'max-h-[72px] sm:max-h-[80px] max-w-[80px] rounded-[6px]',
  },
  {
    id: 'lovely-sweet-house',
    name: 'Lovely Sweet House',
    logoSrc: '/assets/brand-logos/02.10.2025_16.10.56_REC.png',
    alt: 'Lovely Sweet House logo',
    sizeClass: 'max-h-[46px] sm:max-h-[52px] max-w-[145px] sm:max-w-[160px] rounded-[4px]',
  },
  {
    id: 'neer',
    name: 'Neer',
    logoSrc: '/assets/brand-logos/image copy 2.png',
    alt: 'Neer Exclusive & Luxurious logo',
    sizeClass: 'max-h-[72px] sm:max-h-[80px] max-w-[80px] rounded-[6px]',
  },
  {
    id: 'nishu-digital',
    name: 'nishu.digital',
    logoSrc: '/assets/brand-logos/image copy.png',
    alt: 'nishu.digital logo',
    sizeClass: 'max-h-[54px] sm:max-h-[60px] max-w-[125px] sm:max-w-[140px]',
  },
  {
    id: 'prasarana-news',
    name: 'Prasarana News',
    logoSrc: '/assets/brand-logos/image.png',
    alt: 'Prasarana News logo',
    sizeClass: 'max-h-[58px] sm:max-h-[64px] max-w-[130px] sm:max-w-[145px]',
  },
  {
    id: 'vanastree',
    name: 'Vanastree',
    logoSrc: '/assets/brand-logos/WhatsApp Image 2026-07-04 at 2.37.41 PM.jpeg',
    alt: 'Vanastree logo',
    sizeClass: 'max-h-[46px] sm:max-h-[52px] max-w-[155px] sm:max-w-[170px] rounded-[6px]',
  },
];
