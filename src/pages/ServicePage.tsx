import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { SiteFooter } from '../components/SiteFooter';
import { IndustrySlider } from '../components/ServicePage/IndustrySlider';
import { ServiceCTA } from '../components/ServicePage/ServiceCTA';
import { ServiceFaqAndEnquiry } from '../components/ServicePage/ServiceFaqAndEnquiry';
import { ServiceHero } from '../components/ServicePage/ServiceHero';
import { ServiceOverview } from '../components/ServicePage/ServiceOverview';
import { TechnologyStack } from '../components/ServicePage/TechnologyStack';
import { WhyPlivexa } from '../components/ServicePage/WhyPlivexa';
import type { ServiceConfig } from '../data/services';
import { navigateTo } from '../utils/navigation';

interface ServicePageProps {
  service: ServiceConfig | null;
}

export function ServicePage({ service }: ServicePageProps) {
  useEffect(() => {
    if (!service) {
      document.title = 'Service Not Found | Plivexa Technologies';
      return;
    }

    document.title = service.seoTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', service.seoDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute(
      'href',
      `${window.location.origin}/services/${service.slug}`
    );
  }, [service]);

  if (!service) {
    return (
      <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden flex flex-col">
        <Navbar />
        <main className="flex-1 bg-white flex items-center justify-center">
          <div className="max-w-[540px] mx-auto px-5 py-20 text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E32636]">
              404 — Service Not Found
            </p>
            <h1 className="mt-3 text-[30px] sm:text-[36px] font-semibold text-[#171717]">
              We couldn&apos;t find that service page.
            </h1>
            <p className="mt-3 text-[15px] text-[#666666] leading-[1.6]">
              Please check the URL or explore our full suite of software and AI
              services.
            </p>
            <a
              href="/#core-services"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/#core-services');
              }}
              className="mt-7 inline-flex items-center gap-2 px-6 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Services</span>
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
      <main className="flex-1 bg-white">
        <ServiceHero service={service} />
        <ServiceOverview service={service} />
        <WhyPlivexa service={service} />
        <IndustrySlider service={service} />
        <TechnologyStack service={service} />
        <ServiceFaqAndEnquiry key={service.slug} service={service} />
        <ServiceCTA service={service} />
      </main>
      <SiteFooter />
    </div>
  );
}
