import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { IndustrySolutionConfig } from '../../data/industrySolutions';
import { Container } from '../ui/Container';

interface IndustryFAQProps {
  industry: IndustrySolutionConfig;
}

const OFFICIAL_EMAIL = 'contact@plivexatechnologies.site';

export function IndustryFAQ({ industry }: IndustryFAQProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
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

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/industries/${industry.slug}`;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Industry Enquiry: ${industry.name} (${industry.slug})`
    );
    const lines = [
      `Industry: ${industry.name}`,
      `Industry Slug: ${industry.slug}`,
      `Page URL: ${pageUrl}`,
      `Full Name: ${fullName.trim()}`,
      `Business Email: ${businessEmail.trim()}`,
      companyName.trim() ? `Company Name: ${companyName.trim()}` : null,
      phoneNumber.trim() ? `Phone Number: ${phoneNumber.trim()}` : null,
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
          description: description.trim(),
          enquiryCategory: 'Industry Solutions',
          industryName: industry.name,
          industrySlug: industry.slug,
          sourcePageUrl: pageUrl,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const endpoint = import.meta.env.VITE_INQUIRY_API_URL as string | undefined;
      if (endpoint) {
        const payload = new FormData();
        payload.append('industry', industry.name);
        payload.append('industrySlug', industry.slug);
        payload.append('pageUrl', pageUrl);
        payload.append('fullName', fullName.trim());
        payload.append('businessEmail', businessEmail.trim());
        payload.append('companyName', companyName.trim());
        payload.append('phoneNumber', phoneNumber.trim());
        payload.append('description', description.trim());
        fetch(endpoint, { method: 'POST', body: payload }).catch(() => {});
      }

      setSubmitStatus('success');
      setFullName('');
      setBusinessEmail('');
      setCompanyName('');
      setPhoneNumber('');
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
      id="industry-enquiry"
      aria-labelledby="industry-faq-heading"
      className="w-full bg-white py-10 md:py-12 lg:py-14"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Industry-Specific FAQ Accordion */}
          <div className="lg:col-span-6">
            <span
              className="block w-8 h-[3px] bg-[#E32636] mb-3.5"
              aria-hidden="true"
            />
            <h2
              id="industry-faq-heading"
              className="text-[26px] sm:text-[32px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
            >
              Frequently asked questions
            </h2>

            <div className="mt-6 space-y-3">
              {industry.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="border border-[#E5E5E5] rounded-[12px] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                    >
                      <span className="text-[15px] font-semibold text-[#171717] leading-[1.4]">
                        {faq.question}
                      </span>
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
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-[14px] leading-[1.6] text-[#666666] border-t border-[#F0F0F0] pt-3">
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

          {/* Right: Industry Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#F9F9FA] border border-[#E5E5E5] rounded-[16px] p-6 sm:p-8">
              <h3 className="text-[22px] sm:text-[24px] font-semibold text-[#171717] leading-[1.25]">
                Get in touch
              </h3>
              <p className="mt-1.5 text-[14px] text-[#666666]">
                Tell us about your {industry.name} project. Our team will get back
                to you shortly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <input type="hidden" name="industry" value={industry.name} />
                <input type="hidden" name="industrySlug" value={industry.slug} />
                <input type="hidden" name="pageUrl" value={pageUrl} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ind-full-name"
                      className="block text-[12.5px] font-semibold text-[#333333] mb-1.5"
                    >
                      Full Name <span className="text-[#E32636]">*</span>
                    </label>
                    <input
                      id="ind-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#DCDCDC] bg-white text-[14px] text-[#171717] placeholder:text-[#999999] focus:outline-none focus:border-[#E32636]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ind-email"
                      className="block text-[12.5px] font-semibold text-[#333333] mb-1.5"
                    >
                      Business Email <span className="text-[#E32636]">*</span>
                    </label>
                    <input
                      id="ind-email"
                      type="email"
                      required
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#DCDCDC] bg-white text-[14px] text-[#171717] placeholder:text-[#999999] focus:outline-none focus:border-[#E32636]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ind-company"
                      className="block text-[12.5px] font-semibold text-[#333333] mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="ind-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company name"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#DCDCDC] bg-white text-[14px] text-[#171717] placeholder:text-[#999999] focus:outline-none focus:border-[#E32636]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ind-phone"
                      className="block text-[12.5px] font-semibold text-[#333333] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="ind-phone"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+91 99800 24685"
                      className="w-full h-[42px] px-3.5 rounded-[8px] border border-[#DCDCDC] bg-white text-[14px] text-[#171717] placeholder:text-[#999999] focus:outline-none focus:border-[#E32636]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ind-desc"
                    className="block text-[12.5px] font-semibold text-[#333333] mb-1.5"
                  >
                    Project Description <span className="text-[#E32636]">*</span>
                  </label>
                  <textarea
                    id="ind-desc"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={`Tell us about your ${industry.name} goals and requirements...`}
                    className="w-full p-3.5 rounded-[8px] border border-[#DCDCDC] bg-white text-[14px] text-[#171717] placeholder:text-[#999999] focus:outline-none focus:border-[#E32636] resize-y"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 rounded-[8px] bg-[#E32636]/[0.06] border border-[#E32636]/25 text-[13px] text-[#B91C1C]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                {submitStatus === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 rounded-[8px] bg-emerald-50 border border-emerald-200 text-[13px] text-emerald-900"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" aria-hidden="true" />
                    <span>
                      Thank you! Your {industry.name} enquiry has been submitted.
                    </span>
                  </div>
                )}

                {submitStatus === 'no-backend' && (
                  <div
                    role="status"
                    className="p-3.5 rounded-[8px] bg-[#F7F7F7] border border-[#E5E5E5] text-[13px] text-[#333333]"
                  >
                    <p>
                      Direct form submission endpoint is not configured on this
                      preview. Click below to send your enquiry directly via
                      email:
                    </p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-2.5 inline-flex items-center gap-2 font-semibold text-[#E32636] hover:underline"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Email {OFFICIAL_EMAIL}</span>
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 h-[46px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] disabled:opacity-60 text-white text-[14.5px] font-semibold transition-colors cursor-pointer"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
