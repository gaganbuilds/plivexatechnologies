import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from './ui/Container';
import { PrimaryButton } from './ui/Button';

interface DropdownLink {
  label: string;
  description: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  hasChevron: boolean;
  dropdownItems?: DropdownLink[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Who We Are',
    href: '#who-we-are',
    hasChevron: true,
    dropdownItems: [
      {
        label: 'About Plivexa',
        description: 'Engineering-driven technology partner for a smarter world.',
        href: '#who-we-are',
      },
      {
        label: 'Leadership & Culture',
        description: 'Our global engineering teams and delivery standards.',
        href: '#who-we-are',
      },
      {
        label: 'Business Value',
        description: 'How we align technology with measurable outcomes.',
        href: '#business-value',
      },
    ],
  },
  {
    label: 'Featured Services',
    href: '#what-we-do',
    hasChevron: true,
    dropdownItems: [
      {
        label: 'Custom Software Engineering',
        description: 'Scalable SaaS platforms, web & mobile applications.',
        href: '#what-we-do',
      },
      {
        label: 'AI & Intelligent Automation',
        description: 'Generative AI, autonomous agents & ML systems.',
        href: '#ai-innovation',
      },
      {
        label: 'Cloud & Architecture',
        description: 'Resilient cloud-native infrastructure & modernization.',
        href: '#what-we-do',
      },
    ],
  },
  {
    label: 'Expertise',
    href: '#ai-innovation',
    hasChevron: true,
    dropdownItems: [
      {
        label: 'Generative AI & LLMs',
        description: 'Enterprise-grade AI copilots and RAG pipelines.',
        href: '#ai-innovation',
      },
      {
        label: 'Data Engineering',
        description: 'Real-time data platforms and analytics architectures.',
        href: '#ai-innovation',
      },
      {
        label: 'DevOps & Security',
        description: 'Automated CI/CD, observability, and zero-trust security.',
        href: '#what-we-do',
      },
    ],
  },
  {
    label: 'Industries',
    href: '#business-value',
    hasChevron: true,
    dropdownItems: [
      {
        label: 'FinTech & Financial Services',
        description: 'High-throughput, compliant digital banking & payments.',
        href: '#business-value',
      },
      {
        label: 'Healthcare & Life Sciences',
        description: 'AI-assisted diagnostics and interoperable health platforms.',
        href: '#business-value',
      },
      {
        label: 'Enterprise SaaS & Retail',
        description: 'Intelligent commerce and multi-tenant B2B platforms.',
        href: '#business-value',
      },
    ],
  },
  { label: 'Case Studies', href: '#case-studies', hasChevron: false },
  { label: 'Blog', href: '#blog', hasChevron: false },
  { label: 'Contact', href: '#contact', hasChevron: false },
];

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white border-b border-[#E5E5E5]"
    >
      <Container className="h-[72px] lg:h-[80px] flex items-center justify-between gap-4">
        {/* Left: Plivexa Logo & Company Name */}
        <a
          href="#top"
          aria-label="Plivexa Technologies Home"
          onClick={handleLinkClick}
          className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px] py-1"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M6 22C6 16.5 10.5 12 16 12H22V8C22 5.79086 20.2091 4 18 4H10C6.68629 4 4 6.68629 4 10V22C4 23.1046 4.89543 24 6 24C6 24 6 23.1046 6 22Z"
              stroke="#E32636"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="17.5" cy="18.5" r="4.5" stroke="#E32636" strokeWidth="2.2" />
          </svg>
          <span className="text-[19px] sm:text-[20px] tracking-[-0.02em] text-[#171717] leading-none whitespace-nowrap">
            <span className="font-bold">Plivexa</span>{' '}
            <span className="font-medium text-[#171717]/90">Technologies</span>
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center lg:gap-4 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isOpen = openDropdown === item.label;

            if (item.hasChevron && item.dropdownItems) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] xl:text-[16px] font-medium transition-colors duration-200 py-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px] ${
                      isOpen ? 'text-[#E32636]' : 'text-[#171717] hover:text-[#E32636]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E32636]' : 'text-[#666666]'
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-0 top-full pt-1.5 w-[310px] z-50"
                      >
                        <div className="bg-white rounded-[2px] border border-[#E5E5E5] shadow-[0_10px_28px_rgba(23,23,23,0.08)] p-2">
                          {item.dropdownItems.map((subItem) => (
                            <a
                              key={subItem.label}
                              href={subItem.href}
                              onClick={handleLinkClick}
                              className="block rounded-[2px] px-3.5 py-2.5 hover:bg-[#F7F7F7] transition-colors group"
                            >
                              <div className="text-[14px] font-semibold text-[#171717] group-hover:text-[#E32636] transition-colors">
                                {subItem.label}
                              </div>
                              <div className="text-[12.5px] text-[#666666] mt-0.5 leading-snug">
                                {subItem.description}
                              </div>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
                className="inline-flex items-center whitespace-nowrap text-[15px] xl:text-[16px] font-medium text-[#171717] hover:text-[#E32636] transition-colors duration-200 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px]"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Prominent Red Enquire Now CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <PrimaryButton
            href="#contact"
            onClick={handleLinkClick}
            className="h-[44px] px-6 text-[15px] whitespace-nowrap"
          >
            Enquire Now
          </PrimaryButton>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-[2px] text-[#171717] hover:text-[#E32636] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </Container>

      {/* Mobile Slide-Down Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden fixed inset-x-0 top-[72px] bg-white z-40 overflow-y-auto border-t border-[#E5E5E5]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-4 sm:px-6 py-5 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isExpanded = mobileExpanded === item.label;

                if (item.hasChevron && item.dropdownItems) {
                  return (
                    <div key={item.label} className="border-b border-[#E5E5E5] last:border-none">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                        className="w-full flex items-center justify-between py-3.5 px-2 text-left text-[16px] font-semibold text-[#171717] hover:text-[#E32636] transition-colors cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#666666] transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#E32636]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-4 pb-3 flex flex-col gap-1"
                          >
                            {item.dropdownItems.map((subItem) => (
                              <a
                                key={subItem.label}
                                href={subItem.href}
                                onClick={handleLinkClick}
                                className="block py-2 px-3 rounded-[2px] hover:bg-[#F7F7F7] transition-colors"
                              >
                                <div className="text-[14.5px] font-medium text-[#171717]">
                                  {subItem.label}
                                </div>
                                <div className="text-[12.5px] text-[#666666]">
                                  {subItem.description}
                                </div>
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between py-3.5 px-2 text-[16px] font-semibold text-[#171717] hover:text-[#E32636] border-b border-[#E5E5E5] transition-colors"
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <div className="pt-5 mt-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="flex items-center justify-center w-full h-[48px] rounded-[8px] bg-[#E32636] hover:bg-[#C8192E] text-white text-[15px] font-semibold transition-colors cursor-pointer"
                >
                  Enquire Now
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
