import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { SiteFooter } from '../components/SiteFooter';
import { TechnologyApproach } from '../components/TechnologyPage/TechnologyApproach';
import { TechnologyCTA } from '../components/TechnologyPage/TechnologyCTA';
import { TechnologyChallenges } from '../components/TechnologyPage/TechnologyChallenges';
import { TechnologyFAQ } from '../components/TechnologyPage/TechnologyFAQ';
import { TechnologyHero } from '../components/TechnologyPage/TechnologyHero';
import { TechnologyOverview } from '../components/TechnologyPage/TechnologyOverview';
import { TechnologySolutions } from '../components/TechnologyPage/TechnologySolutions';
import { TechnologyStackStrip } from '../components/TechnologyPage/TechnologyStackStrip';
import { TechnologyUseCases } from '../components/TechnologyPage/TechnologyUseCases';
import type { TechnologyConfig } from '../data/technologies';
import { navigateTo } from '../utils/navigation';

interface TechnologyPageProps {
  tech: TechnologyConfig | null;
}

export function TechnologyPage({ tech }: TechnologyPageProps) {
  useEffect(() => {
    if (!tech) {
      document.title = 'Technology Not Found | Plivexa Technologies';
      return;
    }

    document.title = tech.seoTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', tech.seoDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute(
      'href',
      `${window.location.origin}/technologies/${tech.slug}`
    );
  }, [tech]);

  if (!tech) {
    return (
      <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden flex flex-col">
        <Navbar />
        <main className="flex-1 bg-white flex items-center justify-center">
          <div className="max-w-[540px] mx-auto px-5 py-20 text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E32636]">
              404 — Technology Not Found
            </p>
            <h1 className="mt-3 text-[30px] sm:text-[36px] font-semibold text-[#171717]">
              We couldn&apos;t find that technology page.
            </h1>
            <p className="mt-3 text-[15px] text-[#666666] leading-[1.6]">
              Please check the URL or return to the homepage to explore our AI
              and software capabilities.
            </p>
            <a
              href="/#ai-innovation"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#ai-innovation');
              }}
              className="mt-7 inline-flex items-center gap-2 px-6 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Explore Technologies</span>
            </a>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden flex flex-col">
      <Navbar />
      <main className="flex-1">
        <TechnologyHero tech={tech} />
        <TechnologyOverview tech={tech} />
        <TechnologyChallenges tech={tech} />
        <TechnologySolutions tech={tech} />
        <TechnologyUseCases tech={tech} />
        <TechnologyApproach tech={tech} />
        <TechnologyStackStrip tech={tech} />
        <TechnologyFAQ tech={tech} />
        <TechnologyCTA tech={tech} />
      </main>
      <SiteFooter />
    </div>
  );
}
