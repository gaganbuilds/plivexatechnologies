import { ArrowRight } from 'lucide-react';
import type { IndustrySolutionConfig } from '../../data/industrySolutions';
import { Container } from '../ui/Container';

interface IndustryApproachProps {
  industry: IndustrySolutionConfig;
}

export function IndustryApproach({ industry }: IndustryApproachProps) {
  return (
    <section
      aria-labelledby="industry-approach-heading"
      className="w-full bg-white py-10 md:py-12 border-b border-[#E5E5E5]"
    >
      <Container>
        <div>
          <span
            className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
            aria-hidden="true"
          />
          <h2
            id="industry-approach-heading"
            className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            A clear path from idea to impact
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industry.approach.map((step, idx) => (
            <div
              key={step.step}
              className="relative flex items-start gap-3.5 bg-[#FBFBFB] border border-[#E5E5E5] rounded-[12px] p-5"
            >
              <span className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E32636] text-white text-[13px] font-semibold">
                {idx + 1}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[16px] font-semibold text-[#171717]">
                    {step.title}
                  </h3>
                  {idx < industry.approach.length - 1 && (
                    <ArrowRight
                      className="hidden lg:block w-4 h-4 text-[#CCCCCC] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#666666]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
