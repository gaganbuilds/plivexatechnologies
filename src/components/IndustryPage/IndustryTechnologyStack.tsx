import type { IndustrySolutionConfig } from '../../data/industrySolutions';
import { resolveTechLogo } from '../../data/techLogos';
import { Container } from '../ui/Container';

interface IndustryTechnologyStackProps {
  industry: IndustrySolutionConfig;
}

export function IndustryTechnologyStack({
  industry,
}: IndustryTechnologyStackProps) {
  return (
    <section
      aria-labelledby="industry-tech-heading"
      className="w-full bg-[#FBFBFB] py-10 md:py-12 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="text-center max-w-[700px] mx-auto">
          <h2
            id="industry-tech-heading"
            className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            Built with the right technology
          </h2>
        </div>

        <div className="mt-7 flex items-center lg:justify-center gap-3.5 overflow-x-auto no-scrollbar pb-1">
          {industry.technologies.map((tech) => {
            const logo = resolveTechLogo(tech);
            return (
              <div
                key={tech}
                className="shrink-0 flex items-center gap-2.5 px-4 py-2.5 bg-white border border-[#E5E5E5] rounded-[10px]"
              >
                <img
                  src={logo.src}
                  alt={logo.label}
                  loading="lazy"
                  className="w-6 h-6 object-contain shrink-0"
                />
                <span className="text-[13.5px] font-semibold text-[#171717] whitespace-nowrap">
                  {tech}
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
