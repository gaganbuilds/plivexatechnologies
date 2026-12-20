import { ArrowRight } from 'lucide-react';
import type { TechnologyConfig } from '../../data/technologies';
import { Container } from '../ui/Container';

interface TechnologyHeroProps {
  tech: TechnologyConfig;
}

export function TechnologyHero({ tech }: TechnologyHeroProps) {
  return (
    <section
      aria-labelledby="technology-hero-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5] overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E32636]/[0.07] border border-[#E32636]/20 mb-4">
              <span className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#E32636]">
                {tech.category} / {tech.name}
              </span>
            </div>

            <h1
              id="technology-hero-heading"
              className="text-[32px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#171717]"
            >
              {tech.hero.heading}
            </h1>

            <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.6] text-[#666666] max-w-[520px]">
              {tech.hero.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#technology-enquiry"
                className="group inline-flex items-center gap-2 px-6 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#technology-solutions"
                className="group inline-flex items-center gap-2 px-6 h-[46px] rounded-[8px] bg-white border border-[#E32636]/35 hover:border-[#E32636] text-[#171717] text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer"
              >
                <span>Explore Solutions</span>
                <ArrowRight
                  className="w-4 h-4 text-[#E32636] group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Real Technology Photo */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[18px] overflow-hidden bg-[#F7F7F7] border border-[#E5E5E5] shadow-[0_14px_40px_rgba(23,23,23,0.06)]">
              <img
                src={tech.hero.image}
                alt={tech.hero.imageAlt}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallbackApplied) {
                    img.dataset.fallbackApplied = '1';
                    img.src = tech.hero.fallbackImage;
                  }
                }}
                className="w-full aspect-[16/10] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
