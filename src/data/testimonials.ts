export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  designation: string;
  company?: string;
}

/**
 * Editable sample testimonials for Plivexa Technologies.
 * Replace with approved client statements, names, and companies when available.
 */
export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    quote:
      'Working with the team has brought greater clarity and structure to our technology initiatives. Their approach to understanding business requirements and delivering practical solutions made the entire collaboration seamless.',
    author: 'Client Name',
    designation: 'Technology & Digital Solutions',
  },
  {
    id: 'testimonial-2',
    quote:
      "The team's ability to translate complex requirements into reliable technology solutions stood out. Their communication, technical understanding and commitment to quality made a meaningful difference to our project.",
    author: 'Client Name',
    designation: 'Enterprise Solutions',
  },
  {
    id: 'testimonial-3',
    quote:
      'We appreciate the thoughtful approach to solving our business challenges. From planning to implementation, the focus on usability, scalability and long-term value made the experience valuable.',
    author: 'Client Name',
    designation: 'Business Operations',
  },
];
