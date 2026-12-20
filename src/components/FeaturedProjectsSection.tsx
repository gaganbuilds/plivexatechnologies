import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PORTFOLIO_PROJECTS } from '../data/portfolioProjects';
import { navigateTo } from '../utils/navigation';
import { Container } from './ui/Container';

export function FeaturedProjectsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const scrollStartLeftRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft < maxScroll - 4);

    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth + 20 : clientWidth;
    if (cardWidth > 0) {
      const idx = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(PORTFOLIO_PROJECTS.length - 1, Math.max(0, idx)));
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;

    const firstCard = el.firstElementChild as HTMLElement | null;
    const stepWidth = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollBy({
      left: direction === 'next' ? stepWidth : -stepWidth,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    setIsDragging(true);
    dragStartXRef.current = e.pageX - el.offsetLeft;
    scrollStartLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!isDraggingRef.current || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragStartXRef.current;
    if (Math.abs(walk) > 5) {
      hasDraggedRef.current = true;
    }
    el.scrollLeft = scrollStartLeftRef.current - walk;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasDraggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasDraggedRef.current = false;
    }
  };

  const formattedCurrent = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(PORTFOLIO_PROJECTS.length).padStart(2, '0');
  const progressPercent = ((currentIndex + 1) / PORTFOLIO_PROJECTS.length) * 100;

  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5] overflow-hidden scroll-mt-[80px]"
    >
      {/* Top Header Row */}
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2
              id="featured-projects-heading"
              className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
            >
              Projects we&apos;ve delivered
            </h2>
            <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#666666] max-w-[600px]">
              A selection of digital products, intelligent systems and technology
              solutions built to solve real business challenges.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <a
              href="#case-studies"
              className="group inline-flex items-center gap-3 px-7 h-[48px] rounded-full bg-[#171717] hover:bg-[#E32636] text-white text-[13.5px] font-bold tracking-[0.06em] uppercase transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
            >
              <span>EXPLORE OUR PORTFOLIO</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </Container>

      {/* Horizontal Portfolio Slider inside 86% Container (7% margin on both sides) */}
      <Container>
        <div
          ref={scrollRef}
          role="region"
          aria-label="Featured technology projects slider"
          tabIndex={0}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollByStep('next');
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollByStep('prev');
            }
          }}
          className={`flex flex-row gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {PORTFOLIO_PROJECTS.map((project, index) => {
            const caseStudyPath = `/portfolio/${project.slug}`;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative snap-start shrink-0 w-[78vw] sm:w-[300px] lg:w-[340px] xl:w-[360px] h-[400px] sm:h-[420px] lg:h-[440px] rounded-[20px] overflow-hidden flex flex-col justify-between p-4 sm:p-5"
              >
                {/* Full-Bleed Background Image */}
                <img
                  src={project.featuredImage}
                  alt={project.imageAlt}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Dark Overlay for Readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/70 group-hover:from-black/50 group-hover:to-black/75 transition-colors duration-300"
                />

                {/* Top-Left Category Badge */}
                <div className="relative z-10">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/35 border border-white/60 text-white text-[10.5px] font-semibold tracking-[0.08em] uppercase">
                    {project.category}
                  </span>
                </div>

                {/* Bottom Floating Dark Translucent Information Panel */}
                <div className="relative z-10 bg-[#202124]/88 backdrop-blur-md border border-white/12 group-hover:bg-[#202124]/95 group-hover:border-white/25 rounded-[14px] p-4 sm:p-5 transition-all duration-200">
                  <div>
                    <span className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-white/65">
                      Plivexa Concept
                    </span>
                    <h3 className="mt-1 text-[17px] sm:text-[18px] font-semibold leading-[1.3] text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#CCCCCC]">
                    {project.shortDescription}
                  </p>

                  {/* Card Actions: READ CASE STUDY + Optional SEE LIVE PROJECT */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <a
                      href={caseStudyPath}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                          return;
                        }
                        e.preventDefault();
                        navigateTo(caseStudyPath);
                      }}
                      className="inline-flex items-center justify-center px-3.5 h-[34px] rounded-[6px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[11.5px] font-semibold uppercase tracking-[0.04em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      READ CASE STUDY
                    </a>

                    {project.liveUrl && project.liveUrl.trim().length > 0 && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 h-[34px] rounded-[6px] bg-white hover:bg-[#F7F7F7] text-[#171717] text-[11.5px] font-semibold uppercase tracking-[0.04em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
                      >
                        <span>SEE LIVE PROJECT</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>

      {/* Slider Controls & Progress Indicator */}
      <Container>
        <div className="mt-7 flex items-center justify-between sm:justify-end gap-5">
          <div className="flex items-center gap-3">
            <span
              aria-live="polite"
              className="text-[13px] font-semibold tabular-nums text-[#171717]"
            >
              {formattedCurrent}{' '}
              <span className="text-[#888888] font-normal">/ {formattedTotal}</span>
            </span>
            <div
              aria-hidden="true"
              className="w-20 sm:w-28 h-[2px] bg-[#E5E5E5] overflow-hidden"
            >
              <div
                className="h-full bg-[#E32636] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByStep('prev')}
              disabled={!canScrollPrev}
              aria-label="Previous projects"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E5E5] bg-white text-[#171717] hover:border-[#E32636] hover:bg-[#E32636] hover:text-white disabled:opacity-35 disabled:hover:border-[#E5E5E5] disabled:hover:bg-white disabled:hover:text-[#171717] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep('next')}
              disabled={!canScrollNext}
              aria-label="Next projects"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E5E5] bg-white text-[#171717] hover:border-[#E32636] hover:bg-[#E32636] hover:text-white disabled:opacity-35 disabled:hover:border-[#E5E5E5] disabled:hover:bg-white disabled:hover:text-[#171717] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
