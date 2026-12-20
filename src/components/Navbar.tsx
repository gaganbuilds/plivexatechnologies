import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  Building2,
  ChevronDown,
  Cpu,
  GraduationCap,
  Layers,
  Menu,
  Play,
  ShoppingBag,
  Sprout,
  Truck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { INDUSTRY_SOLUTIONS_LIST } from '../data/industrySolutions';
import { SERVICE_CATEGORIES_GROUPED } from '../data/services';
import { TECHNOLOGY_GROUPS } from '../data/technologies';
import { navigateTo } from '../utils/navigation';
import { Container } from './ui/Container';
import { PrimaryButton } from './ui/Button';

interface NavItem {
  label: string;
  href: string;
  hasChevron: boolean;
  megaType?: 'services' | 'technologies' | 'industries';
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', hasChevron: false },
  { label: 'Services', href: '/#core-services', hasChevron: true, megaType: 'services' },
  {
    label: 'Technologies',
    href: '/#ai-innovation',
    hasChevron: true,
    megaType: 'technologies',
  },
  {
    label: 'Industries',
    href: '/#industries',
    hasChevron: true,
    megaType: 'industries',
  },
  { label: 'Case Studies', href: '/#projects', hasChevron: false },
  { label: 'About', href: '/about', hasChevron: false },
  { label: 'Contact Us', href: '/#contact', hasChevron: false },
];

function getIndustryNavIcon(slug: string) {
  const cls = 'w-4 h-4 text-[#E32636] shrink-0';
  switch (slug) {
    case 'technology-it':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'healthcare-pharmaceuticals':
      return <Activity className={cls} aria-hidden="true" />;
    case 'banking-financial-services':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'manufacturing-automotive':
      return <Layers className={cls} aria-hidden="true" />;
    case 'consumer-brands-retail':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'real-estate-infrastructure':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'education-edtech':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'entertainment-sports':
      return <Play className={cls} aria-hidden="true" />;
    case 'logistics-supply-chain':
      return <Truck className={cls} aria-hidden="true" />;
    case 'agriculture-agritech':
      return <Sprout className={cls} aria-hidden="true" />;
    default:
      return <Cpu className={cls} aria-hidden="true" />;
  }
}

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const openMenu = (label: string) => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const scheduleCloseMenu = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
      closeTimeoutRef.current = null;
    }, 160);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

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

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (href.startsWith('/')) {
      e.preventDefault();
      navigateTo(href);
    }
    handleLinkClick();
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white border-b border-[#E5E5E5]"
    >
      <Container className="h-[72px] lg:h-[80px] flex items-center justify-between gap-4">
        {/* Left: Plivexa Technologies Official Logo */}
        <a
          href="https://plivexatechnologies.site"
          aria-label="Plivexa Technologies Home"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] rounded-[2px] py-1"
        >
          <img
            src="/assets/plivexa-logo.png"
            alt="Plivexa Technologies"
            className="h-[34px] sm:h-[38px] lg:h-[42px] w-auto object-contain"
          />
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center lg:gap-4 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isOpen = openDropdown === item.label;

            if (item.hasChevron && item.megaType) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={scheduleCloseMenu}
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
                        onMouseEnter={() => openMenu(item.label)}
                        onMouseLeave={scheduleCloseMenu}
                        className={`fixed left-1/2 -translate-x-1/2 top-[60px] pt-5 z-50 ${
                          item.megaType === 'services'
                            ? 'w-[min(94vw,1120px)]'
                            : item.megaType === 'industries'
                            ? 'w-[min(94vw,980px)]'
                            : 'w-[min(92vw,840px)]'
                        }`}
                      >
                        <div className="bg-white rounded-[10px] border border-[#E5E5E5] shadow-[0_18px_48px_rgba(23,23,23,0.12)] p-6">
                          {item.megaType === 'services' && (
                            <div className="grid grid-cols-4 gap-6">
                              {SERVICE_CATEGORIES_GROUPED.map((group) => (
                                <div key={group.categoryId}>
                                  <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#E32636] pb-2 mb-2.5 border-b border-[#E5E5E5]">
                                    {group.categoryName}
                                  </p>
                                  <ul className="space-y-1">
                                    {group.services.map((srv) => {
                                      const href = `/services/${srv.slug}`;
                                      return (
                                        <li key={srv.slug}>
                                          <a
                                            href={href}
                                            onClick={(e) => handleNavClick(e, href)}
                                            className="block py-1.5 px-2 -mx-2 rounded-[4px] text-[13.5px] font-medium text-[#171717] hover:text-[#E32636] hover:bg-[#F7F7F7] transition-colors"
                                          >
                                            {srv.name}
                                          </a>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}

                          {item.megaType === 'technologies' && (
                            <div className="grid grid-cols-2 gap-8">
                              {TECHNOLOGY_GROUPS.map((group) => (
                                <div key={group.id}>
                                  <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#E32636] pb-2 mb-3 border-b border-[#E5E5E5]">
                                    {group.label}
                                  </p>
                                  <ul className="space-y-1.5">
                                    {group.items.map((tech) => {
                                      const href = `/technologies/${tech.slug}`;
                                      return (
                                        <li key={tech.slug}>
                                          <a
                                            href={href}
                                            onClick={(e) => handleNavClick(e, href)}
                                            className="block rounded-[6px] px-3 py-2 hover:bg-[#F7F7F7] transition-colors group"
                                          >
                                            <div className="text-[14px] font-semibold text-[#171717] group-hover:text-[#E32636] transition-colors">
                                              {tech.name}
                                            </div>
                                            <div className="text-[12.5px] text-[#666666] mt-0.5 leading-snug">
                                              {tech.shortDescription}
                                            </div>
                                          </a>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}

                          {item.megaType === 'industries' && (
                            <div>
                              <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#E32636] pb-2 mb-3 border-b border-[#E5E5E5]">
                                Industry Solutions
                              </p>
                              <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                                {INDUSTRY_SOLUTIONS_LIST.map((ind) => {
                                  const href = `/industries/${ind.slug}`;
                                  return (
                                    <a
                                      key={ind.slug}
                                      href={href}
                                      onClick={(e) => handleNavClick(e, href)}
                                      className="flex items-start gap-3 rounded-[6px] px-3 py-2.5 hover:bg-[#F7F7F7] transition-colors group"
                                    >
                                      <span className="mt-0.5 inline-flex items-center justify-center w-8 h-8 rounded-[6px] bg-[#E32636]/[0.08] shrink-0">
                                        {getIndustryNavIcon(ind.slug)}
                                      </span>
                                      <div>
                                        <div className="text-[14px] font-semibold text-[#171717] group-hover:text-[#E32636] transition-colors">
                                          {ind.name}
                                        </div>
                                        <div className="text-[12px] text-[#666666] mt-0.5 leading-snug line-clamp-1">
                                          {ind.hero.description}
                                        </div>
                                      </div>
                                    </a>
                                  );
                                })}
                              </div>
                            </div>
                          )}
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
                onClick={(e) => handleNavClick(e, item.href)}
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
            href="/#contact"
            onClick={(e) => handleNavClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, '/#contact')}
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

                if (item.hasChevron && item.megaType) {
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
                            className="overflow-hidden pl-3 pb-3 flex flex-col gap-1"
                          >
                            {item.megaType === 'services' &&
                              SERVICE_CATEGORIES_GROUPED.map((group) => (
                                <div key={group.categoryId} className="py-2">
                                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#E32636] mb-1.5 px-2">
                                    {group.categoryName}
                                  </p>
                                  {group.services.map((srv) => {
                                    const href = `/services/${srv.slug}`;
                                    return (
                                      <a
                                        key={srv.slug}
                                        href={href}
                                        onClick={(e) => handleNavClick(e, href)}
                                        className="block py-1.5 px-2 rounded-[2px] text-[14px] font-medium text-[#171717] hover:text-[#E32636] hover:bg-[#F7F7F7] transition-colors"
                                      >
                                        {srv.name}
                                      </a>
                                    );
                                  })}
                                </div>
                              ))}

                            {item.megaType === 'technologies' &&
                              TECHNOLOGY_GROUPS.map((group) => (
                                <div key={group.id} className="py-2">
                                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#E32636] mb-1.5 px-2">
                                    {group.label}
                                  </p>
                                  {group.items.map((tech) => {
                                    const href = `/technologies/${tech.slug}`;
                                    return (
                                      <a
                                        key={tech.slug}
                                        href={href}
                                        onClick={(e) => handleNavClick(e, href)}
                                        className="block py-1.5 px-2 rounded-[2px] text-[14px] font-medium text-[#171717] hover:text-[#E32636] hover:bg-[#F7F7F7] transition-colors"
                                      >
                                        {tech.name}
                                      </a>
                                    );
                                  })}
                                </div>
                              ))}

                            {item.megaType === 'industries' &&
                              INDUSTRY_SOLUTIONS_LIST.map((ind) => {
                                const href = `/industries/${ind.slug}`;
                                return (
                                  <a
                                    key={ind.slug}
                                    href={href}
                                    onClick={(e) => handleNavClick(e, href)}
                                    className="flex items-center gap-2.5 py-2 px-2 rounded-[4px] text-[14px] font-medium text-[#171717] hover:text-[#E32636] hover:bg-[#F7F7F7] transition-colors"
                                  >
                                    {getIndustryNavIcon(ind.slug)}
                                    <span>{ind.name}</span>
                                  </a>
                                );
                              })}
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
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center justify-between py-3.5 px-2 text-[16px] font-semibold text-[#171717] hover:text-[#E32636] border-b border-[#E5E5E5] transition-colors"
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <div className="pt-5 mt-2">
                <a
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, '/#contact')}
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
