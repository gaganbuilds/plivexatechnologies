import type { TechnologyConfig } from '../../data/technologies';
import { Container } from '../ui/Container';
import { TechnologyIcon } from './TechnologyIcon';

interface TechnologyOverviewProps {
  tech: TechnologyConfig;
}

export function TechnologyOverview({ tech }: TechnologyOverviewProps) {
  return (
    <section
      aria-labelledby="technology-overview-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Overview */}
          <div className="lg:col-span-5">
            <span
              className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
              aria-hidden="true"
            />
            <h2
              id="technology-overview-heading"
              className="text-[26px] sm:text-[32px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
            >
              {tech.overview.heading}
            </h2>
            <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#666666]">
              {tech.overview.description}
            </p>
          </div>

          {/* Right 4 Capability Cards (2x2 Grid) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tech.overview.capabilities.map((cap) => (
                <article
                  key={cap.title}
                  className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 flex items-start gap-3.5 hover:border-[#E32636]/35 transition-colors duration-200"
                >
                  <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#E32636]/[0.08] mt-0.5">
                    <TechnologyIcon type={cap.icon} className="w-4 h-4 text-[#E32636]" />
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-semibold text-[#171717] leading-[1.3]">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#666666]">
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
