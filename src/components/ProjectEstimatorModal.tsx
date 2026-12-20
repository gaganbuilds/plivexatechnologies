import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export type ProjectTypeOption =
  | 'AI Application'
  | 'Custom Software'
  | 'SaaS Platform'
  | 'Workflow Automation'
  | 'Technology Partnership';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  initialProjectType?: ProjectTypeOption | null;
  onClose: () => void;
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  'AI Application',
  'Custom Software',
  'SaaS Platform',
  'Workflow Automation',
  'Technology Partnership',
];

const SERVICE_OPTIONS = [
  'AI / LLM Integration',
  'Web & Mobile App',
  'API & System Integration',
  'Cloud & DevOps',
  'Data & Analytics Pipeline',
  'UI/UX Architecture',
];

const TIMELINE_OPTIONS = [
  '1–2 months (MVP / Discovery)',
  '3–4 months',
  '4–6 months',
  '6+ months / Ongoing',
];

const BUDGET_OPTIONS = [
  '$15k – $30k',
  '$30k – $75k',
  '$75k – $150k',
  '$150k+',
  'To be discussed',
];

export function ProjectEstimatorModal({
  isOpen,
  initialProjectType = null,
  onClose,
}: ProjectEstimatorModalProps) {
  const [step, setStep] = useState(initialProjectType ? 2 : 1);
  const [projectType, setProjectType] = useState<ProjectTypeOption | ''>(
    initialProjectType ?? ''
  );
  const [services, setServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
    setError('');
  };

  const handleNext = () => {
    if (step === 1 && !projectType) {
      setError('Please select a project type to continue.');
      return;
    }
    if (step === 2 && services.length === 0) {
      setError('Please select at least one capability or service.');
      return;
    }
    if (step === 3 && !timeline) {
      setError('Please select an approximate timeline.');
      return;
    }
    if (step === 4 && !budget) {
      setError('Please select an estimated budget range.');
      return;
    }
    setError('');
    setStep((s) => Math.min(5, s + 1));
  };

  const buildSummaryText = () =>
    [
      `Plivexa Technologies — Project Estimate Request`,
      `Project Type: ${projectType}`,
      `Capabilities: ${services.join(', ')}`,
      `Timeline: ${timeline}`,
      `Budget Range: ${budget}`,
      `Name: ${name.trim()}`,
      `Work Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      company.trim() ? `Company: ${company.trim()}` : null,
      notes.trim() ? `Project Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const validateContact = () => {
    if (!name.trim()) {
      setError('Please enter your name.');
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmitEnquiry = async () => {
    if (isSubmitting) return;
    if (!validateContact()) return;

    setIsSubmitting(true);
    setError('');

    const calculatedEstimate = `${budget || 'To be discussed'} (${timeline || 'Flexible timeline'})`;
    const estimateDetails = {
      source: 'Estimate Your Project',
      projectType,
      requiredServices: services,
      timeline,
      estimatedBudget: budget,
      calculatedEstimate,
      notes: notes.trim(),
    };

    const fullDescription = [
      notes.trim() ? notes.trim() : `Project Estimate Request for ${projectType}`,
      '',
      `Project Type: ${projectType}`,
      `Required Capabilities: ${services.join(', ')}`,
      `Timeline: ${timeline}`,
      `Estimated Budget: ${budget}`,
    ].join('\n');

    try {
      const res = await fetch('/api/enquiries/project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name.trim(),
          businessEmail: email.trim(),
          phoneNumber: phone.trim(),
          companyName: company.trim(),
          budget,
          description: fullDescription,
          enquiryCategory: 'Project Estimate',
          sourceType: 'project_estimate',
          sourcePageUrl:
            typeof window !== 'undefined' ? window.location.href : '/',
          estimateDetails,
        }),
      });

      if (!res.ok) {
        throw new Error('Submission failed');
      }

      const webhookEndpoint = import.meta.env.VITE_INQUIRY_API_URL as
        | string
        | undefined;
      if (webhookEndpoint) {
        const payload = new FormData();
        payload.append('source', 'Estimate Your Project');
        payload.append('projectType', projectType);
        payload.append('services', services.join(', '));
        payload.append('timeline', timeline);
        payload.append('budget', budget);
        payload.append('fullName', name.trim());
        payload.append('businessEmail', email.trim());
        payload.append('phoneNumber', phone.trim());
        payload.append('companyName', company.trim());
        payload.append('description', fullDescription);
        fetch(webhookEndpoint, { method: 'POST', body: payload }).catch(() => {});
      }

      setSubmitted(true);
    } catch {
      setError('Unable to submit your enquiry right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!validateContact()) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Unable to copy automatically.');
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    setStep(initialProjectType ? 2 : 1);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="estimator-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4"
          onClick={handleResetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[580px] bg-white border border-[#E5E5E5] rounded-[8px] shadow-[0_24px_64px_rgba(0,0,0,0.18)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E5] bg-[#F7F7F7]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E32636]">
                  {submitted ? 'Enquiry Submitted' : `Step ${step} of 5`}
                </p>
                <h2
                  id="estimator-modal-title"
                  className="text-[18px] font-bold text-[#171717]"
                >
                  Estimate Your Project
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close project estimator"
                className="p-2 rounded-[4px] text-[#666666] hover:text-[#171717] hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-[#E5E5E5]">
              <div
                className="h-full bg-[#E32636] transition-all duration-300"
                style={{ width: `${submitted ? 100 : (step / 5) * 100}%` }}
              />
            </div>

            {/* Body */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-[19px] font-semibold text-[#171717]">
                    Project Enquiry Received
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#555555] max-w-[440px] mx-auto">
                    Your project requirements have been submitted successfully.
                    Our team will review your details and get in touch with you.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="px-6 py-2.5 rounded-[4px] bg-[#171717] text-white text-[14px] font-semibold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {step === 1 && (
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#171717] mb-3">
                        1. What type of solution are you planning to build?
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {PROJECT_TYPES.map((type) => {
                          const active = projectType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => {
                                setProjectType(type);
                                setError('');
                              }}
                              className={`text-left px-4 py-3 rounded-[4px] border text-[14px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#E32636] bg-[#E32636]/5 text-[#E32636]'
                                  : 'border-[#E5E5E5] bg-white text-[#171717] hover:border-[#171717]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#171717] mb-3">
                        2. Select required capabilities or services
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {SERVICE_OPTIONS.map((service) => {
                          const active = services.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              className={`flex items-center justify-between text-left px-4 py-3 rounded-[4px] border text-[14px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#E32636] bg-[#E32636]/5 text-[#E32636]'
                                  : 'border-[#E5E5E5] bg-white text-[#171717] hover:border-[#171717]'
                              }`}
                            >
                              <span>{service}</span>
                              {active && <Check className="w-4 h-4 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#171717] mb-3">
                        3. Approximate project timeline
                      </h3>
                      <div className="space-y-2.5">
                        {TIMELINE_OPTIONS.map((opt) => {
                          const active = timeline === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setTimeline(opt);
                                setError('');
                              }}
                              className={`w-full text-left px-4 py-3 rounded-[4px] border text-[14px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#E32636] bg-[#E32636]/5 text-[#E32636]'
                                  : 'border-[#E5E5E5] bg-white text-[#171717] hover:border-[#171717]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#171717] mb-3">
                        4. Estimated budget range
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {BUDGET_OPTIONS.map((opt) => {
                          const active = budget === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setBudget(opt);
                                setError('');
                              }}
                              className={`text-left px-4 py-3 rounded-[4px] border text-[14px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#E32636] bg-[#E32636]/5 text-[#E32636]'
                                  : 'border-[#E5E5E5] bg-white text-[#171717] hover:border-[#171717]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="space-y-3.5">
                      <h3 className="text-[16px] font-semibold text-[#171717]">
                        5. Your contact details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[12.5px] font-medium text-[#666666] mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Morgan"
                            className="w-full px-3.5 py-2.5 text-[14px] border border-[#E5E5E5] rounded-[4px] focus:outline-none focus:border-[#E32636]"
                          />
                        </div>
                        <div>
                          <label className="block text-[12.5px] font-medium text-[#666666] mb-1">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full px-3.5 py-2.5 text-[14px] border border-[#E5E5E5] rounded-[4px] focus:outline-none focus:border-[#E32636]"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[12.5px] font-medium text-[#666666] mb-1">
                            Phone Number (optional)
                          </label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 99800 24685"
                            className="w-full px-3.5 py-2.5 text-[14px] border border-[#E5E5E5] rounded-[4px] focus:outline-none focus:border-[#E32636]"
                          />
                        </div>
                        <div>
                          <label className="block text-[12.5px] font-medium text-[#666666] mb-1">
                            Company (optional)
                          </label>
                          <input
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Organization name"
                            className="w-full px-3.5 py-2.5 text-[14px] border border-[#E5E5E5] rounded-[4px] focus:outline-none focus:border-[#E32636]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[12.5px] font-medium text-[#666666] mb-1">
                          Project Summary (optional)
                        </label>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Briefly describe your goals or key requirements..."
                          className="w-full px-3.5 py-2 text-[14px] border border-[#E5E5E5] rounded-[4px] focus:outline-none focus:border-[#E32636]"
                        />
                      </div>
                      <div className="p-3 rounded-[6px] bg-[#F9F9FA] border border-[#E5E5E5] text-[12.5px] text-[#555555]">
                        <span className="font-semibold text-[#171717]">
                          Estimate Summary:
                        </span>{' '}
                        {projectType} • {services.length} capabilities • {timeline} •{' '}
                        <span className="font-semibold text-[#E32636]">
                          {budget}
                        </span>
                      </div>
                    </div>
                  )}

                  {error && (
                    <p
                      role="alert"
                      className="mt-4 text-[13px] font-medium text-[#E32636]"
                    >
                      {error}
                    </p>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            {!submitted && (
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-[#E5E5E5] bg-[#F7F7F7]">
                {step > 1 ? (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => {
                      setError('');
                      setStep((s) => s - 1);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-medium text-[#171717] hover:text-[#E32636] disabled:opacity-50 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-[12.5px] text-[#666666]">
                    Takes 2–3 minutes
                  </span>
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[4px] border border-[#E5E5E5] bg-white hover:border-[#171717] text-[#171717] text-[13.5px] font-medium transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#E32636]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleSubmitEnquiry}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#E32636] hover:bg-[#C8192E] disabled:opacity-60 text-white text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {isSubmitting ? 'Submitting...' : 'Submit Project Enquiry'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
