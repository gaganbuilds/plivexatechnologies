import { ArrowRight, ChevronDown, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { HeroPanelData } from '../data/heroPanels';
import { OutlineButton } from './ui/Button';

interface MobileAccordionProps {
  panels: HeroPanelData[];
  activePanel: number;
  onSelectPanel: (index: number) => void;
}

export function MobileAccordion({
  panels,
  activePanel,
  onSelectPanel,
}: MobileAccordionProps) {
  return (
    <div className="md:hidden bg-[#F7F7F7] px-4 py-4 flex flex-col gap-2.5">
      {panels.map((panel, index) => {
        const isExpanded = activePanel === index;

        return (
          <div
            key={panel.id}
            id={`mobile-${panel.id}`}
            className="relative overflow-hidden rounded-[2px] border border-white/10"
          >
            {/* Background Image */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${panel.image})` }}
            />

            {/* Dark Overlay */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-colors duration-300 ${
                isExpanded
                  ? 'bg-gradient-to-b from-[#111111]/90 via-[#171717]/82 to-[#111111]/92'
                  : 'bg-[#141414]/82'
              }`}
            />

            {/* Collapsed Header / Toggle Row */}
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={`mobile-panel-content-${panel.id}`}
              onClick={() => onSelectPanel(index)}
              className={`relative z-10 w-full flex items-center justify-between px-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] ${
                isExpanded ? 'pt-6 pb-2' : 'min-h-[70px] py-4'
              }`}
            >
              <span className="text-[13.5px] font-bold tracking-[0.06em] uppercase text-white/95">
                {panel.label}
              </span>
              <span className="shrink-0 ml-3 text-white/90" aria-hidden="true">
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-[#E32636] rotate-180 transition-transform duration-200" />
                ) : (
                  <Plus className="w-5 h-5 text-white/85" />
                )}
              </span>
            </button>

            {/* Expanded Content */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={`mobile-panel-content-${panel.id}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 overflow-hidden"
                >
                  <div className="px-5 pt-2 pb-8 min-h-[360px] flex flex-col justify-center">
                    <h2 className="text-[26px] sm:text-[30px] font-bold leading-[1.18] tracking-[-0.015em] text-white">
                      {panel.headingBefore}
                      <span className="text-[#E32636]">{panel.headingHighlight}</span>
                      {panel.headingAfter}
                    </h2>

                    <p className="mt-4 text-[15px] leading-[1.6] text-white/85">
                      {panel.description}
                    </p>

                    <div className="mt-6">
                      <OutlineButton
                        href={panel.ctaHref}
                        variant="dark"
                        className="px-5 py-3 text-[14.5px] font-semibold"
                      >
                        <span>{panel.ctaText}</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                      </OutlineButton>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
