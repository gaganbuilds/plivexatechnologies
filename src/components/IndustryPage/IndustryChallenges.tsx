import type { IndustrySolutionConfig } from '../../data/industrySolutions';
import { Container } from '../ui/Container';
import { IndustryIcon } from './IndustryIcon';

interface IndustryChallengesProps {
  industry: IndustrySolutionConfig;
}

export function IndustryChallenges({ industry }: IndustryChallengesProps) {
  return (
    <section
      aria-labelledby="industry-challenges-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-4">
            <span
              className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
              aria-hidden="true"
            />
            <h2
              id="industry-challenges-heading"
              className="text-[24px] sm:text-[28px] lg:text-[30px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
            >
              {industry.challengesSection.heading}
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#666666]">
              {industry.challengesSection.description}
            </p>
          </div>

          {/* Right 4 Challenge Cards */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {industry.challengesSection.items.map((item) => (
                <article
                  key={item.title}
                  className="bg-[#FBFBFB] border border-[#E5E5E5] rounded-[12px] p-5 flex flex-col justify-between hover:border-[#E32636]/35 transition-colors duration-200"
                >
                  <div>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#E32636]/[0.08] mb-3.5">
                      <IndustryIcon type={item.icon} />
                    </span>
                    <h3 className="text-[15.5px] font-semibold text-[#171717] leading-[1.3]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#666666]">
                      {item.description}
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
