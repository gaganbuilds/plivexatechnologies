import type { ServiceConfig } from '../../data/services';
import { Container } from '../ui/Container';

interface ServiceOverviewProps {
  service: ServiceConfig;
}

export function ServiceOverview({ service }: ServiceOverviewProps) {
  return (
    <section
      aria-labelledby="service-overview-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Rounded Landscape Image */}
          <div className="lg:col-span-5">
            <div className="rounded-[16px] overflow-hidden aspect-[16/10] bg-[#F7F7F7] border border-[#E5E5E5]">
              <img
                src={service.about.image}
                alt={service.about.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right: About the Service Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#E32636] mb-3">
              <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
              <span>About the Service</span>
            </div>

            <h2
              id="service-overview-heading"
              className="text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
            >
              {service.about.heading}
            </h2>

            <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#666666]">
              {service.about.paragraphs[0]}
            </p>
            <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#666666]">
              {service.about.paragraphs[1]}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
