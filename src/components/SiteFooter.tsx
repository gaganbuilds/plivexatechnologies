import { ArrowRight, Globe } from 'lucide-react';
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
  FOOTER_TECH_COL_1,
  FOOTER_TECH_COL_2,
} from '../data/footerData';
import { Container } from './ui/Container';

export function SiteFooter() {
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

            <div className="mt-6">
              <a
                href="#contact"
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
