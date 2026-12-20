import type { IndustrySolutionConfig } from '../../data/industrySolutions';
import { Container } from '../ui/Container';
import { IndustryIcon } from './IndustryIcon';

interface IndustrySolutionsProps {
  industry: IndustrySolutionConfig;
}

export function IndustrySolutions({ industry }: IndustrySolutionsProps) {
  return (
    <section
      id="industry-solutions"
      aria-labelledby="industry-solutions-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div>
          <span
            className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
            aria-hidden="true"
          />
          <h2
            id="industry-solutions-heading"
            className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            {industry.solutions.heading}
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {industry.solutions.items.map((item) => (
            <article
              key={item.title}
              className="bg-[#FBFBFB] border border-[#E5E5E5] rounded-[12px] p-5 flex items-start gap-3.5 hover:border-[#E32636]/35 hover:bg-white transition-colors duration-200"
            >
              <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-[#E32636]/[0.08]">
                <IndustryIcon type={item.icon} />
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-[#171717] leading-[1.3]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#666666]">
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
