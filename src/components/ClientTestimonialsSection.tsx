import { motion } from 'framer-motion';
import { CLIENT_TESTIMONIALS } from '../data/testimonials';
import { Container } from './ui/Container';

function QuoteGlyph() {
  return (
    <svg
      width="32"
      height="24"
      viewBox="0 0 32 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M13.2 0.8C7.4 2.8 3.6 7.4 3.6 13.4C3.6 18.2 6.8 22.4 11.4 22.4C14.8 22.4 17.2 19.8 17.2 16.6C17.2 13.4 14.8 11.2 11.8 11.2C10.8 11.2 9.8 11.4 9.2 11.8C9.8 8.2 12.2 5.4 15.6 4L13.2 0.8ZM28.4 0.8C22.6 2.8 18.8 7.4 18.8 13.4C18.8 18.2 22 22.4 26.6 22.4C30 22.4 32.4 19.8 32.4 16.6C32.4 13.4 30 11.2 27 11.2C26 11.2 25 11.4 24.4 11.8C25 8.2 27.4 5.4 30.8 4L28.4 0.8Z"
        transform="translate(-1 0)"
        fill="#E32636"
      />
    </svg>
  );
}

export function ClientTestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5]"
    >
      <Container>
        {/* Centered Header */}
        <div className="max-w-[900px] mx-auto text-center">
          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
          >
            Transformational Partnerships.
            <br className="hidden sm:inline" /> Built on Trust.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.48,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-[780px] mx-auto text-[16px] sm:text-[18px] lg:text-[19px] font-normal leading-[1.6] text-[#666666]"
          >
            Discover how thoughtful engineering, intelligent technology and
            long-term collaboration help businesses solve complex challenges and
            move forward with confidence.
          </motion.p>
        </div>

        {/* Three Testimonial Cards with Floating Circular Quote Marks */}
        <div className="mt-20 sm:mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[30px] gap-y-16 lg:gap-y-8 items-stretch">
          {CLIENT_TESTIMONIALS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative bg-white border border-[#E5E5E5] hover:border-[#CCCCCC] hover:shadow-[0_10px_30px_rgba(23,23,23,0.06)] rounded-[25px] pt-16 pb-10 px-7 sm:px-9 flex flex-col justify-between min-h-[360px] lg:min-h-[450px] text-center transition-all duration-200 ${
                index === 2
                  ? 'md:col-span-2 md:max-w-[calc(50%-15px)] md:mx-auto lg:col-span-1 lg:max-w-none lg:mx-0'
                  : ''
              }`}
            >
              {/* Floating Circular Quotation Mark */}
              <div
                aria-hidden="true"
                className="absolute -top-[47px] left-1/2 -translate-x-1/2 w-[94px] h-[94px] rounded-full bg-white border border-[#E5E5E5]/70 shadow-[0_8px_24px_rgba(23,23,23,0.08)] flex items-center justify-center"
              >
                <QuoteGlyph />
              </div>

              {/* Quote Copy */}
              <blockquote className="text-[15.5px] sm:text-[16px] leading-[1.7] text-[#171717]/85 font-normal">
                {item.quote}
              </blockquote>

              {/* Customer Attribution */}
              <footer className="mt-8 pt-4">
                <p className="text-[15.5px] font-bold text-[#171717]">
                  {item.author}
                </p>
                <p className="text-[14px] font-normal text-[#666666] mt-0.5">
                  {item.company
                    ? `${item.designation}, ${item.company}`
                    : item.designation}
                </p>
              </footer>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
