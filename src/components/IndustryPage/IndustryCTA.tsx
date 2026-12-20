import { ArrowRight } from 'lucide-react';
import type { IndustrySolutionConfig } from '../../data/industrySolutions';
import { Container } from '../ui/Container';

interface IndustryCTAProps {
  industry: IndustrySolutionConfig;
}

export function IndustryCTA({ industry }: IndustryCTAProps) {
  return (
    <section
      aria-labelledby="industry-final-cta-heading"
      className="w-full bg-white pb-10 md:pb-12 pt-2"
    >
      <Container>
        <div
          className="relative rounded-[16px] overflow-hidden px-7 sm:px-12 py-9 sm:py-11 flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{
            background:
              'linear-gradient(115deg, #0D0D0F 0%, #171717 58%, #3B0D12 100%)',
          }}
        >
          {/* Subtle Red Ambient Light Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 rounded-full opacity-35"
            style={{
              background:
                'radial-gradient(circle, #E32636 0%, rgba(227,38,54,0) 70%)',
            }}
          />

          <div className="relative z-10 max-w-[640px]">
            <h2
              id="industry-final-cta-heading"
              className="text-[24px] sm:text-[30px] lg:text-[34px] font-semibold leading-[1.2] text-white"
            >
              {industry.cta.headline}
            </h2>
            <p className="mt-2 text-[14.5px] sm:text-[15.5px] text-[#CCCCCC] leading-[1.6]">
              {industry.cta.description}
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <a
              href="tel:+919980024685"
              aria-label="Call Plivexa Technologies at +91 9980024685"
              className="group inline-flex items-center gap-2 px-6 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer"
            >
              <span>Talk to our team</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
