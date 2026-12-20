import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Briefcase,
  Code2,
  Eye,
  Gem,
  Globe,
  Layers,
  Lightbulb,
  Rocket,
  User,
  Users,
  Workflow,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { SiteFooter } from '../components/SiteFooter';
import { Container } from '../components/ui/Container';
import {
  ABOUT_CORE_EXPERTISE,
  ABOUT_DIFFERENTIATORS,
  ABOUT_IMPACT_METRICS,
  ABOUT_MISSION_VISION_VALUES,
  ABOUT_TEAM_PLACEHOLDERS,
  type AboutExpertiseItem,
  type AboutImpactMetric,
  type AboutPillarCard,
} from '../data/aboutData';
import { navigateTo } from '../utils/navigation';

function PillarIcon({ type }: { type: AboutPillarCard['icon'] }) {
  const cls = 'w-5 h-5 text-[#E32636]';
  switch (type) {
    case 'rocket':
      return <Rocket className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'diamond':
      return <Gem className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
}

function ExpertiseIcon({ type }: { type: AboutExpertiseItem['icon'] }) {
  const cls = 'w-5 h-5 text-[#E32636]';
  switch (type) {
    case 'brain':
      return <BrainCircuit className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function ImpactIcon({ type }: { type: AboutImpactMetric['icon'] }) {
  const cls = 'w-5 h-5 text-[#E32636] mx-auto mb-2.5';
  switch (type) {
    case 'briefcase':
      return <Briefcase className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] overflow-x-hidden flex flex-col">
      {/* Section 1: Global Navbar */}
      <Navbar />

      <main className="flex-1 bg-white">
        {/* Section 2: Hero — Building a Smarter Tomorrow with Technology */}
        <section
          aria-labelledby="about-hero-heading"
          className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-[#E5E5E5] text-[12px] font-semibold text-[#171717] mb-5">
                  <span className="w-2 h-2 rounded-full bg-[#E32636]" aria-hidden="true" />
                  <span>About Us</span>
                </span>

                <h1
                  id="about-hero-heading"
                  className="text-[34px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#171717]"
                >
                  Building a Smarter Tomorrow with{' '}
                  <span className="text-[#E32636]">Technology</span>
                </h1>

                <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#666666] max-w-[520px]">
                  At Plivexa, we&apos;re on a mission to make cutting-edge
                  technology accessible, practical and impactful for businesses
                  of all sizes.
                </p>

                <div className="mt-8">
                  <a
                    href="#our-story"
                    className="inline-flex items-center gap-2 px-6 h-[46px] rounded-full bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
                  >
                    <span>Learn More</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 relative"
              >
                <div className="relative rounded-[16px] overflow-hidden aspect-[16/10] bg-[#F7F7F7] border border-[#E5E5E5]">
                  <img
                    src="/assets/plivexa-who-we-are.webp"
                    alt="Plivexa Technologies modern corporate headquarters"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Section 3: Our Story — From a Vision to a Technology Powerhouse */}
        <section
          id="our-story"
          aria-labelledby="our-story-heading"
          className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="rounded-[16px] overflow-hidden aspect-[16/10] bg-[#F7F7F7] border border-[#E5E5E5]">
                  <img
                    src="/assets/services/04-business-strategy.webp"
                    alt="Plivexa Technologies collaborative modern workspace"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2">
                <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#171717] mb-3">
                  <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
                  <span>Our Story</span>
                </div>

                <h2
                  id="our-story-heading"
                  className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
                >
                  From a Vision to a Technology Powerhouse
                </h2>

                <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#666666]">
                  Plivexa Technologies was founded with a simple yet powerful
                  vision — to bridge the gap between complex technology and real
                  business needs.
                </p>

                <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#666666]">
                  What started as a passion for innovation has grown into a
                  technology-driven journey focused on helping businesses adopt
                  smarter solutions, improve operations, and embrace the
                  possibilities of modern technology.
                </p>

                <a
                  href="#our-impact"
                  className="group inline-flex items-center gap-2 mt-6 text-[15px] font-semibold text-[#E32636] hover:text-[#C8192E] transition-colors"
                >
                  <span>Our Journey</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 4: Our Mission, Our Vision & Our Values */}
        <section
          aria-label="Mission, Vision and Values"
          className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
        >
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {ABOUT_MISSION_VISION_VALUES.map((pillar) => (
                <article
                  key={pillar.id}
                  className="bg-[#F7F7F7] border border-[#E5E5E5] rounded-[12px] p-7 sm:p-8 flex items-start gap-4"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#E32636]/10 shrink-0 mt-0.5">
                    <PillarIcon type={pillar.icon} />
                  </span>
                  <div>
                    <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#171717] leading-[1.3]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#666666]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 5: Our Approach — Innovate. Build. Empower. */}
        <section
          aria-labelledby="our-approach-heading"
          className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#171717] mb-3">
                  <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
                  <span>Our Approach</span>
                </div>

                <h2
                  id="our-approach-heading"
                  className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
                >
                  Innovate. Build. Empower.
                </h2>

                <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#666666] max-w-[540px]">
                  We believe great technology starts with understanding real
                  challenges. Our approach combines business understanding,
                  thoughtful engineering and continuous innovation to deliver
                  solutions that create meaningful value.
                </p>

                <div className="mt-7">
                  <a
                    href="/#core-services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#core-services');
                    }}
                    className="group inline-flex items-center gap-2 px-6 h-[46px] rounded-full bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[16px] overflow-hidden aspect-[16/10] bg-[#F7F7F7] border border-[#E5E5E5]">
                  <img
                    src="/assets/services/03-software-developers.webp"
                    alt="Software engineers collaborating at modern workstations"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 6: What Makes Plivexa Different? */}
        <section
          aria-labelledby="what-makes-different-heading"
          className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
        >
          <Container>
            <div className="max-w-[700px]">
              <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#171717] mb-3">
                <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
                <span>What Makes Plivexa Different</span>
              </div>
              <h2
                id="what-makes-different-heading"
                className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
              >
                Technology with Purpose. Solutions with Impact.
              </h2>
              <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#666666]">
                We bring together technical expertise, business understanding and
                a problem-solving mindset to help organizations move forward.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E5E5E5]">
              {ABOUT_DIFFERENTIATORS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`py-7 lg:py-8 ${
                    idx > 0 ? 'lg:pl-8 lg:border-l lg:border-[#E5E5E5]' : ''
                  } ${idx < 3 ? 'lg:pr-8' : ''} border-b sm:border-b-0 border-[#E5E5E5]`}
                >
                  <span className="text-[12px] font-bold tracking-[0.1em] text-[#E32636]">
                    {item.number}
                  </span>
                  <h3 className="mt-2.5 text-[18px] font-semibold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#666666]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 7: Our Core Expertise */}
        <section
          aria-labelledby="core-expertise-heading"
          className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
        >
          <Container>
            <div className="max-w-[680px]">
              <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#171717] mb-3">
                <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
                <span>Our Core Expertise</span>
              </div>
              <h2
                id="core-expertise-heading"
                className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
              >
                Where Technology Meets Possibility
              </h2>
              <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#666666]">
                Our expertise spans intelligent systems, software engineering and
                technology consulting.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ABOUT_CORE_EXPERTISE.map((exp) => (
                <a
                  key={exp.id}
                  href={exp.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(exp.href);
                  }}
                  className="group bg-white border border-[#E5E5E5] hover:border-[#E32636]/55 rounded-[12px] p-5 flex flex-col justify-between transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636]"
                >
                  <div>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[#F7F7F7] mb-4">
                      <ExpertiseIcon type={exp.icon} />
                    </span>
                    <h3 className="text-[16px] font-semibold text-[#171717] group-hover:text-[#E32636] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#666666]">
                      {exp.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 8: Our Team — A Team of Innovators and Problem Solvers */}
        <section
          aria-labelledby="our-team-heading"
          className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#171717] mb-3">
                  <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
                  <span>Our Team</span>
                </div>
                <h2
                  id="our-team-heading"
                  className="text-[28px] sm:text-[34px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
                >
                  A Team of Innovators and Problem Solvers
                </h2>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#666666]">
                  Our greatest strength is our people — a passionate team of
                  professionals working together to turn ideas into meaningful
                  technology solutions.
                </p>
                <div className="mt-7">
                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#contact');
                    }}
                    className="group inline-flex items-center gap-2 px-6 h-[46px] rounded-full bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer"
                  >
                    <span>Connect With Our Team</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Four Reusable Team Profile Cards (Placeholder Structure) */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {ABOUT_TEAM_PLACEHOLDERS.map((member) => (
                  <article
                    key={member.id}
                    className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/4.2] bg-[#F7F7F7] flex items-center justify-center border-b border-[#E5E5E5]">
                      {member.photoSrc ? (
                        <img
                          src={member.photoSrc}
                          alt={member.name}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#999999]">
                          <User className="w-10 h-10 stroke-[1.4]" aria-hidden="true" />
                          <span className="text-[11px] uppercase tracking-[0.08em]">
                            Team Profile
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-[15px] font-semibold text-[#171717]">
                        {member.name}
                      </h3>
                      <p className="text-[13px] text-[#666666] mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Section 9: Our Impact */}
        <section
          id="our-impact"
          aria-labelledby="our-impact-heading"
          className="w-full bg-white py-10 md:py-14"
        >
          <Container>
            <div className="bg-[#FDF2F3] border border-[#F5D0D4] rounded-[16px] px-6 sm:px-10 py-9 sm:py-11">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4">
                  <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#171717] mb-2.5">
                    <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
                    <span>Our Impact</span>
                  </div>
                  <h2
                    id="our-impact-heading"
                    className="text-[24px] sm:text-[28px] font-semibold leading-[1.2] text-[#171717]"
                  >
                    Creating Impact Through Technology
                  </h2>
                </div>

                <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E5]/90">
                  {ABOUT_IMPACT_METRICS.map((metric) => (
                    <div key={metric.id} className="py-4 sm:py-1 px-4 text-center">
                      <ImpactIcon type={metric.icon} />
                      <div className="text-[28px] sm:text-[32px] font-bold text-[#171717] leading-tight">
                        {metric.value}
                      </div>
                      <p className="mt-1 text-[13px] text-[#666666]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 10: Let's Build Something Extraordinary Together */}
        <section
          aria-labelledby="about-final-cta-heading"
          className="w-full bg-white pb-12 md:pb-16 lg:pb-20 pt-2"
        >
          <Container>
            <div className="relative rounded-[18px] bg-[#0D0D0F] overflow-hidden min-h-[260px] sm:min-h-[300px] lg:min-h-[320px] flex items-center">
              {/* Right-aligned Digital Globe + Hand Image */}
              <img
                src="/assets/about-globe-cta.webp"
                alt="Futuristic digital globe with red orbital rings supported by a hand"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-right opacity-90"
              />

              {/* Dark Left Gradient Overlay for Text Readability */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F] via-[#0D0D0F]/88 to-transparent sm:via-[#0D0D0F]/70"
              />

              <div className="relative z-10 px-7 sm:px-12 lg:px-14 py-10 max-w-[620px]">
                <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-white/90 mb-3">
                  <span className="w-5 h-[2px] bg-[#E32636]" aria-hidden="true" />
                  <span>Join Our Mission</span>
                </div>

                <h2
                  id="about-final-cta-heading"
                  className="text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.18] tracking-[-0.015em] text-white"
                >
                  Let&apos;s Build Something Extraordinary Together
                </h2>

                <p className="mt-3 text-[14.5px] sm:text-[16px] leading-[1.6] text-[#CCCCCC]">
                  Partner with Plivexa and turn your ideas into intelligent,
                  scalable solutions.
                </p>

                <div className="mt-7">
                  <a
                    href="/#project-inquiry"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/#project-inquiry');
                    }}
                    className="group inline-flex items-center gap-2 px-6 h-[46px] rounded-full bg-[#E32636] hover:bg-[#C8192E] text-white text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* Section 11: Global Footer */}
      <SiteFooter />
    </div>
  );
}
