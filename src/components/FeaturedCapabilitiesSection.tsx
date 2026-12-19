import {
  ArrowRight,
  ArrowUp,
  BarChart2,
  Database,
  FileText,
  GitBranch,
  Layers,
  Server,
  Workflow,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  FEATURED_CAPABILITY,
  LOWER_CAPABILITIES,
  type CapabilityCardItem,
} from '../data/capabilities';
import { Container } from './ui/Container';

function AiAssistantMockup() {
  return (
    <div className="relative z-10 w-full max-w-[560px] bg-[#18191C]/95 border border-white/12 rounded-[6px] p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.015]">
      {/* User Prompt Bubble */}
      <div className="text-[13.5px] sm:text-[14.5px] leading-[1.55] text-white/95 font-normal">
        Analyze Q3 operational bottlenecks across support workflows and draft
        automated routing rules from our internal SOPs.
      </div>

      {/* AI Response Preview */}
      <div className="mt-3.5 pt-3.5 border-t border-white/10 text-[12.5px] leading-[1.5] text-[#CCCCCC]">
        <span className="inline-flex items-center gap-1.5 text-white font-medium mr-1.5">
          <FileText className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
          Knowledge Retrieval:
        </span>
        Synthesized 14 policy documents. Identified 3 high-impact triage rules
        ready for workflow deployment.
      </div>

      {/* Bottom Input Bar */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[12px] text-[#999999]">
          <span className="w-2 h-2 rounded-full bg-[#E32636]" aria-hidden="true" />
          <span>Plivexa Enterprise AI Workspace</span>
        </div>
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E32636] group-hover:bg-[#C8192E] text-white transition-colors duration-200 shrink-0"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={2.2} />
        </span>
      </div>
    </div>
  );
}

function LowerCardInterfaceOverlay({
  type,
}: {
  type: CapabilityCardItem['visualType'];
}) {
  if (type === 'integration') {
    return (
      <div className="relative z-10 w-[86%] max-w-[260px] bg-[#18191C]/95 border border-white/12 rounded-[6px] p-3.5 shadow-[0_14px_32px_rgba(0,0,0,0.45)]">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#999999] mb-2.5">
          Integration Hub
        </p>
        <div className="space-y-1.5 text-[12px]">
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-[4px] text-[#CCCCCC]">
            <Layers className="w-3.5 h-3.5 text-[#999999]" aria-hidden="true" />
            <span>API Gateway</span>
          </div>
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-[4px] bg-white/10 text-white font-medium">
            <span className="inline-flex items-center gap-2">
              <Workflow className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
              <span>ERP &amp; CRM Sync</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E32636]" />
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-[4px] text-[#999999]">
            <Database className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Event Stream</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'analytics') {
    return (
      <div className="relative z-10 w-[86%] max-w-[260px] bg-[#18191C]/95 border border-white/12 rounded-[6px] p-3.5 shadow-[0_14px_32px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <BarChart2 className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
            Analytics Pipeline
          </span>
          <span className="text-[10.5px] text-[#999999]">Real-time</span>
        </div>
        <div className="flex items-end gap-1.5 h-14 px-1">
          {[38, 62, 48, 76, 58, 88, 72, 95].map((height, idx) => (
            <div
              key={idx}
              className={`flex-1 rounded-t-[2px] ${
                idx >= 6 ? 'bg-[#E32636]' : 'bg-white/20'
              }`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-[#CCCCCC]">
          <span>Structured Lakehouse</span>
          <span className="text-white font-medium">Active</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 w-[86%] max-w-[260px] bg-[#18191C]/95 border border-white/12 rounded-[6px] p-3.5 shadow-[0_14px_32px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between mb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-white">
          <Server className="w-3.5 h-3.5 text-[#E32636]" aria-hidden="true" />
          Cloud Cluster
        </span>
        <span className="inline-flex items-center gap-1 text-[10.5px] text-[#CCCCCC]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E32636]" />
          Healthy
        </span>
      </div>
      <div className="space-y-1.5 text-[11.5px] text-[#CCCCCC]">
        <div className="flex items-center justify-between py-1 border-b border-white/8">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="w-3 h-3 text-[#999999]" aria-hidden="true" />
            CI/CD Pipeline
          </span>
          <span className="text-white">Automated</span>
        </div>
        <div className="flex items-center justify-between py-1 border-b border-white/8">
          <span>Auto-Scaling</span>
          <span className="text-white">Multi-Region</span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span>Observability</span>
          <span className="text-[#E32636] font-medium">Live Telemetry</span>
        </div>
      </div>
    </div>
  );
}

export function FeaturedCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        {/* Top Heading Area */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-8 mb-8 sm:mb-10">
          <h2
            id="capabilities-heading"
            className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717] max-w-[520px]"
          >
            Software engineered for today&apos;s business challenges.
          </h2>
          <p className="text-[14px] leading-[1.5] text-[#666666] max-w-[300px] md:text-right">
            Intelligent solutions. Connected systems. Scalable engineering.
          </p>
        </div>

        {/* Large Featured Card */}
        <motion.a
          href={FEATURED_CAPABILITY.href}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group relative block w-full bg-[#202124] rounded-[8px] overflow-hidden mb-5 min-h-[340px] lg:min-h-[370px] border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
        >
          {/* Subtle Background Image */}
          <img
            src={FEATURED_CAPABILITY.image}
            alt={FEATURED_CAPABILITY.imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-30 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#202124] via-[#202124]/92 to-[#202124]/70"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-7 sm:p-9 lg:p-11 min-h-[340px] lg:min-h-[370px]">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#E32636] mb-2.5">
                  {FEATURED_CAPABILITY.category}
                </p>
                <h3 className="text-[21px] sm:text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                  {FEATURED_CAPABILITY.heading}
                </h3>
                <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#CCCCCC] max-w-[400px]">
                  {FEATURED_CAPABILITY.description}
                </p>
              </div>

              <div className="mt-7 lg:mt-10">
                <span className="inline-flex items-center gap-2 h-[44px] px-5 rounded-[8px] bg-[#2D2E32] group-hover:bg-[#E32636] text-white text-[15px] font-semibold border border-white/12 group-hover:border-[#E32636] transition-colors duration-200">
                  <span>{FEATURED_CAPABILITY.ctaText}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>

            {/* Right Enterprise AI Assistant Visual */}
            <div className="lg:col-span-7 flex items-center justify-center lg:justify-end">
              <AiAssistantMockup />
            </div>
          </div>
        </motion.a>

        {/* Three Lower Equal-Height Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LOWER_CAPABILITIES.map((card, index) => (
            <motion.a
              key={card.id}
              href={card.href}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between bg-[#202124] rounded-[8px] overflow-hidden min-h-[410px] lg:min-h-[430px] border border-white/10 hover:-translate-y-0.5 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
            >
              {/* Top Content + Circular Arrow */}
              <div className="p-6 sm:p-7 pb-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[20px] sm:text-[22px] lg:text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                    {card.heading}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/25 group-hover:border-[#E32636] group-hover:bg-[#E32636] text-white shrink-0 transition-colors duration-200"
                  >
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                      strokeWidth={1.8}
                    />
                  </span>
                </div>

                <p className="mt-2.5 text-[14px] leading-[1.5] text-[#CCCCCC]">
                  {card.description}
                </p>

                <span className="inline-flex items-center gap-1.5 mt-4 text-[14px] font-semibold text-[#E32636] group-hover:text-white transition-colors duration-200">
                  <span>{card.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Lower Visual Area */}
              <div className="relative mt-auto h-[205px] sm:h-[220px] w-full overflow-hidden flex items-center justify-center px-4 pb-4">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-45 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                {/* Blend top of image seamlessly into #202124 */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#202124] via-[#202124]/45 to-[#202124]/25"
                />
                <LowerCardInterfaceOverlay type={card.visualType} />
              </div>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
