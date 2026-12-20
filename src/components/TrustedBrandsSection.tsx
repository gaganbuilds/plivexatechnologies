import { motion } from 'framer-motion';
import { TRUSTED_BRAND_LOGOS } from '../data/brandLogos';
import { Container } from './ui/Container';

export function TrustedBrandsSection() {
  return (
    <section
      id="trusted-brands"
      aria-labelledby="trusted-brands-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        <motion.h2
          id="trusted-brands-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717] mb-10 sm:mb-12"
        >
          Trusted By Prominent Brands
        </motion.h2>

        {/* Responsive Bordered Logo Grid (2 cols mobile, 3 tablet, 4 lg, 6 xl) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="flex flex-wrap justify-center pl-px pt-px"
        >
          {TRUSTED_BRAND_LOGOS.map((brand) => (
            <div
              key={brand.id}
              className="group w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 -ml-px -mt-px bg-white border border-[#E2E2E2] h-[120px] sm:h-[132px] lg:h-[140px] p-5 sm:p-6 flex items-center justify-center"
            >
              <img
                src={brand.logoSrc}
                alt={brand.alt}
                loading="lazy"
                className={`w-auto h-auto object-contain grayscale opacity-80 md:opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300 ease-out ${brand.sizeClass}`}
              />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
