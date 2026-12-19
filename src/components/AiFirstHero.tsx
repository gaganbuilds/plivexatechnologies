import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Cpu,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';
import {
  ProjectEstimatorModal,
  type ProjectTypeOption,
} from './ProjectEstimatorModal';

interface AssistantOption {
  label: string;
  projectType: ProjectTypeOption;
}

const ASSISTANT_OPTIONS: AssistantOption[] = [
  { label: 'Build an AI application', projectType: 'AI Application' },
  { label: 'Develop custom software', projectType: 'Custom Software' },
  { label: 'Create a SaaS platform', projectType: 'SaaS Platform' },
  { label: 'Automate business workflows', projectType: 'Workflow Automation' },
  { label: 'Explore a technology partnership', projectType: 'Technology Partnership' },
];

export function AiFirstHero() {
  const prefersReduced = useReducedMotion();
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const [prefilledType, setPrefilledType] = useState<ProjectTypeOption | null>(
    null
  );

  useEffect(() => {
    if (!assistantOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAssistantOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [assistantOpen]);

  const handleOpenEstimator = (type: ProjectTypeOption | null = null) => {
    setPrefilledType(type);
    setAssistantOpen(false);
    setEstimatorOpen(true);
  };

  return (
    <section
      id="top"
      aria-label="Plivexa Technologies AI-First Software Development"
      className="relative w-full bg-white overflow-hidden py-12 md:py-16 lg:py-20 xl:py-24 border-b border-[#E5E5E5]"
    >
      {/* Subtle Restrained Red Glow & Orbital Decorative Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full opacity-[0.045]"
          style={{
            background:
              'radial-gradient(circle, #E32636 0%, rgba(227,38,54,0) 70%)',
          }}
        />
        <div
          className="absolute -bottom-24 right-1/4 w-[380px] h-[380px] rounded-full opacity-[0.04]"
          style={{
            background:
              'radial-gradient(circle, #E32636 0%, rgba(227,38,54,0) 70%)',
          }}
        />
        <motion.div
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-dashed border-[#E5E5E5]/70"
        />
      </div>

      <Container className="relative">
        {/* Floating Ecosystem Card — Upper Left (Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -6, 0] }
          }
          transition={{
            opacity: { duration: 0.5, delay: 0.35 },
            y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.35 },
          }}
          className="hidden lg:flex items-center gap-2.5 absolute top-2 left-8 xl:left-16 px-3.5 py-2 rounded-[8px] bg-white border border-[#E5E5E5] shadow-[0_6px_20px_rgba(23,23,23,0.05)] hover:border-[#E32636]/40 transition-colors"
        >
          <Code2 className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold text-[#171717]">
            Custom Software
          </span>
        </motion.div>

        {/* Floating Ecosystem Card — Upper Right (Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, 6, 0] }
          }
          transition={{
            opacity: { duration: 0.5, delay: 0.45 },
            y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.45 },
          }}
          className="hidden lg:flex items-center gap-2.5 absolute top-4 right-8 xl:right-16 px-3.5 py-2 rounded-[8px] bg-white border border-[#E5E5E5] shadow-[0_6px_20px_rgba(23,23,23,0.05)] hover:border-[#E32636]/40 transition-colors"
        >
          <Sparkles className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold text-[#171717]">
            AI Engineering
          </span>
        </motion.div>

        {/* Floating Ecosystem Card — Lower Left (Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, 5, 0] }
          }
          transition={{
            opacity: { duration: 0.5, delay: 0.55 },
            y: { duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.55 },
          }}
          className="hidden xl:flex items-center gap-2.5 absolute bottom-2 left-20 px-3.5 py-2 rounded-[8px] bg-white border border-[#E5E5E5] shadow-[0_6px_20px_rgba(23,23,23,0.05)] hover:border-[#E32636]/40 transition-colors"
        >
          <Workflow className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold text-[#171717]">
            Intelligent Automation
          </span>
        </motion.div>

        {/* Floating Ecosystem Card — Lower Right (Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -5, 0] }
          }
          transition={{
            opacity: { duration: 0.5, delay: 0.6 },
            y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
          }}
          className="hidden xl:flex items-center gap-2.5 absolute bottom-4 right-20 px-3.5 py-2 rounded-[8px] bg-white border border-[#E5E5E5] shadow-[0_6px_20px_rgba(23,23,23,0.05)] hover:border-[#E32636]/40 transition-colors"
        >
          <Cloud className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold text-[#171717]">
            Cloud &amp; Data Solutions
          </span>
        </motion.div>

        {/* Floating Guided AI Assistant Trigger — Left (Tablet & Desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="hidden md:block absolute left-4 lg:left-10 xl:left-24 top-1/2 -translate-y-1/2 z-30"
        >
          <div className="relative">
            {!prefersReduced && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#E32636]/40 animate-ping"
              />
            )}
            <button
              type="button"
              onClick={() => setAssistantOpen((prev) => !prev)}
              aria-expanded={assistantOpen}
              aria-label="Open Plivexa guided project assistant"
              className="relative flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-[#E32636] shadow-[0_10px_28px_rgba(23,23,23,0.1)] hover:scale-105 transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
            >
              <Bot className="w-6 h-6 text-[#E32636]" strokeWidth={1.9} />
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#E32636] border-2 border-white"
              />
            </button>
          </div>
        </motion.div>

        {/* Floating AI Capability Badge — Right (Tablet & Desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={
            prefersReduced
              ? { opacity: 1, scale: 1 }
              : { opacity: 1, scale: 1, y: [0, -5, 0] }
          }
          transition={{
            opacity: { duration: 0.5, delay: 0.5 },
            y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
          }}
          className="hidden md:flex items-center gap-2.5 absolute right-4 lg:right-10 xl:right-24 top-1/2 -translate-y-1/2 z-20 px-4 py-2.5 rounded-full bg-white border border-[#E5E5E5] shadow-[0_10px_28px_rgba(23,23,23,0.07)]"
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            {!prefersReduced && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E32636] opacity-75" />
            )}
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E32636]" />
          </span>
          <Cpu className="w-4 h-4 text-[#171717]" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold text-[#171717] whitespace-nowrap">
            AI-powered solutions
          </span>
        </motion.div>

        {/* Centered Hero Content */}
        <div className="relative z-20 max-w-[920px] mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[36px] sm:text-[46px] lg:text-[56px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#171717]"
          >
            <span className="text-[#E32636]">AI-First</span> Software
            <br />
            Development Company
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 sm:mt-6 max-w-[640px] mx-auto text-[15px] sm:text-[16px] leading-[1.65] text-[#666666] font-normal"
          >
            We engineer intelligent software, AI-powered applications and
            scalable digital products that help businesses turn ambitious ideas
            into reality.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-center sm:items-start justify-center gap-4"
          >
            {/* Primary CTA: Book a Consultation */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full sm:w-auto min-w-[215px] h-[48px] px-6 rounded-[8px] bg-white border border-[#E32636] text-[#171717] hover:bg-[#E32636] hover:text-white text-[15px] font-semibold shadow-[0_2px_10px_rgba(23,23,23,0.05)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
            >
              Book a Consultation
            </a>

            {/* Secondary CTA: Estimate Your Project + supporting label */}
            <div className="flex flex-col items-center w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleOpenEstimator(null)}
                className="inline-flex items-center justify-center w-full sm:w-auto min-w-[215px] h-[48px] px-6 rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[15px] font-semibold shadow-[0_4px_16px_rgba(227,38,54,0.22)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
              >
                Estimate Your Project
              </button>
              <span className="mt-2.5 inline-flex items-center px-3.5 py-1 rounded-full bg-white border border-[#E5E5E5] text-[12px] font-normal text-[#666666]">
                Get started in minutes
              </span>
            </div>
          </motion.div>

          {/* Mobile Guided AI Assistant Trigger */}
          <div className="mt-7 md:hidden flex justify-center">
            <button
              type="button"
              onClick={() => setAssistantOpen((prev) => !prev)}
              aria-expanded={assistantOpen}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F7F7F7] border border-[#E5E5E5] text-[13px] font-semibold text-[#171717] hover:border-[#E32636] transition-colors cursor-pointer"
            >
              <Bot className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
              <span>Plivexa Guided Assistant</span>
            </button>
          </div>
        </div>

        {/* Interactive Guided AI Assistant Panel */}
        <AnimatePresence>
          {assistantOpen && (
            <motion.div
              role="dialog"
              aria-label="Plivexa Guided Enquiry Assistant"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="fixed bottom-5 left-4 right-4 md:absolute md:bottom-auto md:right-auto md:left-4 lg:left-10 xl:left-24 md:top-[calc(50%+38px)] z-50 md:w-[340px] bg-white border border-[#E5E5E5] rounded-[8px] shadow-[0_20px_50px_rgba(23,23,23,0.16)] overflow-hidden text-left"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-[#F7F7F7] border-b border-[#E5E5E5]">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
                  <span className="text-[13px] font-bold text-[#171717]">
                    Plivexa Guided Assistant
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(false)}
                  aria-label="Close guided assistant"
                  className="p-1 rounded text-[#666666] hover:text-[#171717] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4">
                <p className="text-[13.5px] leading-[1.5] text-[#171717] font-medium">
                  Welcome to Plivexa Technologies. What kind of technology
                  solution are you exploring?
                </p>
                <p className="text-[11.5px] text-[#666666] mt-1">
                  Select an option to prefill your project estimate:
                </p>

                <div className="mt-3 space-y-1.5">
                  {ASSISTANT_OPTIONS.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleOpenEstimator(opt.projectType)}
                      className="group w-full flex items-center justify-between px-3 py-2 rounded-[4px] border border-[#E5E5E5] bg-white hover:border-[#E32636] hover:bg-[#F7F7F7] text-left text-[13px] font-medium text-[#171717] transition-colors cursor-pointer"
                    >
                      <span>{opt.label}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#999999] group-hover:text-[#E32636] group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Multi-Step Project Estimator Modal */}
      <ProjectEstimatorModal
        key={`${estimatorOpen}-${prefilledType ?? 'none'}`}
        isOpen={estimatorOpen}
        initialProjectType={prefilledType}
        onClose={() => setEstimatorOpen(false)}
      />
    </section>
  );
}
