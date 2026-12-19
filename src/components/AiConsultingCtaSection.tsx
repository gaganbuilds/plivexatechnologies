import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PrimaryButton } from './ui/Button';

export function AiConsultingCtaSection() {
  return (
    <section
      id="contact"
      aria-labelledby="ai-consulting-cta-heading"
      className="relative w-full bg-white overflow-hidden"
    >
      <div className="w-full flex flex-col lg:flex-row items-stretch">
        {/* Left Column (~47%): Heading, Supporting Copy & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[47%] flex items-center py-8 sm:py-10 lg:py-12 px-[7vw] lg:pl-[7vw] lg:pr-10 z-10"
        >
          <div className="w-full max-w-[520px]">
            <h2
              id="ai-consulting-cta-heading"
              className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
            >
              Ready to make AI work for your business?
            </h2>

            <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#666666] font-normal">
              From identifying the right AI opportunities to designing intelligent
              solutions, we help businesses navigate AI adoption with clarity and
              confidence. Let&apos;s explore how artificial intelligence can improve
              your operations, enhance experiences and create new opportunities for
              growth.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <PrimaryButton
                href="mailto:contact@plivexatechnologies.com?subject=AI%20Consulting%20Enquiry"
                className="px-6 h-[44px] text-[14.5px] w-full sm:w-auto"
              >
                Talk to Our AI Consultants
              </PrimaryButton>

              <a
                href="#capabilities"
                className="group inline-flex items-center justify-center sm:justify-start gap-2 text-[14.5px] font-semibold text-[#171717] hover:text-[#E32636] transition-colors duration-200 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[4px]"
              >
                <span>Explore Our AI Capabilities</span>
                <ArrowRight
                  className="w-4 h-4 text-[#E32636] group-hover:translate-x-0.5 transition-transform duration-200"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column (~53%): Corporate AI Consulting Photography */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          className="relative w-full lg:w-[53%] min-h-[210px] sm:min-h-[250px] lg:min-h-[310px] lg:max-h-[340px]"
        >
          <img
            src="/assets/plivexa-ai-consulting.webp"
            alt="Plivexa Technologies consultants collaborating around a laptop in a modern office"
            className="w-full h-full object-cover object-center"
          />

          {/* Desktop left-edge feather into #FFFFFF background */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-32 xl:w-44 bg-gradient-to-r from-white via-white/65 to-transparent"
          />

          {/* Mobile top-edge feather into #FFFFFF background */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
