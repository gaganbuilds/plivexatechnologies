import {
  ArrowRight,
  BarChart3,
  Code2,
  Cpu,
  Database,
  Globe,
  Headphones,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import type { ServiceBenefit, ServiceConfig } from '../../data/services';
import { SERVICE_WHY_INTROS } from '../../data/services/whyIntros';
import { Container } from '../ui/Container';
import { AnimatedTechOrb } from './AnimatedTechOrb';

interface WhyPlivexaProps {
  service: ServiceConfig;
}

function BenefitIcon({ type }: { type: ServiceBenefit['icon'] }) {
  const cls = 'w-4 h-4 text-[#E32636]';
  switch (type) {
    case 'code':
      return <Code2 className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'headphones':
      return <Headphones className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={cls} strokeWidth={1.85} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export function WhyPlivexa({ service }: WhyPlivexaProps) {
  const introText = SERVICE_WHY_INTROS[service.slug] ?? service.seoDescription;

  return (
    <section
      aria-labelledby="why-plivexa-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14 border-b border-[#E5E5E5] overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (~40%): Introduction & Animated Technology Symbol */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-6 h-[2px] bg-[#E32636]" aria-hidden="true" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E32636]">
                  Why Plivexa
                </span>
              </div>

              <h2
                id="why-plivexa-heading"
                className="text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#171717]"
              >
                Why Choose Plivexa for {service.name}?
              </h2>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#555555]">
                {introText}
              </p>

              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#666666]">
                {service.hero.description}
              </p>

              <div className="mt-5">
                <a
                  href="#service-enquiry"
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#E32636] hover:text-[#C8192E] transition-colors"
                >
                  <span>Discuss {service.name}</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="mt-8 lg:mt-10 flex justify-center lg:justify-start">
              <AnimatedTechOrb label={`${service.name} engineering core`} />
            </div>
          </div>

          {/* Right Column (~60%): Six Service-Specific Benefit Cards (2x3 Grid) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="h-full flex flex-col justify-between bg-white border border-[#E5E5E5] rounded-[14px] p-5 sm:p-6 shadow-[0_2px_10px_rgba(23,23,23,0.03)] hover:border-[#E32636]/35 hover:shadow-[0_10px_28px_rgba(23,23,23,0.06)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#171717] leading-[1.3]">
                        {benefit.title}
                      </h3>
                      <span className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-[#E32636]/[0.08]">
                        <BenefitIcon type={benefit.icon} />
                      </span>
                    </div>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#666666]">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F2F2F2] flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#E32636]"
                      aria-hidden="true"
                    />
                    <span className="text-[12px] font-medium text-[#888888]">
                      Plivexa Engineering Standard
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
