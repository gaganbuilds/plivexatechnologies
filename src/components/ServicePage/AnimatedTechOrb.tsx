import { motion } from 'framer-motion';

interface AnimatedTechOrbProps {
  label?: string;
}

export function AnimatedTechOrb({ label = 'Plivexa Engineering Core' }: AnimatedTechOrbProps) {
  return (
    <div
      className="relative flex items-center justify-center w-[220px] h-[220px] sm:w-[250px] sm:h-[250px] select-none"
      role="img"
      aria-label={label}
    >
      {/* Subtle red ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.07, 1],
          opacity: [0.42, 0.68, 0.42],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-2 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(227,38,54,0.16) 0%, rgba(227,38,54,0.05) 48%, rgba(227,38,54,0) 74%)',
        }}
      />

      {/* Outermost slow-rotating dashed ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 rounded-full border border-dashed border-[#E5E5E5]"
      >
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E32636]" />
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#171717]/40" />
      </motion.div>

      {/* Secondary counter-rotating subtle accent ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-5 rounded-full border border-[#E32636]/20"
      >
        <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-[#E32636]/75 shadow-[0_0_8px_rgba(227,38,54,0.5)]" />
      </motion.div>

      {/* Inner halo ring */}
      <div
        aria-hidden="true"
        className="absolute inset-10 rounded-full border border-[#E5E5E5] bg-white/80 shadow-[0_8px_30px_rgba(23,23,23,0.05)]"
      />

      {/* Central pulsing core */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 3.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative z-10 flex items-center justify-center w-[108px] h-[108px] sm:w-[120px] sm:h-[120px] rounded-full border border-[#E32636]/30 shadow-[0_12px_32px_rgba(227,38,54,0.16)]"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #FFF5F6 55%, #FDECEF 100%)',
        }}
      >
        {/* Inner precision ring */}
        <div className="absolute inset-2 rounded-full border border-[#E32636]/15" />

        {/* Minimal technology sparkle / AI-engineering emblem */}
        <svg
          width="52"
          height="52"
          viewBox="0 0 52 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          {/* Primary 4-point star */}
          <path
            d="M22 9L24.8 18.2L34 21L24.8 23.8L22 33L19.2 23.8L10 21L19.2 18.2L22 9Z"
            fill="#E32636"
          />
          {/* Secondary 4-point star */}
          <path
            d="M36.5 27L38.1 32.4L43.5 34L38.1 35.6L36.5 41L34.9 35.6L29.5 34L34.9 32.4L36.5 27Z"
            fill="#171717"
          />
          {/* Accent node */}
          <circle cx="36.5" cy="14.5" r="2.5" fill="#E32636" fillOpacity="0.55" />
        </svg>
      </motion.div>
    </div>
  );
}
