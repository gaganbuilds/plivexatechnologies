import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Mail,
  Plus,
  X,
} from 'lucide-react';
import { Container } from './ui/Container';

const INQUIRY_CATEGORIES = [
  'AI Native Development',
  'Software Development',
  'AI Consulting',
  'Enterprise Product Development',
  'Business Transformation',
  'Strategic Partnership',
  'Other',
] as const;

const ALLOWED_EXTENSIONS = [
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.png',
  '.jpg',
  '.jpeg',
  '.zip',
];

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const OFFICIAL_EMAIL = 'contact@plivexatechnologies.site';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ProjectInquirySection() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'no-backend' | 'error'
  >('idle');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(e.target.files ?? []);
    if (incoming.length === 0) return;

    const validFiles: File[] = [];
    const errors: string[] = [];

    for (const file of incoming) {
      const lower = file.name.toLowerCase();
      const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!hasValidExt) {
        errors.push(
          `"${file.name}" has an unsupported format. Allowed: PDF, DOC/DOCX, XLS/XLSX, PNG/JPG, ZIP.`
        );
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        errors.push(`"${file.name}" exceeds the 10 MB size limit.`);
        continue;
      }
      const alreadyAdded = files.some(
        (existing) =>
          existing.name === file.name && existing.size === file.size
      );
      if (!alreadyAdded) {
        validFiles.push(file);
      }
    }

    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles]);
    }
    setFileError(errors.join(' '));
    e.target.value = '';
  };

  const removeFile = (indexToRemove: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    setFileError('');
  };

  const validateForm = (): boolean => {
    if (!selectedCategory) {
      setFormError('Please select a project category.');
      return false;
    }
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
      setFormError('Please provide a brief description of your project.');
      return false;
    }
    setFormError('');
    return true;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry (${selectedCategory}) — ${fullName.trim()}`
    );
    const bodyLines = [
      `Category: ${selectedCategory}`,
      `Full Name: ${fullName.trim()}`,
      companyName.trim() ? `Company Name: ${companyName.trim()}` : null,
      `Business Email: ${businessEmail.trim()}`,
      phoneNumber.trim() ? `Phone Number: ${phoneNumber.trim()}` : null,
      ``,
      `Project Description:`,
      description.trim(),
      files.length > 0
        ? `\nSelected Attachments (please attach manually in your email client):\n${files
            .map((f) => `- ${f.name} (${formatFileSize(f.size)})`)
            .join('\n')}`
        : null,
    ].filter((line): line is string => line !== null);

    return `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setFormError('');

    try {
      const res = await fetch('/api/enquiries/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: businessEmail.trim(),
          phoneNumber: phoneNumber.trim(),
          companyName: companyName.trim(),
          subject: selectedCategory || 'Homepage Contact Inquiry',
          message: description.trim(),
          sourcePage:
            typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const emailEndpoint = import.meta.env.VITE_INQUIRY_API_URL as string | undefined;
      if (emailEndpoint) {
        const payload = new FormData();
        payload.append('category', selectedCategory);
        payload.append('fullName', fullName.trim());
        payload.append('companyName', companyName.trim());
        payload.append('businessEmail', businessEmail.trim());
        payload.append('phoneNumber', phoneNumber.trim());
        payload.append('description', description.trim());
        for (const file of files) {
          payload.append('attachments', file);
        }
        fetch(emailEndpoint, { method: 'POST', body: payload }).catch(() => {});
      }

      setSubmitStatus('success');
      setSelectedCategory('');
      setFullName('');
      setCompanyName('');
      setBusinessEmail('');
      setPhoneNumber('');
      setDescription('');
      setFiles([]);
    } catch {
      setSubmitStatus('error');
      setFormError(
        `We could not submit your inquiry right now. Please try again or email ${OFFICIAL_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="project-inquiry-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-t border-[#E5E5E5] scroll-mt-[80px]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading + Supporting Paragraph */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2
              id="project-inquiry-heading"
              className="text-[34px] sm:text-[42px] lg:text-[48px] font-extrabold uppercase leading-[1.04] tracking-[-0.025em] text-[#171717]"
            >
              LOOKING FOR A{' '}
              <span className="text-[#E32636]">TECHNOLOGY PARTNER?</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-[#707070] max-w-[460px]">
              Have a project in mind? Tell us what you&apos;re looking to build.
              Our team will review your requirements and help you identify the
              right technology approach. You can also reach us directly at{' '}
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="font-semibold text-[#171717] underline decoration-[#E5E5E5] underline-offset-4 hover:text-[#E32636] hover:decoration-[#E32636] transition-colors"
              >
                {OFFICIAL_EMAIL}
              </a>
              .
            </p>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 w-full">
          {submitStatus === 'success' ? (
            <div
              role="status"
              className="rounded-[12px] border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center"
            >
              <CheckCircle2
                className="w-10 h-10 text-[#E32636] mx-auto mb-3"
                aria-hidden="true"
              />
              <h3 className="text-[22px] font-semibold text-[#171717]">
                Thank you for reaching out!
              </h3>
              <p className="mt-2 text-[15px] text-[#666666]">
                Our team has received your project inquiry and will get back to
                you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitStatus('idle')}
                className="mt-6 inline-flex items-center justify-center px-6 h-[44px] rounded-[8px] border border-[#E5E5E5] bg-white text-[14px] font-semibold text-[#171717] hover:border-[#E32636] hover:text-[#E32636] transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Category Pills */}
              <div>
                <p className="text-[18px] sm:text-[20px] font-medium text-[#171717] mb-4">
                  Get in touch with us regarding:
                </p>
                <div
                  role="radiogroup"
                  aria-label="Project inquiry category"
                  className="flex flex-wrap gap-2.5"
                >
                  {INQUIRY_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => {
                          setSelectedCategory(category);
                          setFormError('');
                          if (submitStatus === 'no-backend') {
                            setSubmitStatus('idle');
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.04em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2 ${
                          isActive
                            ? 'bg-[#E32636] text-white'
                            : 'bg-[#F3F4F6] text-[#171717] hover:bg-[#E5E5E5]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Underline Input Fields */}
              <div className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="inquiry-full-name"
                    className="block text-[13px] font-medium text-[#707070] mb-1"
                  >
                    Full Name <span className="text-[#E32636]">*</span>
                  </label>
                  <input
                    id="inquiry-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-transparent border-0 border-b border-[#E5E5E5] focus:border-[#E32636] focus:outline-none py-2.5 text-[15px] text-[#171717] placeholder:text-[#999999] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-company"
                    className="block text-[13px] font-medium text-[#707070] mb-1"
                  >
                    Company Name
                  </label>
                  <input
                    id="inquiry-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Enter your company name"
                    className="w-full bg-transparent border-0 border-b border-[#E5E5E5] focus:border-[#E32636] focus:outline-none py-2.5 text-[15px] text-[#171717] placeholder:text-[#999999] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-[13px] font-medium text-[#707070] mb-1"
                  >
                    Business Email <span className="text-[#E32636]">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    placeholder="Enter your business email"
                    className="w-full bg-transparent border-0 border-b border-[#E5E5E5] focus:border-[#E32636] focus:outline-none py-2.5 text-[15px] text-[#171717] placeholder:text-[#999999] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-[13px] font-medium text-[#707070] mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Enter your contact number (with country code)"
                    className="w-full bg-transparent border-0 border-b border-[#E5E5E5] focus:border-[#E32636] focus:outline-none py-2.5 text-[15px] text-[#171717] placeholder:text-[#999999] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-description"
                    className="block text-[13px] font-medium text-[#707070] mb-1"
                  >
                    Brief Description of Your Project{' '}
                    <span className="text-[#E32636]">*</span>
                  </label>
                  <textarea
                    id="inquiry-description"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell us about your business requirements, project goals, expected functionality or challenges you want to solve..."
                    className="w-full bg-transparent border-0 border-b border-[#E5E5E5] focus:border-[#E32636] focus:outline-none py-2.5 text-[15px] text-[#171717] placeholder:text-[#999999] transition-colors resize-y"
                  />
                </div>
              </div>

              {/* File Upload Area */}
              <div className="mt-7">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept={ALLOWED_EXTENSIONS.join(',')}
                  onChange={handleFileChange}
                  aria-label="Attach project files"
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 border border-dashed border-[#CCCCCC] hover:border-[#E32636] rounded-[4px] py-4 px-5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#171717] hover:text-[#E32636] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
                >
                  <span>ATTACH PROJECT FILES</span>
                  <Plus className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
                </button>
                <p className="mt-1.5 text-[12px] text-[#707070]">
                  Supported: PDF, DOC/DOCX, XLS/XLSX, PNG/JPG, ZIP (max 10 MB
                  per file).
                </p>

                {fileError && (
                  <p role="alert" className="mt-2 text-[13px] text-[#E32636]">
                    {fileError}
                  </p>
                )}

                {files.length > 0 && (
                  <ul
                    aria-label="Attached project files"
                    className="mt-3 space-y-2"
                  >
                    {files.map((file, idx) => (
                      <li
                        key={`${file.name}-${file.size}-${idx}`}
                        className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-[4px] bg-[#F7F7F7] border border-[#E5E5E5] text-[13px]"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText
                            className="w-4 h-4 text-[#E32636] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate font-medium text-[#171717]">
                            {file.name}
                          </span>
                          <span className="text-[#707070] shrink-0">
                            ({formatFileSize(file.size)})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          aria-label={`Remove ${file.name}`}
                          className="p-1 text-[#707070] hover:text-[#E32636] transition-colors cursor-pointer shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Privacy Policy Agreement */}
              <p className="mt-6 text-center text-[13.5px] text-[#707070]">
                By submitting this inquiry, you agree to our{' '}
                <a
                  href={`mailto:${OFFICIAL_EMAIL}?subject=Privacy%20Policy%20Enquiry`}
                  className="font-semibold text-[#171717] underline decoration-[#CCCCCC] underline-offset-4 hover:text-[#E32636] hover:decoration-[#E32636] transition-colors"
                >
                  Privacy Policy
                </a>
                .
              </p>

              {/* Validation / Submission Feedback */}
              {formError && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-[8px] border border-[#E32636]/40 bg-[#E32636]/5 px-4 py-3 text-[13.5px] text-[#E32636]"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {submitStatus === 'no-backend' && (
                <div
                  role="status"
                  className="mt-5 rounded-[8px] border border-[#E5E5E5] bg-[#F7F7F7] p-4 text-[13.5px] text-[#171717]"
                >
                  <p className="font-semibold">
                    Direct backend submission endpoint is not yet connected.
                  </p>
                  <p className="mt-1 text-[#666666]">
                    Your form details are validated and preserved. Send your
                    inquiry directly to{' '}
                    <span className="font-medium text-[#171717]">
                      {OFFICIAL_EMAIL}
                    </span>{' '}
                    using your email client:
                  </p>
                  <a
                    href={buildMailtoHref()}
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-[6px] bg-[#171717] hover:bg-[#E32636] text-white text-[13px] font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Pre-filled Email</span>
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-7 flex justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center justify-center gap-2.5 px-8 h-[48px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[14px] font-semibold uppercase tracking-[0.05em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
                >
                  <span>
                    {isSubmitting ? 'SENDING INQUIRY...' : 'SEND PROJECT INQUIRY'}
                  </span>
                  {!isSubmitting && (
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </form>
          )}
          </div>
        </div>
      </Container>
    </section>
  );
}
