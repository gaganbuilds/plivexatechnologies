import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Layers,
  Lightbulb,
  Workflow,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  COLLAGE_IMAGES,
  CORE_SERVICES,
  type ServiceIconKey,
} from '../data/coreServices';
import { Container } from './ui/Container';

function ServiceIcon({ type }: { type: ServiceIconKey }) {
  const className =
    'w-6 h-6 text-[#E32636] group-hover:scale-105 transition-transform duration-200';
  switch (type) {
    case 'brain':
      return <BrainCircuit className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function CoreServicesSection() {
  return (
    <section
      id="core-services"
      aria-labelledby="core-services-banner-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="max-w-[1100px] mx-auto">
          {/* Top 4-Image Collage (~75–85% content width, centered) */}
          <div className="grid grid-cols-2 sm:grid-cols-12 gap-3 sm:gap-4">
            {COLLAGE_IMAGES.map((img, index) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${img.spanClass} h-[150px] sm:h-[200px] lg:h-[240px] rounded-[12px] overflow-hidden bg-[#F7F7F7]`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            ))}
          </div>

          {/* Overlapping Red Gradient Content Banner */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.52,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 max-w-[920px] mx-auto -mt-6 sm:-mt-12 lg:-mt-16 rounded-[12px] px-6 py-6 sm:px-9 sm:py-7 lg:px-10 lg:py-8 shadow-[0_16px_38px_rgba(227,38,54,0.22)]"
            style={{
              background:
                'linear-gradient(110deg, #D71920 0%, #E32636 55%, #FF646B 100%)',
            }}
          >
            <h2
              id="core-services-banner-heading"
              className="text-[22px] sm:text-[26px] lg:text-[28px] font-semibold leading-[1.25] tracking-[-0.015em] text-white"
            >
              From intelligent ideas to business-ready solutions.
            </h2>
            <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.6] text-white/90 max-w-[760px]">
              We combine AI innovation, software engineering and business
              understanding to deliver technology that solves real problems and
              creates lasting value.
            </p>
          </motion.div>

          {/* Five Service Cards: 3 in First Row, 2 Wider in Second Row */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
            {CORE_SERVICES.map((service, index) => {
              const gridSpan =
                index < 3
                  ? 'lg:col-span-2'
                  : index === 3
                    ? 'lg:col-span-3'
                    : 'md:col-span-2 lg:col-span-3';

              return (
                <motion.a
                  key={service.id}
                  href={service.href}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`${gridSpan} group bg-white border border-[#E5E5E5] hover:border-[#E32636]/55 rounded-[14px] p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2`}
                >
                  <div>
                    {/* Top Row: Red Icon Left + ArrowUpRight Right */}
                    <div className="flex items-start justify-between gap-4">
                      <ServiceIcon type={service.icon} />
                      <ArrowUpRight
                        className="w-4 h-4 text-[#888888] group-hover:text-[#E32636] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 text-[18px] sm:text-[20px] font-semibold leading-[1.3] text-[#171717]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.55] text-[#666666] font-normal">
                      {service.description}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
