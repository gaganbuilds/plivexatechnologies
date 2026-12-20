import { Phone } from 'lucide-react';

export function FloatingContactButtons() {
  const whatsappText = encodeURIComponent(
    'Hello Plivexa Technologies, I would like to discuss a software or AI project.'
  );

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)]"
    >
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/919980024685?text=${whatsappText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Plivexa Technologies on WhatsApp"
        className="group relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:scale-105 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-14 px-3 py-1.5 rounded-[6px] bg-[#171717] text-white text-[12px] font-medium whitespace-nowrap shadow-md">
          WhatsApp Us
        </span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.85 16.05C17.61 16.73 16.46 17.35 15.89 17.44C15.38 17.52 14.74 17.55 14.03 17.32C13.6 17.18 13.05 17 12.35 16.7C9.4 15.43 7.47 12.46 7.32 12.26C7.17 12.06 6.12 10.67 6.12 9.23C6.12 7.79 6.87 7.08 7.14 6.79C7.41 6.5 7.73 6.43 7.93 6.43C8.13 6.43 8.33 6.43 8.51 6.44C8.7 6.45 8.95 6.37 9.2 6.97C9.46 7.59 10.08 9.11 10.16 9.27C10.24 9.43 10.29 9.62 10.19 9.82C10.09 10.02 10.04 10.15 9.89 10.32C9.74 10.49 9.57 10.7 9.44 10.83C9.29 10.98 9.13 11.14 9.31 11.45C9.49 11.76 10.11 12.77 11.03 13.59C12.21 14.64 13.21 14.97 13.52 15.12C13.83 15.27 14.01 15.25 14.19 15.04C14.37 14.83 14.97 14.13 15.18 13.82C15.39 13.51 15.6 13.56 15.89 13.67C16.18 13.78 17.73 14.54 18.04 14.7C18.35 14.86 18.56 14.93 18.64 15.06C18.72 15.19 18.72 15.82 17.85 16.05Z" />
        </svg>
      </a>

      {/* Call Button */}
      <a
        href="tel:+919980024685"
        aria-label="Call Plivexa Technologies at +91 9980024685"
        className="group relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#E32636] hover:bg-[#C8192E] text-white shadow-[0_8px_24px_rgba(227,38,54,0.35)] hover:scale-105 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] focus-visible:ring-offset-2"
      >
        <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-14 px-3 py-1.5 rounded-[6px] bg-[#171717] text-white text-[12px] font-medium whitespace-nowrap shadow-md">
          Call +91 9980024685
        </span>
        <Phone className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  );
}
