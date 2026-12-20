import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Factory,
  GraduationCap,
  HardHat,
  Headphones,
  HeartPulse,
  Landmark,
  Plane,
  Scale,
  ShoppingBag,
  Truck,
  Zap,
} from 'lucide-react';
import type { ServiceConfig, ServiceIndustryItem } from '../../data/services';
import { Container } from '../ui/Container';

interface IndustrySliderProps {
  service: ServiceConfig;
}

function IndustryIcon({ type }: { type: ServiceIndustryItem['icon'] }) {
  const cls = 'w-6 h-6 text-[#E32636]';
  switch (type) {
    case 'education':
      return <GraduationCap className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'realEstate':
      return <Building2 className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'construction':
      return <HardHat className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'finance':
      return <Landmark className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'healthcare':
      return <HeartPulse className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'legal':
      return <Scale className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'logistics':
      return <Truck className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'retail':
      return <ShoppingBag className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'manufacturing':
      return <Factory className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'support':
      return <Headphones className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'travel':
      return <Plane className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'energy':
      return <Zap className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function IndustrySlider({ service }: IndustrySliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateState();
    window.addEventListener('resize', updateState);
    return () => window.removeEventListener('resize', updateState);
  }, [updateState, service.slug]);

  const scroll = (dir: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === 'next' ? 240 : -240,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="service-industries-heading"
      className="w-full bg-[#F7F7F7] py-8 md:py-10 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
          {/* Left Intro */}
          <div className="lg:w-[220px] shrink-0">
            <h2
              id="service-industries-heading"
              className="text-[20px] sm:text-[22px] font-semibold text-[#171717]"
            >
              Industries We Serve
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#666666]">
              Tailored {service.name.toLowerCase()} across diverse business
              sectors.
            </p>
          </div>

          {/* Middle Horizontal Slider */}
          <div
            ref={scrollRef}
            onScroll={updateState}
            className="flex-1 flex flex-row gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth py-1"
          >
            {service.industries.map((ind) => (
              <div
                key={ind.name}
                className="snap-start shrink-0 w-[132px] sm:w-[140px] bg-white border border-[#E5E5E5] rounded-[12px] py-4 px-3 flex flex-col items-center justify-center text-center"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E32636]/10 mb-2.5">
                  <IndustryIcon type={ind.icon} />
                </span>
                <span className="text-[13px] font-medium text-[#171717] leading-tight">
                  {ind.name}
                </span>
              </div>
            ))}
          </div>

          {/* Right Arrow Controls */}
          <div className="flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scroll('prev')}
              disabled={!canPrev}
              aria-label="Previous industries"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E5E5E5] bg-white text-[#171717] hover:border-[#E32636] hover:text-[#E32636] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('next')}
              disabled={!canNext}
              aria-label="Next industries"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E5E5E5] bg-white text-[#171717] hover:border-[#E32636] hover:text-[#E32636] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
