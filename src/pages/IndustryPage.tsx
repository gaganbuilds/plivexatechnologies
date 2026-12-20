import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { SiteFooter } from '../components/SiteFooter';
import { IndustryApproach } from '../components/IndustryPage/IndustryApproach';
import { IndustryBenefits } from '../components/IndustryPage/IndustryBenefits';
import { IndustryCTA } from '../components/IndustryPage/IndustryCTA';
import { IndustryChallenges } from '../components/IndustryPage/IndustryChallenges';
import { IndustryFAQ } from '../components/IndustryPage/IndustryFAQ';
import { IndustryHero } from '../components/IndustryPage/IndustryHero';
import { IndustrySolutions } from '../components/IndustryPage/IndustrySolutions';
import { IndustryTechnologyStack } from '../components/IndustryPage/IndustryTechnologyStack';
import { IndustryUseCases } from '../components/IndustryPage/IndustryUseCases';
import type { IndustrySolutionConfig } from '../data/industrySolutions';
import { navigateTo } from '../utils/navigation';

interface IndustryPageProps {
  industry: IndustrySolutionConfig | null;
}

export function IndustryPage({ industry }: IndustryPageProps) {
  useEffect(() => {
    if (!industry) {
      document.title = 'Industry Not Found | Plivexa Technologies';
      return;
    }

    document.title = industry.seoTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', industry.seoDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute(
      'href',
      `${window.location.origin}/industries/${industry.slug}`
    );
  }, [industry]);

  if (!industry) {
    return (
      <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden flex flex-col">
        <Navbar />
        <main className="flex-1 bg-white flex items-center justify-center">
          <div className="max-w-[540px] mx-auto px-5 py-20 text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E32636]">
              404 — Industry Not Found
            </p>
            <h1 className="mt-3 text-[30px] sm:text-[36px] font-semibold text-[#171717]">
              We couldn&apos;t find that industry page.
            </h1>
            <p className="mt-3 text-[15px] text-[#666666] leading-[1.6]">
              Please check the URL or explore our full range of industry
              solutions.
            </p>
            <a
              href="/#industries"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#industries');
              }}
              className="mt-7 inline-flex items-center gap-2 px-6 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Explore All Industries</span>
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
        <IndustryHero industry={industry} />
        <IndustryChallenges industry={industry} />
        <IndustryBenefits industry={industry} />
        <IndustrySolutions industry={industry} />
        <IndustryUseCases industry={industry} />
        <IndustryApproach industry={industry} />
        <IndustryTechnologyStack industry={industry} />
        <IndustryFAQ industry={industry} />
        <IndustryCTA industry={industry} />
      </main>
      <SiteFooter />
    </div>
  );
}
