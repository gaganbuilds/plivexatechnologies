import { ArrowRight, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ServiceConfig } from '../../data/services';
import { navigateTo } from '../../utils/navigation';
import { Container } from '../ui/Container';

interface ServiceHeroProps {
  service: ServiceConfig;
}

function renderHighlightedHeadline(headline: string, highlightWord: string) {
  if (!highlightWord || !headline.includes(highlightWord)) {
    return headline;
  }
  const idx = headline.indexOf(highlightWord);
  const before = headline.slice(0, idx);
  const after = headline.slice(idx + highlightWord.length);
  return (
    <>
      {before}
      <span className="text-[#E32636]">{highlightWord}</span>
      {after}
    </>
  );
}

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section
      aria-labelledby="service-hero-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5] overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Badge, Headline, Description & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-[#E5E5E5] text-[12px] font-medium text-[#171717] mb-5">
              <Code2 className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
              <span>{service.category}</span>
            </div>

            <h1
              id="service-hero-heading"
              className="text-[34px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#171717]"
            >
              {renderHighlightedHeadline(
                service.hero.headline,
                service.hero.highlightWord
              )}
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#666666] max-w-[540px]">
              {service.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#service-enquiry"
                className="group inline-flex items-center gap-2 px-6 h-[46px] rounded-full bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
              >
                <span>Get a Quote</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/#portfolio');
                }}
                className="inline-flex items-center justify-center px-6 h-[46px] rounded-full bg-white border border-[#E5E5E5] hover:border-[#171717] text-[#171717] text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
              >
                Explore Our Work
              </a>
            </div>
          </motion.div>

          {/* Right: Large Service-Specific Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-[16px] overflow-hidden aspect-[16/10] bg-[#F7F7F7] border border-[#E5E5E5] shadow-[0_12px_36px_rgba(23,23,23,0.06)]">
              <img
                src={service.hero.image}
                alt={service.hero.imageAlt}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
