import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ServiceConfig } from '../../data/services';
import { Container } from '../ui/Container';

interface ServiceFaqAndEnquiryProps {
  service: ServiceConfig;
}

const OFFICIAL_EMAIL = 'contact@plivexatechnologies.site';

export function ServiceFaqAndEnquiry({ service }: ServiceFaqAndEnquiryProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'no-backend' | 'error'
  >('idle');

  const validate = () => {
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(businessEmail.trim())) {
      setFormError('Please enter a valid business email address.');
      return false;
    }
    if (!description.trim()) {
      setFormError('Please tell us about your project.');
      return false;
    }
    setFormError('');
    return true;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Service Enquiry: ${service.name} (${service.category})`
    );
    const lines = [
      `Service: ${service.name}`,
      `Category: ${service.category}`,
      `Full Name: ${fullName.trim()}`,
      `Business Email: ${businessEmail.trim()}`,
      companyName.trim() ? `Company Name: ${companyName.trim()}` : null,
      phoneNumber.trim() ? `Phone Number: ${phoneNumber.trim()}` : null,
      budget.trim() ? `Project Budget: ${budget.trim()}` : null,
      '',
      'Project Description:',
      description.trim(),
    ].filter((l): l is string => l !== null);

    return `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setFormError('');

    try {
      const res = await fetch('/api/enquiries/project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          businessEmail: businessEmail.trim(),
          companyName: companyName.trim(),
          phoneNumber: phoneNumber.trim(),
          budget: budget.trim(),
          description: description.trim(),
          enquiryCategory: service.category,
          serviceName: service.name,
          serviceSlug: service.slug,
          sourcePageUrl:
            typeof window !== 'undefined'
              ? window.location.href
              : `/services/${service.slug}`,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const endpoint = import.meta.env.VITE_INQUIRY_API_URL as string | undefined;
      if (endpoint) {
        const payload = new FormData();
        payload.append('service', service.name);
        payload.append('serviceSlug', service.slug);
        payload.append('category', service.category);
        payload.append('fullName', fullName.trim());
        payload.append('businessEmail', businessEmail.trim());
        payload.append('companyName', companyName.trim());
        payload.append('phoneNumber', phoneNumber.trim());
        payload.append('budget', budget.trim());
        payload.append('description', description.trim());
        fetch(endpoint, { method: 'POST', body: payload }).catch(() => {});
      }

      setSubmitStatus('success');
      setFullName('');
      setBusinessEmail('');
      setCompanyName('');
      setPhoneNumber('');
      setBudget('');
      setDescription('');
    } catch {
      setSubmitStatus('error');
      setFormError(
        `We could not submit your enquiry right now. Please try again or email ${OFFICIAL_EMAIL}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="service-enquiry"
      aria-labelledby="service-faq-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: FAQ Accordion */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#E32636] mb-3">
              <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2
              id="service-faq-heading"
              className="text-[28px] sm:text-[34px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717] mb-7"
            >
              Got Questions? We&apos;ve Got Answers.
            </h2>

            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="border border-[#E5E5E5] rounded-[10px] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-[#171717] hover:text-[#E32636] transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#666666] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#E32636]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-[14px] leading-[1.6] text-[#666666]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Service-Bound Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#F7F7F7] border border-[#E5E5E5] rounded-[16px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#E32636]">
                  {service.category}
                </span>
                <span className="text-[12px] font-medium text-[#666666] bg-white border border-[#E5E5E5] px-2.5 py-0.5 rounded-full">
                  {service.name}
                </span>
              </div>

              <h3 className="text-[22px] sm:text-[24px] font-semibold text-[#171717]">
                Let&apos;s Build Your Solution
              </h3>
              <p className="mt-1.5 text-[14px] text-[#666666]">
                Tell us about your project, and we&apos;ll get back to you.
              </p>

              {submitStatus === 'success' ? (
                <div
                  role="status"
                  className="mt-6 rounded-[10px] border border-[#E5E5E5] bg-white p-6 text-center"
                >
                  <CheckCircle2
                    className="w-9 h-9 text-[#E32636] mx-auto mb-2.5"
                    aria-hidden="true"
                  />
                  <p className="text-[17px] font-semibold text-[#171717]">
                    Thank you for reaching out!
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#666666]">
                    Our team has received your {service.name} enquiry and will
                    get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitStatus('idle')}
                    className="mt-5 px-5 h-[40px] rounded-[8px] border border-[#E5E5E5] text-[13.5px] font-semibold text-[#171717] hover:border-[#E32636] hover:text-[#E32636] transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      aria-label="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full px-3.5 py-2.5 rounded-[8px] bg-white border border-[#E5E5E5] focus:border-[#E32636] focus:outline-none text-[14px] text-[#171717] placeholder:text-[#888888]"
                    />
                    <input
                      type="email"
                      required
                      aria-label="Business Email"
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      placeholder="Business Email *"
                      className="w-full px-3.5 py-2.5 rounded-[8px] bg-white border border-[#E5E5E5] focus:border-[#E32636] focus:outline-none text-[14px] text-[#171717] placeholder:text-[#888888]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      aria-label="Company Name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company Name"
                      className="w-full px-3.5 py-2.5 rounded-[8px] bg-white border border-[#E5E5E5] focus:border-[#E32636] focus:outline-none text-[14px] text-[#171717] placeholder:text-[#888888]"
                    />
                    <input
                      type="tel"
                      aria-label="Phone Number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Phone Number"
                      className="w-full px-3.5 py-2.5 rounded-[8px] bg-white border border-[#E5E5E5] focus:border-[#E32636] focus:outline-none text-[14px] text-[#171717] placeholder:text-[#888888]"
                    />
                  </div>

                  <input
                    type="text"
                    aria-label="Project Budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Project Budget (optional)"
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-white border border-[#E5E5E5] focus:border-[#E32636] focus:outline-none text-[14px] text-[#171717] placeholder:text-[#888888]"
                  />

                  <textarea
                    rows={4}
                    required
                    aria-label="Project Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={`Tell us about your ${service.name} project... *`}
                    className="w-full px-3.5 py-2.5 rounded-[8px] bg-white border border-[#E5E5E5] focus:border-[#E32636] focus:outline-none text-[14px] text-[#171717] placeholder:text-[#888888] resize-y"
                  />

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-[8px] border border-[#E32636]/40 bg-[#E32636]/5 px-3.5 py-2.5 text-[13px] text-[#E32636]"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {submitStatus === 'no-backend' && (
                    <div
                      role="status"
                      className="rounded-[8px] border border-[#E5E5E5] bg-white p-3.5 text-[13px] text-[#171717]"
                    >
                      <p className="font-semibold">
                        Direct backend submission endpoint is not yet connected.
                      </p>
                      <p className="mt-1 text-[#666666]">
                        Your {service.name} enquiry is validated and ready to
                        send via your email client:
                      </p>
                      <a
                        href={buildMailtoHref()}
                        className="mt-2.5 inline-flex items-center gap-2 px-4 py-2 rounded-[6px] bg-[#171717] hover:bg-[#E32636] text-white text-[12.5px] font-semibold transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Send to {OFFICIAL_EMAIL}</span>
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full inline-flex items-center justify-center gap-2 h-[48px] rounded-full bg-[#E32636] hover:bg-[#C8192E] disabled:opacity-60 text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                    {!isSubmitting && (
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
