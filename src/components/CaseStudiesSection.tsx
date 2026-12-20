import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Code2,
  Cpu,
  Database,
  FileText,
  Layers,
  MessageSquare,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { navigateTo } from '../utils/navigation';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';

export interface TechShowcaseCard {
  id: number | string;
  title: string;
  description: string;
  status_label: string;
  button_label: string;
  destination: string;
  icon_key: string;
}

const FALLBACK_TECH_CARDS: TechShowcaseCard[] = [
  {
    id: 1,
    title: 'Generative AI Applications',
    description:
      'Explore intelligent applications powered by modern generative AI models.',
    status_label: 'Developed',
    button_label: 'Explore Generative AI',
    destination: '/technologies/generative-ai-development',
    icon_key: 'sparkles',
  },
  {
    id: 2,
    title: 'Retrieval-Augmented Generation',
    description:
      'Explore knowledge-based AI systems that connect language models with external business information.',
    status_label: 'Implemented',
    button_label: 'Explore RAG',
    destination: '/technologies/llm-rag-development',
    icon_key: 'database',
  },
  {
    id: 3,
    title: 'AI Agents',
    description:
      'Explore intelligent agents designed to interact with tools and perform multi-step tasks.',
    status_label: 'Prototyped',
    button_label: 'Explore AI Agents',
    destination: '/technologies/ai-agents',
    icon_key: 'bot',
  },
  {
    id: 4,
    title: 'AI Chatbots',
    description:
      'Explore conversational assistants for customer interactions and internal business support.',
    status_label: 'Developed',
    button_label: 'Explore Chatbots',
    destination: '/technologies/ai-chatbot-development',
    icon_key: 'messageSquare',
  },
  {
    id: 5,
    title: 'Machine Learning',
    description:
      'Explore predictive models and data-driven intelligence for business applications.',
    status_label: 'Explored',
    button_label: 'Explore Machine Learning',
    destination: '/technologies/machine-learning-consulting',
    icon_key: 'barChart',
  },
  {
    id: 6,
    title: 'Computer Vision',
    description:
      'Explore image analysis, object recognition and visual intelligence applications.',
    status_label: 'Prototyped',
    button_label: 'Explore Computer Vision',
    destination: '/services/computer-vision-development',
    icon_key: 'cpu',
  },
  {
    id: 7,
    title: 'Natural Language Processing',
    description:
      'Explore text understanding, document intelligence and language-based applications.',
    status_label: 'Developed',
    button_label: 'Explore NLP',
    destination: '/services/nlp-development',
    icon_key: 'fileText',
  },
  {
    id: 8,
    title: 'Intelligent Workflow Automation',
    description:
      'Explore connected workflows that combine business rules, APIs and AI capabilities.',
    status_label: 'Implemented',
    button_label: 'Explore Automation',
    destination: '/technologies/ai-automation',
    icon_key: 'workflow',
  },
  {
    id: 9,
    title: 'Custom AI Solutions',
    description:
      'Explore purpose-built AI applications designed around specific business requirements.',
    status_label: 'Developed',
    button_label: 'Explore Custom AI',
    destination: '/technologies/custom-ai-development',
    icon_key: 'layers',
  },
  {
    id: 10,
    title: 'Enterprise Software Engineering',
    description:
      'Explore scalable digital platforms and custom enterprise software solutions.',
    status_label: 'Implemented',
    button_label: 'Explore Software Solutions',
    destination: '/services/web-development',
    icon_key: 'code',
  },
];

function TechCardIcon({ iconKey }: { iconKey: string }) {
  const cls = 'w-5 h-5 text-[#E32636]';
  switch (iconKey) {
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'bot':
      return <Bot className={cls} aria-hidden="true" />;
    case 'messageSquare':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'fileText':
      return <FileText className={cls} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    default:
      return <Cpu className={cls} aria-hidden="true" />;
  }
}

export function CaseStudiesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const scrollStartLeftRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const [cards, setCards] = useState<TechShowcaseCard[]>(FALLBACK_TECH_CARDS);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    fetch('/api/public/content')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.techCards && Array.isArray(data.techCards) && data.techCards.length > 0) {
          setCards(data.techCards);
        }
      })
      .catch(() => {});
  }, []);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft < maxScroll - 4);

    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.offsetWidth : clientWidth;
    if (cardWidth > 0) {
      const idx = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(cards.length - 1, Math.max(0, idx)));
    }
  }, [cards.length]);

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
  const formattedTotal = String(cards.length).padStart(2, '0');
  const progressPercent = ((currentIndex + 1) / Math.max(1, cards.length)) * 100;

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
            eyebrow="CAPABILITIES & R&D"
            title="Discover the technology we engineer"
            id="case-studies-heading"
          />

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
                aria-label="Previous technologies"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#E5E5E5] bg-white text-[#171717] hover:text-[#E32636] hover:border-[#E32636] disabled:opacity-35 disabled:hover:text-[#171717] disabled:hover:border-[#E5E5E5] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection('next')}
                disabled={!canScrollNext}
                aria-label="Next technologies"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#E5E5E5] bg-white text-[#171717] hover:text-[#E32636] hover:border-[#E32636] disabled:opacity-35 disabled:hover:text-[#171717] disabled:hover:border-[#E5E5E5] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable 10 Technology Cards */}
        <div
          ref={scrollRef}
          role="region"
          aria-label="Plivexa technology capabilities"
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
          {cards.map((card, idx) => (
            <article
              key={card.id}
              className="snap-start shrink-0 w-full md:w-1/2 lg:w-1/3 border-r border-[#E5E5E5] last:border-r-0 px-6 sm:px-8 py-4 flex flex-col justify-between min-h-[290px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#E32636]/[0.08]">
                    <TechCardIcon iconKey={card.icon_key} />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F7F7F7] border border-[#E5E5E5] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                    {card.status_label}
                  </span>
                </div>

                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#999999] mb-1.5">
                  {String(idx + 1).padStart(2, '0')}
                </p>

                <h3 className="text-[20px] font-semibold leading-[1.3] text-[#171717]">
                  {card.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.6] text-[#666666]">
                  {card.description}
                </p>
              </div>

              <div className="mt-7">
                <a
                  href={card.destination}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(card.destination);
                  }}
                  className="inline-flex items-center gap-2 px-5 h-[40px] border border-[#E32636] text-[#E32636] hover:bg-[#E32636] hover:text-white text-[13.5px] font-semibold transition-colors duration-200"
                >
                  <span>{card.button_label}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
