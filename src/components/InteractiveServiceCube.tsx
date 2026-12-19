import { useState, type KeyboardEvent } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  SERVICE_CUBE_ITEMS,
  type ServiceCubeId,
  type ServiceCubeItem,
} from '../data/serviceCube';
import { Container } from './ui/Container';

interface ServiceBlockProps {
  item: ServiceCubeItem;
  isActive: boolean;
  onActivate: () => void;
}

function ServiceBlock({ item, isActive, onActivate }: ServiceBlockProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onActivate();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`${item.title}: ${item.description}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      onKeyDown={handleKeyDown}
      className={`relative z-10 rounded-[12px] p-5 border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] ${
        isActive
          ? 'border-[#E32636] bg-white'
          : 'border-transparent bg-white/80 hover:border-[#E5E5E5]'
      }`}
    >
      <div className="flex items-center gap-2">
        <h3
          className={`text-[18px] sm:text-[20px] font-semibold leading-[1.3] transition-colors duration-300 ${
            isActive ? 'text-[#171717]' : 'text-[#171717]/70'
          }`}
        >
          {item.title}
        </h3>
        <ArrowDownRight
          className={`w-4 h-4 shrink-0 transition-all duration-300 ${
            isActive
              ? 'text-[#E32636] translate-x-0.5 translate-y-0.5'
              : 'text-[#888888]'
          }`}
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>

      <p
        className={`mt-2.5 text-[15px] sm:text-[16px] leading-[1.6] font-normal transition-colors duration-300 ${
          isActive ? 'text-[#333333]' : 'text-[#888888]'
        }`}
      >
        {item.description}
      </p>
    </div>
  );
}

interface IsometricCubeProps {
  activeService: ServiceCubeId;
  onSelect: (id: ServiceCubeId) => void;
}

function IsometricCube({ activeService, onSelect }: IsometricCubeProps) {
  const handleFaceKeyDown = (
    e: KeyboardEvent<HTMLDivElement>,
    id: ServiceCubeId
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(id);
    }
  };

  const isTopActive = activeService === 'ai-native';
  const isLeftActive = activeService === 'software-dev';
  const isRightActive = activeService === 'enterprise-product';

  return (
    <div
      className="relative z-10 flex items-center justify-center w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] lg:w-[360px] lg:h-[360px] [--cube-size:150px] sm:[--cube-size:176px] lg:[--cube-size:204px] [--cube-half:calc(var(--cube-size)/2)]"
      style={{ perspective: '1400px' }}
    >
      <div
        className="relative"
        style={{
          width: 'var(--cube-size)',
          height: 'var(--cube-size)',
          transformStyle: 'preserve-3d',
          transform: 'rotateX(-35.264deg) rotateY(45deg)',
        }}
      >
        {/* TOP FACE — AI Native Services (White / Light Grey) */}
        <div
          role="button"
          tabIndex={0}
          aria-label="AI Native Services cube face"
          aria-pressed={isTopActive}
          onMouseEnter={() => onSelect('ai-native')}
          onFocus={() => onSelect('ai-native')}
          onClick={() => onSelect('ai-native')}
          onKeyDown={(e) => handleFaceKeyDown(e, 'ai-native')}
          className={`absolute inset-0 flex items-center justify-center p-4 text-center cursor-pointer select-none border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] ${
            isTopActive ? 'border-[#E32636]' : 'border-[#E5E5E5]'
          }`}
          style={{
            transform: 'rotateX(90deg) translateZ(var(--cube-half))',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F1F1F1 100%)',
          }}
        >
          <span
            className={`text-[12px] sm:text-[14px] lg:text-[15px] font-extrabold uppercase tracking-[0.04em] leading-[1.15] transition-colors duration-300 ${
              isTopActive ? 'text-[#E32636]' : 'text-[#171717]'
            }`}
          >
            AI NATIVE
            <br />
            SERVICES
          </span>
        </div>

        {/* LEFT FACE — Software Development (Brand Red) */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Software Development cube face"
          aria-pressed={isLeftActive}
          onMouseEnter={() => onSelect('software-dev')}
          onFocus={() => onSelect('software-dev')}
          onClick={() => onSelect('software-dev')}
          onKeyDown={(e) => handleFaceKeyDown(e, 'software-dev')}
          className={`absolute inset-0 flex items-center justify-center p-4 text-center cursor-pointer select-none border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            isLeftActive ? 'border-white/70 brightness-105' : 'border-white/15 opacity-95'
          }`}
          style={{
            transform: 'rotateY(-90deg) translateZ(var(--cube-half))',
            background: 'linear-gradient(155deg, #E32636 0%, #B81928 100%)',
          }}
        >
          <span className="text-[12px] sm:text-[14px] lg:text-[15px] font-extrabold uppercase tracking-[0.04em] leading-[1.15] text-white">
            SOFTWARE
            <br />
            DEVELOPMENT
          </span>
        </div>

        {/* RIGHT FACE — Enterprise Product Development (Deep Charcoal) */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Enterprise Product Development cube face"
          aria-pressed={isRightActive}
          onMouseEnter={() => onSelect('enterprise-product')}
          onFocus={() => onSelect('enterprise-product')}
          onClick={() => onSelect('enterprise-product')}
          onKeyDown={(e) => handleFaceKeyDown(e, 'enterprise-product')}
          className={`absolute inset-0 flex items-center justify-center p-4 text-center cursor-pointer select-none border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E32636] ${
            isRightActive ? 'border-[#E32636]' : 'border-white/10'
          }`}
          style={{
            transform: 'rotateY(0deg) translateZ(var(--cube-half))',
            background: 'linear-gradient(155deg, #242424 0%, #111111 100%)',
          }}
        >
          <span
            className={`text-[11px] sm:text-[13px] lg:text-[14px] font-extrabold uppercase tracking-[0.04em] leading-[1.15] transition-colors duration-300 ${
              isRightActive ? 'text-white' : 'text-white/90'
            }`}
          >
            ENTERPRISE
            <br />
            PRODUCT
            <br />
            DEVELOPMENT
          </span>
        </div>
      </div>
    </div>
  );
}

export function InteractiveServiceCube() {
  const [activeService, setActiveService] = useState<ServiceCubeId>('ai-native');

  const topService = SERVICE_CUBE_ITEMS[0];
  const leftService = SERVICE_CUBE_ITEMS[1];
  const rightService = SERVICE_CUBE_ITEMS[2];

  const isTopActive = activeService === 'ai-native';
  const isLeftActive = activeService === 'software-dev';
  const isRightActive = activeService === 'enterprise-product';

  return (
    <section
      id="service-cube"
      aria-labelledby="service-cube-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20 border-b border-[#E5E5E5] overflow-hidden"
    >
      <Container>
        {/* Top-Left Large Bold Heading */}
        <motion.h2
          id="service-cube-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="text-[32px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.0] tracking-[-0.025em] text-[#171717] max-w-[520px]"
        >
          Technology Built Around Your Ambition.
        </motion.h2>

        {/* Desktop & Tablet Interactive Stage with SVG Connector Lines */}
        <div
          onMouseLeave={() => setActiveService('ai-native')}
          className="hidden md:block relative mt-10 lg:mt-12"
        >
          {/* SVG Geometric Connector Lines (behind blocks and cube) */}
          <svg
            viewBox="0 0 1200 520"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {/* 1. Upper-Left Block -> Top Face */}
            <polyline
              points="18,175 340,175 340,148 532,148"
              fill="none"
              stroke={isTopActive ? '#E32636' : '#171717'}
              strokeWidth={isTopActive ? '2.2' : '1.4'}
              className="transition-colors duration-300"
            />
            <circle
              cx="532"
              cy="148"
              r={isTopActive ? '5.5' : '4.5'}
              fill={isTopActive ? '#E32636' : '#171717'}
              className="transition-all duration-300"
            />

            {/* 2. Lower-Left Block -> Left Face */}
            <polyline
              points="18,492 505,492 505,368"
              fill="none"
              stroke={isLeftActive ? '#E32636' : '#171717'}
              strokeWidth={isLeftActive ? '2.2' : '1.4'}
              className="transition-colors duration-300"
            />
            <circle
              cx="505"
              cy="368"
              r={isLeftActive ? '5.5' : '4.5'}
              fill={isLeftActive ? '#E32636' : '#171717'}
              className="transition-all duration-300"
            />

            {/* 3. Lower-Right Block -> Right Face */}
            <polyline
              points="1182,492 695,492 695,368"
              fill="none"
              stroke={isRightActive ? '#E32636' : '#171717'}
              strokeWidth={isRightActive ? '2.2' : '1.4'}
              className="transition-colors duration-300"
            />
            <circle
              cx="695"
              cy="368"
              r={isRightActive ? '5.5' : '4.5'}
              fill={isRightActive ? '#E32636' : '#171717'}
              className="transition-all duration-300"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-[minmax(250px,340px)_1fr_minmax(250px,340px)] items-center min-h-[500px] lg:min-h-[520px] gap-4">
            {/* Left Column: Upper-Left & Lower-Left Blocks */}
            <div className="flex flex-col justify-between h-full py-2 gap-16">
              <ServiceBlock
                item={topService}
                isActive={isTopActive}
                onActivate={() => setActiveService('ai-native')}
              />
              <ServiceBlock
                item={leftService}
                isActive={isLeftActive}
                onActivate={() => setActiveService('software-dev')}
              />
            </div>

            {/* Center Column: 3D Isometric Cube */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <IsometricCube
                activeService={activeService}
                onSelect={setActiveService}
              />
            </motion.div>

            {/* Right Column: Lower-Right Block */}
            <div className="flex flex-col justify-end h-full py-2">
              <ServiceBlock
                item={rightService}
                isActive={isRightActive}
                onActivate={() => setActiveService('enterprise-product')}
              />
            </div>
          </div>
        </div>

        {/* Mobile Layout: Cube Centered, then 3 Interactive Blocks Below */}
        <div className="md:hidden mt-8 flex flex-col items-center">
          <IsometricCube
            activeService={activeService}
            onSelect={setActiveService}
          />

          <div className="mt-6 w-full flex flex-col gap-3">
            {SERVICE_CUBE_ITEMS.map((item) => (
              <ServiceBlock
                key={item.id}
                item={item}
                isActive={activeService === item.id}
                onActivate={() => setActiveService(item.id)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
