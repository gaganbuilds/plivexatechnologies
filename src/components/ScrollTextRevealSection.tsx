import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Container } from './ui/Container';

const REVEAL_PARAGRAPH =
  'Technology should move businesses forward. At Plivexa, we engineer intelligent digital solutions that turn complex challenges into meaningful opportunities. From custom software and scalable platforms to artificial intelligence and intelligent automation, we help businesses innovate, adapt and build what comes next.';

const WORDS = REVEAL_PARAGRAPH.split(' ');

interface RevealWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function RevealWord({ word, index, total, progress }: RevealWordProps) {
  const step = 1 / total;
  const start = index * step;
  const end = Math.min(1, start + step * 1.8);
  const color = useTransform(progress, [start, end], ['#B8B8B8', '#171717']);

  return <motion.span style={{ color }}>{word}</motion.span>;
}

export function ScrollTextRevealSection() {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.82', 'end 0.42'],
  });

  return (
    <section
      id="philosophy"
      aria-label="Plivexa Technologies Engineering Philosophy"
      className="w-full bg-white py-14 md:py-20 lg:py-24 xl:py-28 border-b border-[#E5E5E5]"
    >
      <Container>
        <p
          ref={paragraphRef}
          className="max-w-[1260px] mx-auto text-center text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] xl:text-[50px] font-normal leading-[1.32] tracking-[-0.015em] text-[#171717]"
        >
          {prefersReduced
            ? REVEAL_PARAGRAPH
            : WORDS.map((word, index) => (
                <span key={`${index}-${word}`}>
                  <RevealWord
                    word={word}
                    index={index}
                    total={WORDS.length}
                    progress={scrollYProgress}
                  />
                  {index < WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
        </p>
      </Container>
    </section>
  );
}
