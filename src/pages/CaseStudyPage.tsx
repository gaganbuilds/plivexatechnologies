import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Code2,
  Globe,
  Layers,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { SiteFooter } from '../components/SiteFooter';
import type { PortfolioProject } from '../data/portfolioProjects';
import { navigateTo } from '../utils/navigation';

interface CaseStudyPageProps {
  project: PortfolioProject | null;
}

export function CaseStudyPage({ project }: CaseStudyPageProps) {
  if (!project) {
    return (
      <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden flex flex-col">
        <Navbar />
        <main className="flex-1 bg-white flex items-center justify-center">
          <div className="max-w-[540px] mx-auto px-5 py-20 text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E32636]">
              404 — Case Study Not Found
            </p>
            <h1 className="mt-3 text-[30px] sm:text-[36px] font-semibold text-[#171717]">
              We couldn&apos;t find that project.
            </h1>
            <p className="mt-3 text-[15px] text-[#666666] leading-[1.6]">
              The case study URL may have moved or is no longer available.
            </p>
            <a
              href="/#portfolio"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#portfolio');
              }}
              className="mt-7 inline-flex items-center gap-2 px-6 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </a>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const clientInfoRows = [
    {
      id: 'client',
      icon: Building2,
      label: 'Client',
      value: project.clientName,
    },
    {
      id: 'industry',
      icon: Layers,
      label: 'Industry',
      value: project.industry,
    },
    {
      id: 'market',
      icon: Globe,
      label: 'Market',
      value: project.market,
    },
    {
      id: 'technologies',
      icon: Code2,
      label: 'Technologies',
      value: project.technologies,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden flex flex-col">
      <Navbar />

      <main className="flex-1 bg-white">
        <article className="max-w-[820px] mx-auto px-5 sm:px-6 py-12 sm:py-16 lg:py-20">
          {/* Back to Portfolio */}
          <div className="mb-6">
            <a
              href="/#portfolio"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#portfolio');
              }}
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#666666] hover:text-[#E32636] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </a>
          </div>

          {/* SECTION 1 — PROJECT TITLE */}
          <header>
            <h1 className="text-[30px] sm:text-[36px] lg:text-[42px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#171717]">
              {project.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[14px] sm:text-[15px] font-normal text-[#666666]">
                {project.category}
              </p>

              {project.liveUrl && project.liveUrl.trim().length > 0 && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 h-[36px] rounded-[8px] border border-[#E32636] text-[#E32636] hover:bg-[#E32636] hover:text-white text-[13px] font-semibold transition-colors"
                >
                  <span>SEE LIVE PROJECT</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </header>

          {/* SECTION 2 — FEATURED PROJECT IMAGE */}
          <div className="mt-8 sm:mt-10 w-full aspect-[16/9] overflow-hidden bg-[#F7F7F7]">
            <img
              src={project.featuredImage}
              alt={project.imageAlt}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* SECTION 3 — PROJECT SUMMARY */}
          <p className="mt-8 sm:mt-10 max-w-[720px] text-[15.5px] sm:text-[17px] leading-[1.65] font-normal text-[#171717]">
            {project.summary}
          </p>

          {/* SECTION 4 — MEET OUR CLIENT */}
          <section aria-labelledby="meet-our-client-heading" className="mt-12 sm:mt-14">
            <h2
              id="meet-our-client-heading"
              className="text-[22px] sm:text-[25px] font-semibold leading-[1.25] text-[#171717] mb-5"
            >
              Meet Our Client
            </h2>

            <dl className="border-t border-b border-[#E5E5E5] divide-y divide-[#E5E5E5]">
              {clientInfoRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.id}
                    className="py-3.5 flex items-center gap-3 text-[13.5px] sm:text-[15px]"
                  >
                    <Icon
                      className="w-4 h-4 text-[#E32636] shrink-0"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <dt className="font-semibold text-[#171717] shrink-0">
                      {row.label}:
                    </dt>
                    <dd className="text-[#666666] font-normal">{row.value}</dd>
                  </div>
                );
              })}
            </dl>
          </section>

          {/* SECTION 5 — CLIENT'S CHALLENGE */}
          <section aria-labelledby="clients-challenge-heading" className="mt-12 sm:mt-14">
            <h2
              id="clients-challenge-heading"
              className="text-[22px] sm:text-[25px] font-semibold leading-[1.25] text-[#171717]"
            >
              Client&apos;s Challenge
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#666666] font-normal">
              {project.challenge}
            </p>
          </section>

          {/* SECTION 6 — OUR SOLUTION */}
          <section aria-labelledby="our-solution-heading" className="mt-12 sm:mt-14">
            <h2
              id="our-solution-heading"
              className="text-[22px] sm:text-[25px] font-semibold leading-[1.25] text-[#171717]"
            >
              Our Solution
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#666666] font-normal">
              {project.solution}
            </p>
          </section>

          {/* SECTION 7 — CLIENT'S BENEFITS */}
          <section aria-labelledby="clients-benefits-heading" className="mt-12 sm:mt-14">
            <h2
              id="clients-benefits-heading"
              className="text-[22px] sm:text-[25px] font-semibold leading-[1.25] text-[#171717]"
            >
              Client&apos;s Benefits
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#666666] font-normal">
              {project.benefits}
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
