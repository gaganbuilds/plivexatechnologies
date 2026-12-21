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
import { AboutPage } from './pages/AboutPage';
import { ServicePage } from './pages/ServicePage';
import { IndustryPage } from './pages/IndustryPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { AdminRouter } from './pages/AdminRouter';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import {
  PORTFOLIO_PROJECTS,
  getPortfolioProjectBySlug,
} from './data/portfolioProjects';
import { getServiceBySlug } from './data/services';
import { getIndustryBySlug } from './data/industrySolutions';
import { getTechnologyBySlug } from './data/technologies';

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

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return (
      <MotionConfig reducedMotion="user">
        <AdminRouter pathname={pathname} />
      </MotionConfig>
    );
  }

  if (pathname.startsWith('/services/')) {
    const rawSlug = pathname.slice('/services/'.length).replace(/\/+$/, '');
    const slug = decodeURIComponent(rawSlug).toLowerCase();
    const service = getServiceBySlug(slug) ?? null;
    return (
      <MotionConfig reducedMotion="user">
        <ServicePage service={service} />
        <FloatingContactButtons />
      </MotionConfig>
    );
  }

  if (pathname.startsWith('/industries/')) {
    const rawSlug = pathname.slice('/industries/'.length).replace(/\/+$/, '');
    const slug = decodeURIComponent(rawSlug).toLowerCase();
    const industry = getIndustryBySlug(slug) ?? null;
    return (
      <MotionConfig reducedMotion="user">
        <IndustryPage industry={industry} />
        <FloatingContactButtons />
      </MotionConfig>
    );
  }

  if (pathname.startsWith('/technologies/')) {
    const rawSlug = pathname.slice('/technologies/'.length).replace(/\/+$/, '');
    const slug = decodeURIComponent(rawSlug).toLowerCase();
    const tech = getTechnologyBySlug(slug) ?? null;
    return (
      <MotionConfig reducedMotion="user">
        <TechnologyPage tech={tech} />
        <FloatingContactButtons />
      </MotionConfig>
    );
  }

  if (pathname === '/about' || pathname === '/about-us') {
    return (
      <MotionConfig reducedMotion="user">
        <AboutPage />
        <FloatingContactButtons />
      </MotionConfig>
    );
  }

  if (pathname.startsWith('/portfolio/')) {
    const rawSlug = pathname.slice('/portfolio/'.length).replace(/\/+$/, '');
    const slug = decodeURIComponent(rawSlug).toLowerCase();
    const project = getPortfolioProjectBySlug(slug) ?? null;
    return (
      <MotionConfig reducedMotion="user">
        <CaseStudyPage project={project} />
        <FloatingContactButtons />
      </MotionConfig>
    );
  }

  if (pathname === '/case-study' || pathname.startsWith('/case-studies')) {
    return (
      <MotionConfig reducedMotion="user">
        <CaseStudyPage project={PORTFOLIO_PROJECTS[0]} />
        <FloatingContactButtons />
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
      <FloatingContactButtons />
    </MotionConfig>
  );
}

export default App;
