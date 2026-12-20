import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Container } from './ui/Container';

interface ProjectTestimonialEntry {
  id: number | string;
  client_name: string;
  company: string;
  website?: string;
  project_title: string;
  draft_summary: string;
  approval_status: string;
}

const FALLBACK_ENTRIES: ProjectTestimonialEntry[] = [
  {
    id: 1,
    client_name: 'Manu Suresh',
    company: 'Prasarana News',
    website: 'https://prasarananews.in',
    project_title: 'News Website Development',
    draft_summary:
      'Engineered a digital news publishing platform with structured editorial categories, responsive article layouts and streamlined content management.',
    approval_status: 'pending_approval',
  },
  {
    id: 2,
    client_name: 'Manjappa',
    company: 'Trustspace Construction',
    project_title: 'Construction Website Development',
    draft_summary:
      'Built a corporate construction web presence showcasing ongoing projects, engineering services and accessible client contact workflows.',
    approval_status: 'pending_approval',
  },
  {
    id: 3,
    client_name: 'Shreyas',
    company: 'Nishu Digital',
    project_title: 'Digital Selling Store Development',
    draft_summary:
      'Developed an online digital storefront focused on clear product presentation, fast browsing and seamless order inquiries.',
    approval_status: 'pending_approval',
  },
  {
    id: 4,
    client_name: 'Sunitha Rao',
    company: 'Vanastree NGO',
    project_title: 'Website Development for a Seed Collective NGO',
    draft_summary:
      'Created a dedicated digital platform highlighting the collective’s mission, heirloom seed initiatives and community outreach programs.',
    approval_status: 'pending_approval',
  },
  {
    id: 5,
    client_name: 'Toyadhi',
    company: 'Neer Abel',
    project_title: 'Shopify E-commerce Store Development',
    draft_summary:
      'Configured and customized a Shopify e-commerce storefront with structured product collections, brand styling and streamlined checkout.',
    approval_status: 'pending_approval',
  },
  {
    id: 6,
    client_name: 'Gagan K M',
    company: 'LearnDepth Academy LLP',
    project_title: 'Website and Learning Management System Development',
    draft_summary:
      'Designed and implemented an educational website and learning management platform supporting structured courses and digital student workflows.',
    approval_status: 'pending_approval',
  },
];

export function ClientTestimonialsSection() {
  const [entries, setEntries] =
    useState<ProjectTestimonialEntry[]>(FALLBACK_ENTRIES);

  useEffect(() => {
    fetch('/api/public/content')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.testimonials && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          setEntries(data.testimonials);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="max-w-[900px] mx-auto text-center">
          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            Projects Built With Our Clients
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.48,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 max-w-[780px] mx-auto text-[16px] sm:text-[18px] lg:text-[19px] font-normal leading-[1.6] text-[#666666]"
          >
            A look at digital platforms, e-commerce storefronts and web
            applications built in collaboration with organizations and founders.
          </motion.p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {entries.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white border border-[#E5E5E5] hover:border-[#CCCCCC] hover:shadow-[0_10px_30px_rgba(23,23,23,0.06)] rounded-[20px] p-7 flex flex-col justify-between transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-block w-7 h-[3px] bg-[#E32636]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#888888]">
                    {item.approval_status === 'approved'
                      ? 'Client Approved'
                      : 'Project Summary'}
                  </span>
                </div>

                <h3 className="text-[17px] font-semibold text-[#171717] leading-[1.35]">
                  {item.project_title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#555555]">
                  {item.draft_summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0F0F0] flex items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-semibold text-[#171717]">
                    {item.client_name}
                  </p>
                  <p className="text-[13px] text-[#666666]">{item.company}</p>
                </div>

                {item.website && (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${item.company}`}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#E32636] hover:text-[#C8192E]"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
