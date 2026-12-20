import { useEffect, useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
  FOOTER_TECH_COL_1,
  FOOTER_TECH_COL_2,
} from '../data/footerData';
import { Container } from './ui/Container';

interface SocialLinkItem {
  id: number;
  platform: string;
  label: string;
  url: string;
}

function SocialBrandIcon({ platform }: { platform: string }) {
  const cls = 'w-4 h-4';
  switch (platform) {
    case 'linkedin':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
        </svg>
      );
    case 'github':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      );
    default:
      return null;
  }
}

export function SiteFooter() {
  const [socials, setSocials] = useState<SocialLinkItem[]>([]);

  useEffect(() => {
    fetch('/api/public/content')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.socials && Array.isArray(data.socials)) {
          setSocials(data.socials);
        }
      })
      .catch(() => {});
  }, []);
  return (
    <footer
      aria-label="Plivexa Technologies Footer"
      className="w-full bg-white border-t border-[#E5E5E5] text-[#171717]"
    >
      <Container>
        {/* Top 4-Column Section */}
        <div className="py-12 md:py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-y-0">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 lg:pr-8 pb-8 lg:pb-0 border-b md:border-b-0 lg:border-r border-[#E5E5E5] flex flex-col justify-between">
            <div>
              <a
                href="/#top"
                aria-label="Plivexa Technologies Home"
                className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px]"
              >
                <img
                  src="/assets/plivexa-logo.png"
                  alt="Plivexa Technologies"
                  className="h-[36px] sm:h-[42px] w-auto object-contain"
                />
              </a>

              <p className="mt-4 text-[14px] font-medium text-[#171717]">
                Engineering Intelligence. Building What&apos;s Next.
              </p>

              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#666666] max-w-[320px]">
                We help businesses transform ideas into intelligent digital
                products through AI, software engineering and technology
                innovation.
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {socials.length > 0 && (
                <div className="flex items-center gap-2.5" aria-label="Social Media Links">
                  {socials.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E5E5E5] bg-white text-[#555555] hover:border-[#E32636] hover:text-[#E32636] transition-colors"
                    >
                      <SocialBrandIcon platform={s.platform} />
                    </a>
                  ))}
                </div>
              )}

              <a
                href="/#contact"
                className="group inline-flex items-center gap-2.5 px-6 h-[44px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div className="lg:col-span-3 lg:px-8 pb-8 lg:pb-0 border-b md:border-b-0 lg:border-r border-[#E5E5E5]">
            <h2 className="text-[16px] font-semibold text-[#171717] mb-5">
              Our Services
            </h2>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14px] font-normal text-[#666666] hover:text-[#E32636] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Technologies (2-column subgrid) */}
          <div className="lg:col-span-3 lg:px-8 pb-8 lg:pb-0 border-b md:border-b-0 lg:border-r border-[#E5E5E5]">
            <h2 className="text-[16px] font-semibold text-[#171717] mb-5">
              Technologies
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              <ul className="space-y-3">
                {FOOTER_TECH_COL_1.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[14px] font-normal text-[#666666] hover:text-[#E32636] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {FOOTER_TECH_COL_2.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[14px] font-normal text-[#666666] hover:text-[#E32636] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div className="lg:col-span-2 lg:pl-8">
            <h2 className="text-[16px] font-semibold text-[#171717] mb-5">
              Quick Links
            </h2>
            <ul className="space-y-3">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[14px] font-normal text-[#666666] hover:text-[#E32636] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#E5E5E5] py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          {/* Left: Copyright */}
          <div>
            <p className="text-[12px] font-medium text-[#888888] mb-1">
              Copyright
            </p>
            <p className="text-[13.5px] text-[#666666]">
              &copy; 2026 Plivexa Technologies. All rights reserved.
            </p>
          </div>

          {/* Middle: Legal */}
          <div>
            <p className="text-[12px] font-medium text-[#888888] mb-1">
              Legal
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13.5px] text-[#666666]">
              <a
                href="mailto:contact@plivexatechnologies.com?subject=Privacy%20%26%20Legal%20Enquiry"
                className="hover:text-[#E32636] transition-colors duration-200"
              >
                Privacy &amp; Compliance Enquiries
              </a>
            </div>
          </div>

          {/* Right: Location / Region */}
          <div>
            <p className="text-[12px] font-medium text-[#888888] mb-1">
              Region
            </p>
            <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[#171717] font-medium">
              <Globe className="w-4 h-4 text-[#666666]" aria-hidden="true" />
              <span>Global</span>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
