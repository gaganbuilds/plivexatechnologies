export interface HeroPanelData {
  id: string;
  number: string;
  label: string;
  shortTitle: string;
  headingBefore: string;
  headingHighlight: string;
  headingAfter: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export const HERO_PANELS: HeroPanelData[] = [
  {
    id: 'who-we-are',
    number: '01.',
    label: '01. WHO WE ARE',
    shortTitle: '01. Who we are',
    headingBefore: 'We are an engineering-driven ',
    headingHighlight: 'technology partner',
    headingAfter: ' for a smarter world.',
    description:
      'We transform ambitious ideas into intelligent digital products through software engineering, innovation and artificial intelligence.',
    ctaText: 'Discover Plivexa',
    ctaHref: '#about',
    image: '/assets/plivexa-who-we-are.webp',
    imageAlt: 'Modern architectural technology headquarters with glowing digital wireframe overlays',
  },
  {
    id: 'what-we-do',
    number: '02.',
    label: '02. WHAT WE DO',
    shortTitle: '02. What we do',
    headingBefore: 'From complex challenges to ',
    headingHighlight: 'powerful digital experiences',
    headingAfter: '.',
    description:
      'We design and develop custom software, scalable SaaS platforms, web and mobile applications, and enterprise technology solutions.',
    ctaText: 'Explore Our Services',
    ctaHref: '#services',
    image: '/assets/plivexa-software-engineering.webp',
    imageAlt: 'Enterprise software engineering workspace with architecture diagrams and dark-mode displays',
  },
  {
    id: 'ai-innovation',
    number: '03.',
    label: '03. AI INNOVATION',
    shortTitle: '03. AI innovation',
    headingBefore: 'Moving businesses forward with ',
    headingHighlight: 'intelligent AI',
    headingAfter: '.',
    description:
      'We build generative AI applications, intelligent agents, machine learning systems and AI-powered automation that solve real business challenges.',
    ctaText: 'Explore AI Solutions',
    ctaHref: '#ai-solutions',
    image: '/assets/plivexa-ai-innovation.webp',
    imageAlt: 'Glowing 3D neural network pathways and luminous digital data connections',
  },
  {
    id: 'business-value',
    number: '04.',
    label: '04. BUSINESS VALUE',
    shortTitle: '04. Business value',
    headingBefore: 'Technology engineered around your ',
    headingHighlight: 'business goals',
    headingAfter: '.',
    description:
      'We combine engineering expertise, scalable architecture and a collaborative approach to create reliable technology that delivers lasting business value.',
    ctaText: "Let's Build Together",
    ctaHref: '#contact',
    image: '/assets/plivexa-business-value.webp',
    imageAlt: 'Enterprise technology collaboration in a modern glass architectural space',
  },
];
