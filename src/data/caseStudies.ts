export interface TextSegment {
  text: string;
  bold?: boolean;
}

export type CaseStudyIconKey =
  | 'saas'
  | 'ai'
  | 'automation'
  | 'commerce'
  | 'analytics'
  | 'cloud';

export interface CaseStudyItem {
  id: string;
  number: string;
  category: string;
  title: string;
  segments: TextSegment[];
  identityLabel: string;
  iconKey: CaseStudyIconKey;
  ctaText: string;
  ctaHref: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'saas-product-engineering',
    number: '01',
    category: 'SOFTWARE ENGINEERING',
    title: 'SaaS Product Engineering',
    segments: [
      { text: 'Engineering a ' },
      { text: 'scalable SaaS platform', bold: true },
      { text: ' with a modern architecture, intuitive user experience and ' },
      { text: 'integrated business workflows.', bold: true },
    ],
    identityLabel: 'Plivexa Core',
    iconKey: 'saas',
    ctaText: 'Explore the solution',
    ctaHref: '#what-we-do',
  },
  {
    id: 'ai-knowledge-assistant',
    number: '02',
    category: 'ARTIFICIAL INTELLIGENCE',
    title: 'AI Knowledge Assistant',
    segments: [
      { text: 'Building an ' },
      { text: 'intelligent knowledge assistant', bold: true },
      { text: ' that transforms business documents into ' },
      { text: 'searchable, conversational information.', bold: true },
    ],
    identityLabel: 'Plivexa AI',
    iconKey: 'ai',
    ctaText: 'Explore the solution',
    ctaHref: '#ai-innovation',
  },
  {
    id: 'business-automation',
    number: '03',
    category: 'INTELLIGENT AUTOMATION',
    title: 'Business Automation',
    segments: [
      { text: 'Connecting business operations through ' },
      { text: 'intelligent workflows,', bold: true },
      { text: ' automated processes and ' },
      { text: 'seamless system integrations.', bold: true },
    ],
    identityLabel: 'Plivexa Flow',
    iconKey: 'automation',
    ctaText: 'Explore the solution',
    ctaHref: '#business-value',
  },
  {
    id: 'digital-commerce-platform',
    number: '04',
    category: 'DIGITAL ENGINEERING',
    title: 'Digital Commerce Platform',
    segments: [
      { text: 'Developing a ' },
      { text: 'modern digital commerce experience', bold: true },
      { text: ' with integrated product management, customer workflows and ' },
      { text: 'scalable infrastructure.', bold: true },
    ],
    identityLabel: 'Plivexa Commerce',
    iconKey: 'commerce',
    ctaText: 'Explore the solution',
    ctaHref: '#what-we-do',
  },
  {
    id: 'data-analytics-platform',
    number: '05',
    category: 'DATA & ANALYTICS',
    title: 'Data & Analytics Platform',
    segments: [
      { text: 'Transforming disconnected business information into ' },
      { text: 'structured data platforms', bold: true },
      { text: ' and ' },
      { text: 'actionable analytics dashboards.', bold: true },
    ],
    identityLabel: 'Plivexa Insights',
    iconKey: 'analytics',
    ctaText: 'Explore the solution',
    ctaHref: '#ai-innovation',
  },
  {
    id: 'cloud-devops-engineering',
    number: '06',
    category: 'CLOUD ENGINEERING',
    title: 'Cloud & DevOps Engineering',
    segments: [
      { text: 'Engineering ' },
      { text: 'cloud-ready infrastructure', bold: true },
      { text: ' with automated deployment pipelines, monitoring and ' },
      { text: 'scalable application delivery.', bold: true },
    ],
    identityLabel: 'Plivexa Cloud',
    iconKey: 'cloud',
    ctaText: 'Explore the solution',
    ctaHref: '#what-we-do',
  },
];
