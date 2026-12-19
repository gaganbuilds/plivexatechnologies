import { useState } from 'react';
import { HERO_PANELS } from '../data/heroPanels';
import { HeroPanel } from './HeroPanel';
import { MobileAccordion } from './MobileAccordion';
import { Container } from './ui/Container';

export function ExpandingHero() {
  const [activePanel, setActivePanel] = useState<number>(0);
  const [selectedPanel, setSelectedPanel] = useState<number | null>(null);

  const handlePanelHover = (index: number) => {
    setActivePanel(index);
  };

  const handlePanelActivate = (index: number) => {
    setSelectedPanel(index);
    setActivePanel(index);
  };

  const handleContainerMouseLeave = () => {
    setActivePanel(selectedPanel ?? 0);
  };

  return (
    <section
      id="top"
      aria-label="Plivexa Technologies Featured Capabilities"
      className="w-full bg-[#F7F7F7]"
    >
      {/* Desktop & Tablet Horizontal Expanding Accordion (768px+) */}
      <Container className="hidden md:block md:py-7 lg:py-10 xl:py-14">
        <div
          role="tablist"
          aria-label="Plivexa Core Pillars"
          onMouseLeave={handleContainerMouseLeave}
          className="flex flex-row items-stretch gap-3 lg:gap-4 xl:gap-5 w-full h-[calc(100vh-80px-56px)] lg:h-[calc(100vh-80px-80px)] xl:h-[calc(100vh-80px-112px)] min-h-[560px] lg:min-h-[610px] max-h-[780px]"
        >
          {HERO_PANELS.map((panel, index) => (
            <HeroPanel
              key={panel.id}
              panel={panel}
              isActive={activePanel === index}
              onHover={() => handlePanelHover(index)}
              onActivate={() => handlePanelActivate(index)}
            />
          ))}
        </div>
      </Container>

      {/* Mobile Vertical Stacked Accordion (< 768px) */}
      <MobileAccordion
        panels={HERO_PANELS}
        activePanel={activePanel}
        onSelectPanel={handlePanelActivate}
      />
    </section>
  );
}
