import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { navigateTo } from '../utils/navigation';
import { Container } from './ui/Container';

const INDUSTRY_ROUTE_MAP: Record<string, string> = {
  education: '/industries/education-edtech',
  'real-estate': '/industries/real-estate-infrastructure',
  'finance-fintech': '/industries/banking-financial-services',
  healthcare: '/industries/healthcare-pharmaceuticals',
  'logistics-transportation': '/industries/logistics-supply-chain',
  manufacturing: '/industries/manufacturing-automotive',
  'retail-ecommerce': '/industries/consumer-brands-retail',
};

export function IndustriesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const scrollStartLeftRef = useRef(0);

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
      setCurrentIndex(Math.min(INDUSTRIES.length - 1, Math.max(0, idx)));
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
    setIsDragging(true);
    dragStartXRef.current = e.pageX - el.offsetLeft;
    scrollStartLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!isDraggingRef.current || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - dragStartXRef.current;
    el.scrollLeft = scrollStartLeftRef.current - walk;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const formattedCurrent = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(INDUSTRIES.length).padStart(2, '0');
  const progressPercent = ((currentIndex + 1) / INDUSTRIES.length) * 100;

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-12 mb-10 sm:mb-12">
          <h2
            id="industries-heading"
            className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717] max-w-[520px]"
          >
            Deep expertise across the industries that matter.
          </h2>

          <div className="max-w-[440px]">
            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#666666] font-normal">
              Engineering intelligent digital solutions for diverse industries,
              helping businesses modernize operations, connect systems and unlock
              new opportunities.
            </p>
            <a
              href="#capabilities"
              className="group inline-flex items-center gap-1.5 mt-3 text-[15px] font-semibold text-[#171717] hover:text-[#E32636] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[4px]"
            >
              <span>Explore our capabilities</span>
              <ArrowRight
                className="w-3.5 h-3.5 text-[#E32636] group-hover:translate-x-0.5 transition-transform duration-200"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Horizontal Carousel of 10 Industry Cards */}
        <div
          ref={scrollRef}
          role="region"
          aria-label="Industries we serve"
          tabIndex={0}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollByStep('next');
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollByStep('prev');
            }
          }}
          className={`flex flex-row items-stretch gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[10px] ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {INDUSTRIES.map((industry) => {
            const targetRoute = INDUSTRY_ROUTE_MAP[industry.id];
            return (
              <article
                key={industry.id}
                onClick={
                  targetRoute ? () => navigateTo(targetRoute) : undefined
                }
                className={`group snap-start shrink-0 w-full md:w-[calc(50%-10px)] lg:w-[calc(33.3333%-13.333px)] xl:w-[calc(25%-15px)] bg-white border border-[#E5E5E5] rounded-[8px] p-4 flex flex-col transition-colors duration-200 hover:border-[#CCCCCC] ${
                  targetRoute ? 'cursor-pointer' : ''
                }`}
              >
                {/* 1:1 Industry Photograph */}
                <div className="relative aspect-square w-full rounded-[6px] overflow-hidden bg-[#F7F7F7]">
                  <img
                    src={industry.image}
                    alt={industry.imageAlt}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Heading & Description */}
                <div className="pt-4 pb-2 px-0.5 flex-1 flex flex-col">
                  <h3 className="text-[18px] font-semibold leading-[1.4] text-[#171717]">
                    {industry.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#666666]">
                    {industry.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Progress Indicator + Circular Navigation Controls */}
        <div className="mt-7 flex items-center justify-between sm:justify-end gap-5">
          <div className="flex items-center gap-3">
            <span
              aria-live="polite"
              className="text-[13px] font-semibold tabular-nums text-[#171717]"
            >
              {formattedCurrent}{' '}
              <span className="text-[#999999] font-normal">/ {formattedTotal}</span>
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
              aria-label="Previous industries"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E5E5] bg-white text-[#171717] hover:border-[#E32636] hover:bg-[#E32636] hover:text-white disabled:opacity-35 disabled:hover:border-[#E5E5E5] disabled:hover:bg-white disabled:hover:text-[#171717] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep('next')}
              disabled={!canScrollNext}
              aria-label="Next industries"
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
