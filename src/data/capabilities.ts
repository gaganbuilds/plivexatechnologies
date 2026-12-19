export interface CapabilityCardItem {
  id: string;
  category: string;
  heading: string;
  description: string;
  ctaText: string;
  href: string;
  image: string;
  imageAlt: string;
  visualType: 'integration' | 'analytics' | 'cloud';
}

export const FEATURED_CAPABILITY = {
  id: 'ai-intelligent-solutions',
  category: 'AI & INTELLIGENT SOLUTIONS',
  heading: 'AI-powered business solutions',
  description:
    'Bring intelligence into everyday workflows. Build AI-powered applications that help teams access information, automate tasks and make better-informed decisions.',
  ctaText: 'Explore AI Solutions',
  href: '#ai-innovation',
  image: '/assets/plivexa-ai-innovation.webp',
  imageAlt: 'Enterprise AI neural network and intelligent automation architecture',
};

export const LOWER_CAPABILITIES: CapabilityCardItem[] = [
  {
    id: 'software-integration',
    category: 'SOFTWARE INTEGRATION',
    heading: 'Connected systems for seamless operations',
    description:
      'Integrate applications, APIs and business data to create connected workflows and more efficient business operations.',
    ctaText: 'Explore Integrations',
    href: '#what-we-do',
    image: '/assets/plivexa-software-engineering.webp',
    imageAlt: 'Software integration and connected API architecture workspace',
    visualType: 'integration',
  },
  {
    id: 'data-analytics',
    category: 'DATA & ANALYTICS',
    heading: 'Data transformed into actionable insight',
    description:
      'Build modern data platforms and analytics solutions that help businesses organize information and make informed decisions.',
    ctaText: 'Explore Data Solutions',
    href: '#case-studies',
    image: '/assets/plivexa-business-value.webp',
    imageAlt: 'Enterprise data analytics and reporting environment',
    visualType: 'analytics',
  },
  {
    id: 'cloud-software-engineering',
    category: 'CLOUD & SOFTWARE ENGINEERING',
    heading: 'Software designed to scale',
    description:
      'Engineer reliable applications and cloud-ready architectures designed to support evolving business requirements.',
    ctaText: 'Explore Engineering',
    href: '#who-we-are',
    image: '/assets/plivexa-who-we-are.webp',
    imageAlt: 'Scalable cloud architecture and enterprise engineering infrastructure',
    visualType: 'cloud',
  },
];
