import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section
      aria-label="Hero"
      className="relative w-full bg-white overflow-hidden"
    >
      <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[560px] lg:min-h-[620px] flex flex-col lg:flex-row items-center justify-between py-12 sm:py-16 lg:py-10 gap-10 lg:gap-6">
        {/* Left: Hero Content (~55% on desktop) */}
        <div className="w-full lg:w-[55%] flex flex-col items-start justify-center z-10 lg:pr-8">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[34px] sm:text-[42px] md:text-[46px] lg:text-[50px] xl:text-[54px] leading-[1.15] tracking-[-0.015em] text-[#102747] font-normal"
          >
            <span className="block font-normal">Engineering Intelligent</span>
            <span className="block font-bold">Software &amp; AI Solutions</span>
            <span className="block font-normal">for a Smarter Future.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-6 text-[16px] sm:text-[17px] lg:text-[18px] leading-[1.6] text-[#3E4F69] max-w-[560px] font-normal"
          >
            Transforming ideas into powerful digital products through software engineering,
            artificial intelligence and intelligent automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-9"
          >
            <a
              href="/services"
              className="inline-flex items-center justify-center min-w-[190px] h-[54px] sm:h-[62px] px-8 rounded-full bg-[#FF5B0A] hover:bg-[#E84F05] text-white text-[15px] sm:text-[16px] font-bold tracking-[0.01em] transition-all duration-200 hover:shadow-[0_8px_24px_rgba(255,91,10,0.28)] hover:-translate-y-0.5 cursor-pointer"
            >
              Explore Our Services
            </a>
          </motion.div>
        </div>

        {/* Right: Hero Visual (~45% on desktop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="relative w-full lg:w-[45%] flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[580px] lg:max-w-none aspect-[4/3] overflow-hidden">
            {/* Subtle warm orange ambient glow near bottom-left of image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -left-8 w-64 h-64 rounded-full z-10"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 91, 10, 0.14) 0%, rgba(255, 91, 10, 0.04) 45%, rgba(255, 255, 255, 0) 75%)',
              }}
            />

            <img
              src="/assets/hero-innovator.jpg"
              alt="Plivexa Technologies AI and software engineering innovator"
              className="w-full h-full object-cover object-center"
            />

            {/* Left edge soft white blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-32 bg-gradient-to-r from-white via-white/55 to-transparent"
            />

            {/* Top & bottom subtle white blend to avoid hard rectangular boundary */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white/80 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
