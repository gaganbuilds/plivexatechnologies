import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { AiFirstHero } from './components/AiFirstHero';
import { BusinessAudienceSection } from './components/BusinessAudienceSection';
import { StatisticsSection } from './components/StatisticsSection';
import { TrustedBrandsSection } from './components/TrustedBrandsSection';
import { InteractiveServiceCube } from './components/InteractiveServiceCube';
import { CoreServicesSection } from './components/CoreServicesSection';
import { ScrollTextRevealSection } from './components/ScrollTextRevealSection';
import { FeaturedCapabilitiesSection } from './components/FeaturedCapabilitiesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { ClientTestimonialsSection } from './components/ClientTestimonialsSection';
import { AiConsultingCtaSection } from './components/AiConsultingCtaSection';
import { ProjectInquirySection } from './components/ProjectInquirySection';
import { SiteFooter } from './components/SiteFooter';
import { CaseStudyPage } from './pages/CaseStudyPage';
import {
  PORTFOLIO_PROJECTS,
  getPortfolioProjectBySlug,
} from './data/portfolioProjects';

export function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const syncPath = () => setPathname(window.location.pathname);

    const handleHashChange = () => {
      if (window.location.pathname !== '/' && window.location.hash) {
        const hash = window.location.hash;
        window.history.pushState({}, '', `/${hash}`);
        setPathname('/');
        requestAnimationFrame(() => {
          const target = document.querySelector(hash);
          target?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    };

    window.addEventListener('popstate', syncPath);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  if (pathname.startsWith('/portfolio/')) {
    const rawSlug = pathname.slice('/portfolio/'.length).replace(/\/+$/, '');
    const slug = decodeURIComponent(rawSlug).toLowerCase();
    const project = getPortfolioProjectBySlug(slug) ?? null;
    return (
      <MotionConfig reducedMotion="user">
        <CaseStudyPage project={project} />
      </MotionConfig>
    );
  }

  if (pathname === '/case-study' || pathname.startsWith('/case-studies')) {
    return (
      <MotionConfig reducedMotion="user">
        <CaseStudyPage project={PORTFOLIO_PROJECTS[0]} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden">
        <Navbar />
        <main>
          <AiFirstHero />
          <BusinessAudienceSection />
          <StatisticsSection />
          <TrustedBrandsSection />
          <InteractiveServiceCube />
          <CoreServicesSection />
          <ScrollTextRevealSection />
          <FeaturedCapabilitiesSection />
          <CaseStudiesSection />
          <IndustriesSection />
          <FeaturedProjectsSection />
          <ClientTestimonialsSection />
          <AiConsultingCtaSection />
          <ProjectInquirySection />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
