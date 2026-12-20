import { ArrowUpRight } from 'lucide-react';
import type { TechnologyConfig } from '../../data/technologies';
import { navigateTo } from '../../utils/navigation';
import { Container } from '../ui/Container';

interface TechnologyUseCasesProps {
  tech: TechnologyConfig;
}

export function TechnologyUseCases({ tech }: TechnologyUseCasesProps) {
  return (
    <section
      aria-labelledby="technology-usecases-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div>
          <span
            className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
            aria-hidden="true"
          />
          <h2
            id="technology-usecases-heading"
            className="text-[26px] sm:text-[32px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            {tech.useCases.heading}
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          {tech.useCases.items.map((uc) => (
            <article
              key={uc.title}
              className="group bg-white border border-[#E5E5E5] rounded-[14px] overflow-hidden flex flex-col justify-between hover:border-[#E32636]/35 hover:shadow-[0_10px_28px_rgba(23,23,23,0.05)] transition-all duration-200"
            >
              <div>
                <div className="aspect-[16/10] w-full bg-[#F7F7F7] overflow-hidden border-b border-[#E5E5E5]">
                  <img
                    src={uc.image}
                    alt={uc.imageAlt}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = '1';
                        img.src = uc.fallbackImage;
                      }
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[17px] font-semibold text-[#171717] leading-[1.3]">
                    {uc.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#666666]">
                    {uc.description}
                  </p>
                </div>
              </div>

              {uc.href && (
                <div className="px-5 pb-5">
                  <a
                    href={uc.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(uc.href!);
                    }}
                    className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#E32636] hover:text-[#C8192E] transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
