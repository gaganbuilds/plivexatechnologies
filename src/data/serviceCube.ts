export type ServiceCubeId =
  | 'ai-native'
  | 'software-dev'
  | 'enterprise-product';

export interface ServiceCubeItem {
  id: ServiceCubeId;
  title: string;
  faceLabel: string;
  cubeFace: 'top' | 'left' | 'right';
  description: string;
  position: 'upper-left' | 'lower-left' | 'lower-right';
}

export const SERVICE_CUBE_ITEMS: ServiceCubeItem[] = [
  {
    id: 'ai-native',
    title: 'AI Native Services',
    faceLabel: 'AI NATIVE SERVICES',
    cubeFace: 'top',
    description:
      'We design and build AI-first applications and intelligent workflows, embedding AI capabilities into products, processes and business operations from the ground up.',
    position: 'upper-left',
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    faceLabel: 'SOFTWARE DEVELOPMENT',
    cubeFace: 'left',
    description:
      'We engineer scalable web applications, enterprise platforms and custom software solutions, covering architecture, development, integration and deployment.',
    position: 'lower-left',
  },
  {
    id: 'enterprise-product',
    title: 'Enterprise Product Development',
    faceLabel: 'ENTERPRISE PRODUCT DEVELOPMENT',
    cubeFace: 'right',
    description:
      'We transform complex business requirements into reliable enterprise products, combining modern architecture, intelligent automation and scalable technology.',
    position: 'lower-right',
  },
];
