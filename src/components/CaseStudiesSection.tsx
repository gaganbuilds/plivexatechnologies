import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';
import { CaseStudyCard } from './CaseStudyCard';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';

export function CaseStudiesSection() {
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

    // Estimate active card index based on first child width
    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth : clientWidth;
    if (cardWidth > 0) {
      const idx = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(CASE_STUDIES.length - 1, Math.max(0, idx)));
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByDirection = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;

    const firstCard = el.firstElementChild as HTMLElement | null;
    const stepWidth = firstCard ? firstCard.offsetWidth : el.clientWidth;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollBy({
      left: direction === 'next' ? stepWidth : -stepWidth,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  // Mouse drag-to-scroll support for desktop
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
  const formattedTotal = String(CASE_STUDIES.length).padStart(2, '0');
  const progressPercent = ((currentIndex + 1) / CASE_STUDIES.length) * 100;

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        {/* Section Header + Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14 xl:mb-16">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Discover the technology we engineer"
            id="case-studies-heading"
          />

          {/* Carousel Controls & Subtle Progress Indicator */}
          <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
            <div className="flex items-center gap-3">
              <span
                aria-live="polite"
                className="text-[13.5px] font-semibold tabular-nums text-[#171717] tracking-[0.04em]"
              >
                {formattedCurrent}{' '}
                <span className="text-[#999999] font-normal">/ {formattedTotal}</span>
              </span>
              <div
                aria-hidden="true"
                className="w-16 sm:w-20 h-[2px] bg-[#E5E5E5] overflow-hidden"
              >
                <div
                  className="h-full bg-[#E32636] transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByDirection('prev')}
                disabled={!canScrollPrev}
                aria-label="Previous case studies"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#E5E5E5] bg-white text-[#171717] hover:text-[#E32636] hover:border-[#E32636] disabled:opacity-35 disabled:hover:text-[#171717] disabled:hover:border-[#E5E5E5] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection('next')}
                disabled={!canScrollNext}
                aria-label="Next case studies"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#E5E5E5] bg-white text-[#171717] hover:text-[#E32636] hover:border-[#E32636] disabled:opacity-35 disabled:hover:text-[#171717] disabled:hover:border-[#E5E5E5] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Cards Container */}
        <div
          ref={scrollRef}
          role="region"
          aria-label="Plivexa solution showcases"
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
              scrollByDirection('next');
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollByDirection('prev');
            }
          }}
          className={`flex flex-row overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {CASE_STUDIES.map((item) => (
            <CaseStudyCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
