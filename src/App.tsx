import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { AiFirstHero } from './components/AiFirstHero';
import { BusinessAudienceSection } from './components/BusinessAudienceSection';
import { StatisticsSection } from './components/StatisticsSection';
import { TrustedBrandsSection } from './components/TrustedBrandsSection';
import { InteractiveServiceCube } from './components/InteractiveServiceCube';
import { CoreServicesSection } from './components/CoreServicesSection';
import { FeaturedCapabilitiesSection } from './components/FeaturedCapabilitiesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { ClientTestimonialsSection } from './components/ClientTestimonialsSection';
import { ScrollTextRevealSection } from './components/ScrollTextRevealSection';
import { AiConsultingCtaSection } from './components/AiConsultingCtaSection';
import { ProjectInquirySection } from './components/ProjectInquirySection';
import { SiteFooter } from './components/SiteFooter';

export function App() {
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
