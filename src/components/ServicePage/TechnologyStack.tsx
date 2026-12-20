import type { ServiceConfig } from '../../data/services';
import { resolveTechLogo } from '../../data/techLogos';
import { Container } from '../ui/Container';

interface TechnologyStackProps {
  service: ServiceConfig;
}

export function TechnologyStack({ service }: TechnologyStackProps) {
  return (
    <section
      aria-labelledby="tools-we-use-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="max-w-[680px] mx-auto text-center">
          <h2
            id="tools-we-use-heading"
            className="text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            Tools We Use
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.6] text-[#666666]">
            Modern technologies and proven tools to build reliable, scalable
            solutions.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 max-w-[960px] mx-auto">
          {service.technologies.map((tech) => {
            const logo = resolveTechLogo(tech);
            return (
              <div
                key={tech}
                className="flex flex-col items-center justify-center w-[96px] sm:w-[108px] py-3.5 px-2.5 rounded-[10px] border border-[#E5E5E5] bg-white hover:border-[#E32636]/45 transition-colors"
              >
                <div className="w-10 h-10 flex items-center justify-center mb-2">
                  <img
                    src={logo.src}
                    alt={`${logo.label} logo`}
                    loading="lazy"
                    className="max-h-[34px] max-w-[34px] w-auto h-auto object-contain"
                  />
                </div>
                <span className="text-[12.5px] font-semibold text-[#171717] text-center leading-tight">
                  {logo.label}
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
