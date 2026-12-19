import { useEffect, useRef, useState } from 'react';
import { BrainCircuit, Star, Users } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';

interface StatBlockData {
  id: string;
  value: number;
  suffix: string;
  labelPrimary: string;
  labelSecondary: string;
  icon: 'brain' | 'users' | 'star';
  hasDecoration?: boolean;
}

const STATS_DATA: StatBlockData[] = [
  {
    id: 'projects-delivered',
    value: 30,
    suffix: '+',
    labelPrimary: 'Projects delivered',
    labelSecondary: 'Across software and AI engineering',
    icon: 'brain',
    hasDecoration: true,
  },
  {
    id: 'technology-experts',
    value: 20,
    suffix: '+',
    labelPrimary: 'Technology experts',
    labelSecondary: 'Driving engineering innovation',
    icon: 'users',
  },
  {
    id: 'years-expertise',
    value: 3,
    suffix: '+',
    labelPrimary: 'Years of expertise',
    labelSecondary: 'Building technology solutions',
    icon: 'star',
  },
];

function AnimatedCount({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (prefersReduced || !isInView) return;

    let frameId = 0;
    const duration = 1000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, prefersReduced]);

  const shownValue = prefersReduced ? value : displayValue;

  return (
    <span ref={ref} className="tabular-nums">
      {shownValue}
      {suffix}
    </span>
  );
}

function StatIcon({ type }: { type: StatBlockData['icon'] }) {
  const className = 'w-10 h-10 sm:w-11 sm:h-11 text-[#171717]';
  switch (type) {
    case 'brain':
      return <BrainCircuit className={className} strokeWidth={1.2} aria-hidden="true" />;
    case 'users':
      return <Users className={className} strokeWidth={1.2} aria-hidden="true" />;
    case 'star':
      return <Star className={className} strokeWidth={1.2} aria-hidden="true" />;
  }
}

function FoldedGeometricAccent() {
  return (
    <div
      aria-hidden="true"
      className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-[160px] lg:w-[190px] xl:w-[210px] overflow-hidden"
    >
      {/* Top & bottom 3D folded chevron prisms along right edge */}
      <svg
        viewBox="0 0 210 390"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMaxYMid slice"
        className="w-full h-full"
      >
        {/* Upper folded prism */}
        <polygon points="210,0 130,68 130,138 210,195" fill="#171717" />
        <polygon points="210,0 165,68 210,195" fill="#0D0D0D" />
        <polygon points="130,138 165,68 210,195" fill="#2B2B2B" />

        {/* Lower folded prism */}
        <polygon points="210,195 130,252 130,322 210,390" fill="#171717" />
        <polygon points="210,195 165,322 210,390" fill="#0D0D0D" />
        <polygon points="130,252 165,322 210,195" fill="#2B2B2B" />
      </svg>

      {/* Small glossy brand red sphere */}
      <div
        className="absolute top-1/2 -translate-y-1/2 right-[96px] lg:right-[112px] xl:right-[126px] w-8 h-8 lg:w-9 lg:h-9 rounded-full shadow-[0_8px_18px_rgba(23,23,23,0.25)]"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #FF6B78 0%, #E32636 45%, #8F111E 95%)',
        }}
      />
    </div>
  );
}

export function StatisticsSection() {
  return (
    <section
      id="statistics"
      aria-label="Plivexa Technologies Impact & Engineering Scale"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        {/* Introductory Sentence */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mx-auto max-w-[1000px] text-[16px] sm:text-[18px] leading-[1.65] font-normal text-[#666666] mb-10 sm:mb-12"
        >
          We combine software engineering, artificial intelligence and product
          innovation to build intelligent solutions that businesses can deploy,
          operate and scale.
        </motion.p>

        {/* Asymmetrical 3-Block Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] gap-4 sm:gap-5 xl:gap-6">
          {STATS_DATA.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative overflow-hidden bg-[#F7F7F7] border border-[#E5E5E5] rounded-[8px] p-7 sm:p-9 xl:p-11 flex flex-col justify-between min-h-[200px] md:min-h-[280px] lg:min-h-[360px] xl:min-h-[385px] ${
                index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {stat.hasDecoration && <FoldedGeometricAccent />}

              {/* Top: Thin Line Icon */}
              <div className="relative z-10">
                <StatIcon type={stat.icon} />
              </div>

              {/* Bottom: Oversized Number & Supporting Labels */}
              <div className="relative z-10 mt-8 sm:mt-12">
                <div className="text-[66px] sm:text-[84px] md:text-[92px] lg:text-[106px] xl:text-[124px] font-normal leading-[0.95] tracking-[-0.03em] text-[#171717]">
                  <AnimatedCount value={stat.value} suffix={stat.suffix} />
                </div>

                <div className="mt-4 sm:mt-5">
                  <p className="text-[16px] sm:text-[18px] font-semibold text-[#171717] leading-[1.4]">
                    {stat.labelPrimary}
                  </p>
                  <p className="text-[14px] font-normal text-[#666666] leading-[1.5] mt-0.5">
                    {stat.labelSecondary}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
