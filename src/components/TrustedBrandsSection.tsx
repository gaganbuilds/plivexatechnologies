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

        {/* Continuous 6x2 (desktop) / 3x4 (tablet) / 2x6 (mobile) Logo Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-[#E2E2E2]"
        >
          {TRUSTED_BRAND_LOGOS.map((brand) => (
            <div
              key={brand.id}
              className="group bg-white border-r border-b border-[#E2E2E2] h-[120px] sm:h-[132px] lg:h-[140px] p-5 sm:p-6 flex items-center justify-center"
            >
              {brand.logoSrc ? (
                <img
                  src={brand.logoSrc}
                  alt={brand.alt}
                  loading="lazy"
                  className={`w-auto h-auto object-contain grayscale contrast-125 opacity-80 group-hover:opacity-100 transition-opacity duration-200 ${
                    brand.sizeClass ?? 'max-h-[52px] max-w-[140px]'
                  }`}
                />
              ) : (
                <span className="text-center text-[15px] sm:text-[16px] lg:text-[17px] font-semibold tracking-[-0.015em] text-[#171717]/80 group-hover:text-[#171717] transition-colors duration-200 leading-tight select-none">
                  {brand.name}
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
