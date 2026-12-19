import type { KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { HeroPanelData } from '../data/heroPanels';
import { OutlineButton } from './ui/Button';

interface HeroPanelProps {
  panel: HeroPanelData;
  isActive: boolean;
  onActivate: () => void;
  onHover: () => void;
}

export function HeroPanel({ panel, isActive, onActivate, onHover }: HeroPanelProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onActivate();
    }
  };

  return (
    <div
      id={panel.id}
      role="tab"
      tabIndex={0}
      aria-selected={isActive}
      aria-expanded={isActive}
      aria-label={`${panel.label} — ${panel.headingBefore}${panel.headingHighlight}${panel.headingAfter}`}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={onActivate}
      onKeyDown={handleKeyDown}
      style={{ flexGrow: isActive ? 7 : 1, flexShrink: 1, flexBasis: '0%' }}
      className={`relative h-full overflow-hidden cursor-pointer select-none border border-white/10 transition-[flex-grow] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-inset ${
        isActive ? 'min-w-[420px] lg:min-w-[540px]' : 'min-w-[56px] md:min-w-[68px] lg:min-w-[84px]'
      }`}
    >
      {/* Background Image */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out motion-reduce:transition-none ${
          isActive ? 'scale-100' : 'scale-105'
        }`}
        style={{ backgroundImage: `url(${panel.image})` }}
      />

      {/* Dark Overlay: stronger left-side gradient when active, uniform moody overlay when collapsed */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
          isActive
            ? 'bg-gradient-to-r from-[#111111]/92 via-[#171717]/74 to-[#171717]/30'
            : 'bg-[#141414]/72 hover:bg-[#141414]/56'
        }`}
      />

      {/* Collapsed State: Vertical White Heading */}
      <div
        aria-hidden={isActive}
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 motion-reduce:transition-none ${
          isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-150'
        }`}
      >
        <span
          className="text-white font-bold text-[15px] md:text-[16px] lg:text-[18px] xl:text-[20px] tracking-[0.02em] whitespace-nowrap drop-shadow-sm"
          style={{ writingMode: 'vertical-rl' }}
        >
          {panel.shortTitle}
        </span>
      </div>

      {/* Expanded State: Active Panel Content */}
      <div
        aria-hidden={!isActive}
        className={`relative z-10 h-full flex flex-col justify-center px-7 md:px-10 lg:px-14 xl:px-16 py-10 transition-opacity duration-300 motion-reduce:transition-none ${
          isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {isActive && (
          <motion.div
            key={panel.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[650px]"
          >
            <p className="text-[13px] lg:text-[14px] xl:text-[15px] font-bold tracking-[0.06em] uppercase text-white/90 mb-3.5 lg:mb-4">
              {panel.label}
            </p>

            <h2 className="text-[26px] md:text-[32px] lg:text-[42px] xl:text-[52px] font-bold leading-[1.13] tracking-[-0.02em] text-white">
              {panel.headingBefore}
              <span className="text-[#E32636]">{panel.headingHighlight}</span>
              {panel.headingAfter}
            </h2>

            <p className="mt-4 lg:mt-5 text-[14.5px] md:text-[15.5px] lg:text-[16.5px] xl:text-[17px] leading-[1.6] text-white/85 max-w-[540px] font-normal">
              {panel.description}
            </p>

            <div className="mt-7 lg:mt-8">
              <OutlineButton
                href={panel.ctaHref}
                variant="dark"
                onClick={(e) => e.stopPropagation()}
                className="px-6 py-3.5 text-[14.5px] lg:text-[15px] font-semibold"
              >
                <span>{panel.ctaText}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </OutlineButton>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
