import { Container } from './ui/Container';

interface AudienceCard {
  id: string;
  title: string;
  description: string;
}

const AUDIENCE_CARDS: AudienceCard[] = [
  {
    id: 'startups',
    title: 'Startups',
    description:
      'Turn ambitious ideas into market-ready digital products with agile development and scalable technology.',
  },
  {
    id: 'enterprises',
    title: 'Enterprises',
    description:
      'Modernize business operations with intelligent systems, seamless integrations and enterprise-grade software.',
  },
  {
    id: 'small-businesses',
    title: 'Small Businesses',
    description:
      'Simplify operations and accelerate growth through practical, cost-conscious digital solutions.',
  },
];

export function BusinessAudienceSection() {
  return (
    <section
      id="who-we-serve"
      aria-labelledby="business-audience-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        {/* Main Heading & Two Supporting Paragraphs */}
        <div className="max-w-[780px]">
          <h2
            id="business-audience-heading"
            className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            Your Technology Partner for Every Stage of Growth
          </h2>

          <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-[#555555] font-normal">
            We combine software engineering, artificial intelligence and modern
            digital technologies to build solutions tailored to your business
            goals.
          </p>

          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#555555] font-normal">
            Whether you&apos;re launching a new digital product, modernizing
            enterprise systems or improving everyday operations, we bring the
            technology expertise to help your business move forward.
          </p>
        </div>

        {/* Three Equal-Width Dark Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {AUDIENCE_CARDS.map((card) => (
            <article
              key={card.id}
              className="bg-[#171717] border border-white/10 rounded-[10px] p-7 sm:p-8 flex flex-col"
            >
              <div>
                <h3 className="inline-block text-[22px] sm:text-[24px] font-semibold leading-[1.3] text-white border-b-2 border-[#E32636] pb-1.5">
                  {card.title}
                </h3>
              </div>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#BDBDBD] font-normal">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
