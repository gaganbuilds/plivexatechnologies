import type { IndustrySolutionConfig } from '../../data/industrySolutions';
import { Container } from '../ui/Container';
import { IndustryIcon } from './IndustryIcon';

interface IndustryBenefitsProps {
  industry: IndustrySolutionConfig;
}

export function IndustryBenefits({ industry }: IndustryBenefitsProps) {
  return (
    <section
      aria-labelledby="industry-helps-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Image */}
          <div className="lg:col-span-6">
            <div className="rounded-[16px] overflow-hidden border border-[#E5E5E5] bg-[#F7F7F7] shadow-[0_10px_30px_rgba(23,23,23,0.05)]">
              <img
                src={industry.howPlivexaHelps.image}
                alt={industry.howPlivexaHelps.imageAlt}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover object-center"
              />
            </div>
          </div>

          {/* Right Heading, Description & 4 Capability Cards */}
          <div className="lg:col-span-6">
            <span
              className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
              aria-hidden="true"
            />
            <h2
              id="industry-helps-heading"
              className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
            >
              {industry.howPlivexaHelps.heading}
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-[#666666]">
              {industry.howPlivexaHelps.description}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {industry.howPlivexaHelps.capabilities.map((cap) => (
                <article
                  key={cap.title}
                  className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 flex items-start gap-3 hover:border-[#E32636]/35 transition-colors duration-200"
                >
                  <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#E32636]/[0.08] mt-0.5">
                    <IndustryIcon type={cap.icon} className="w-4 h-4 text-[#E32636]" />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-semibold text-[#171717] leading-[1.3]">
                      {cap.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.5] text-[#666666]">
                      {cap.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
