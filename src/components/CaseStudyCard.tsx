import {
  ArrowRight,
  BarChart3,
  Cloud,
  Cpu,
  Layers,
  ShoppingBag,
  Workflow,
} from 'lucide-react';
import type { CaseStudyIconKey, CaseStudyItem } from '../data/caseStudies';
import { OutlineButton } from './ui/Button';

interface CaseStudyCardProps {
  item: CaseStudyItem;
}

function SolutionIdentityMark({
  iconKey,
  label,
}: {
  iconKey: CaseStudyIconKey;
  label: string;
}) {
  const iconClass = 'w-5 h-5 text-[#E32636] shrink-0';

  const renderIcon = () => {
    switch (iconKey) {
      case 'saas':
        return <Layers className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
      case 'ai':
        return <Cpu className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
      case 'automation':
        return <Workflow className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
      case 'commerce':
        return <ShoppingBag className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
      case 'analytics':
        return <BarChart3 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
      case 'cloud':
        return <Cloud className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    }
  };

  return (
    <div className="inline-flex items-center gap-2.5 text-[#171717]">
      <span className="inline-flex items-center justify-center w-10 h-10 border border-[#E5E5E5] bg-white">
        {renderIcon()}
      </span>
      <span className="text-[16px] font-bold tracking-[-0.01em] text-[#171717]">
        {label}
      </span>
    </div>
  );
}

export function CaseStudyCard({ item }: CaseStudyCardProps) {
  return (
    <article
      aria-label={`${item.title} — ${item.category}`}
      className="snap-start shrink-0 w-full md:w-1/2 xl:w-1/3 flex flex-col justify-between border-l border-[#E5E5E5] px-6 sm:px-8 xl:px-10 py-2 min-h-[370px] sm:min-h-[390px] xl:min-h-[410px]"
    >
      {/* Top: Category + Description */}
      <div>
        <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#888888] mb-4">
          {item.category}
        </p>

        <p className="text-[17px] sm:text-[18px] xl:text-[20px] leading-[1.45] text-[#171717] font-normal">
          {item.segments.map((segment, idx) =>
            segment.bold ? (
              <strong key={idx} className="font-semibold text-[#171717]">
                {segment.text}
              </strong>
            ) : (
              <span key={idx}>{segment.text}</span>
            )
          )}
        </p>
      </div>

      {/* Bottom: Identity Area + Outlined Rectangular CTA */}
      <div className="mt-10 pt-4">
        <div className="mb-7">
          <SolutionIdentityMark iconKey={item.iconKey} label={item.identityLabel} />
        </div>

        <OutlineButton
          href={item.ctaHref}
          variant="light"
          className="w-full sm:w-auto min-w-[220px] h-[54px] px-7 text-[15px]"
        >
          <span>{item.ctaText}</span>
          <ArrowRight
            className="w-4 h-4 text-[#E32636] group-hover:text-white group-hover:translate-x-0.5 transition-all duration-200"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </OutlineButton>
      </div>
    </article>
  );
}
