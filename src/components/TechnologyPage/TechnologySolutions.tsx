import type { TechnologyConfig } from '../../data/technologies';
import { Container } from '../ui/Container';
import { TechnologyIcon } from './TechnologyIcon';

interface TechnologySolutionsProps {
  tech: TechnologyConfig;
}

export function TechnologySolutions({ tech }: TechnologySolutionsProps) {
  return (
    <section
      id="technology-solutions"
      aria-labelledby="technology-solutions-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="max-w-[760px]">
          <span
            className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
            aria-hidden="true"
          />
          <h2
            id="technology-solutions-heading"
            className="text-[26px] sm:text-[32px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            {tech.solutions.heading}
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#666666]">
            {tech.solutions.subtitle}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 sm:gap-4">
          {tech.solutions.items.map((item) => (
            <article
              key={item.title}
              className="bg-[#FBFBFB] border border-[#E5E5E5] rounded-[12px] p-5 flex flex-col justify-between hover:border-[#E32636]/35 hover:bg-white transition-colors duration-200"
            >
              <div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#E32636]/[0.08] mb-3.5">
                  <TechnologyIcon type={item.icon} />
                </span>
                <h3 className="text-[15px] font-semibold text-[#171717] leading-[1.3]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.55] text-[#666666]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
