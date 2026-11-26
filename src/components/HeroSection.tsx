import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO, PRODUCTS, formatRD } from '../data/bakeryData';
import { PageId } from './Header';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  quantities: Record<string, number>;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onNavigate: (page: PageId) => void;
}

// 4x4 balanced gingham/patchwork tile containing White, Sky Blue, Yellow, and Soft Cherry
const FOUR_COLOR_GRID_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192">
  <rect x="0" y="0" width="48" height="48" fill="#FFFFFF"/>
  <rect x="48" y="0" width="48" height="48" fill="#C4E6F9"/>
  <rect x="96" y="0" width="48" height="48" fill="#FCE594"/>
  <rect x="144" y="0" width="48" height="48" fill="#F5C3CF"/>

  <rect x="0" y="48" width="48" height="48" fill="#FCE594"/>
  <rect x="48" y="48" width="48" height="48" fill="#F5C3CF"/>
  <rect x="96" y="48" width="48" height="48" fill="#FFFFFF"/>
  <rect x="144" y="48" width="48" height="48" fill="#C4E6F9"/>

  <rect x="0" y="96" width="48" height="48" fill="#C4E6F9"/>
  <rect x="48" y="96" width="48" height="48" fill="#FFFFFF"/>
  <rect x="96" y="96" width="48" height="48" fill="#F5C3CF"/>
  <rect x="144" y="96" width="48" height="48" fill="#FCE594"/>

  <rect x="0" y="144" width="48" height="48" fill="#F5C3CF"/>
  <rect x="48" y="144" width="48" height="48" fill="#FCE594"/>
  <rect x="96" y="144" width="48" height="48" fill="#C4E6F9"/>
  <rect x="144" y="144" width="48" height="48" fill="#FFFFFF"/>
</svg>
`);

export function HeroSection({
  quantities,
  onUpdateQuantity,
  onNavigate,
}: HeroSectionProps) {
  const featuredProducts = PRODUCTS.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProduct = featuredProducts[activeIndex];

  const tresLeches = PRODUCTS.find((p) => p.id === 'tres-leches')!;
  const vainilla = PRODUCTS.find((p) => p.id === 'bizcocho-vainilla')!;

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredProducts.length);
  };

  const goToPage = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <div id="inicio" className="w-full overflow-x-hidden bg-white">
      {/* BAND 1: Seamless Poster Cover (Reference #1 composition in Yellow, Sky Blue, White & Cherry) */}
      <section className="relative w-full text-[#2C1018] pt-6 sm:pt-10 pb-16 sm:pb-24 bg-gradient-to-b from-[#F8D568] via-[#BFE2F5] via-72% to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#8D1734] mb-2">
              Repostería familiar · {BUSINESS_INFO.shortLocation}
            </p>
            <h1 className="font-display font-black text-[clamp(3.25rem,11.5vw,8.5rem)] leading-[0.9] tracking-[-0.035em] text-[#9E1B3B] select-none">
              Dulce Hogar
            </h1>
          </motion.div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left column: Welcome phrase + Haz tu pedido button */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-3 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <p className="text-sm sm:text-base leading-relaxed text-[#2C1018] max-w-xs">
                Bizcochos, galletas y postres hechos en casa por encargo para
                cumpleaños, bautizos y celebraciones especiales en Santiago.
              </p>

              <a
                href="#pedidos"
                onClick={(e) => goToPage(e, 'pedidos')}
                className="mt-6 inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl shadow-md transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9E1B3B]"
              >
                Haz tu pedido
              </a>
            </motion.div>

            {/* Center column: Circular porcelain plate dessert carousel */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Ver postre anterior"
                  className="z-10 -mr-4 sm:-mr-5 w-11 h-11 rounded-full bg-white text-[#9E1B3B] shadow-md hover:bg-[#9E1B3B] hover:text-white inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                {/* Plate rim */}
                <div className="relative w-[248px] h-[248px] sm:w-[348px] sm:h-[348px] lg:w-[408px] lg:h-[408px] rounded-full overflow-hidden ring-[10px] sm:ring-[14px] ring-[#F8D568] border-[6px] border-white shadow-2xl bg-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProduct.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.03 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full"
                    >
                      <ResilientImage
                        src={currentProduct.image}
                        alt={currentProduct.imageAlt}
                        loading="eager"
                        fallbackTitle={currentProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Ver siguiente postre"
                  className="z-10 -ml-4 sm:-ml-5 w-11 h-11 rounded-full bg-white text-[#9E1B3B] shadow-md hover:bg-[#9E1B3B] hover:text-white inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base font-bold text-[#8D1734] tabular-nums">
                {currentProduct.name} · {formatRD(currentProduct.price)}
              </p>
            </div>

            {/* Right column: Hours, slide dots & menu link */}
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-3 order-3 flex flex-col items-center lg:items-end text-center lg:text-right"
            >
              <p className="text-sm sm:text-base leading-relaxed text-[#2C1018] max-w-xs">
                Horneado fresco en {BUSINESS_INFO.address}. Atendemos{' '}
                {BUSINESS_INFO.schedule.toLowerCase()}.
              </p>

              <div className="mt-4 flex items-center gap-2">
                {featuredProducts.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Mostrar ${item.name}`}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B] ${
                        isSelected
                          ? 'w-7 bg-[#9E1B3B]'
                          : 'w-2.5 bg-[#9E1B3B]/30 hover:bg-[#9E1B3B]/60'
                      }`}
                    />
                  );
                })}
              </div>

              <a
                href="#productos"
                onClick={(e) => goToPage(e, 'productos')}
                className="mt-4 inline-flex items-center text-sm font-bold text-[#8D1734] underline underline-offset-4 hover:text-[#680D24] transition-colors"
              >
                Ver menú y precios
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 2: Seamless "Tres Leches" Editorial Showcase (Reference #2 composition — 3 tilted borderless cake slices) */}
      <section className="relative w-full bg-white pt-6 sm:pt-10 pb-16 sm:pb-24 text-[#2C1018] overflow-hidden">
        {/* Soft yellow radial ambient glow behind the 3 slices */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-[720px] max-w-[92vw] h-[440px] rounded-full bg-[#F8D568]/35 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top corner micro-copy */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 text-xs sm:text-sm font-medium text-[#4A2631]">
            <p className="max-w-[205px] leading-snug">
              Prueba la suavidad de nuestro tres leches más pedido.
            </p>
            <p className="max-w-[215px] sm:text-right leading-snug">
              Un sabor que te hará sentir el cariño y la calidez de hogar.
            </p>
          </div>

          {/* Centerpiece: Tilted Cherry Typography + 3 tightly overlapped borderless slices */}
          <div className="relative my-8 sm:my-12 flex flex-col items-center justify-center text-center">
            <div
              aria-hidden="true"
              className="font-display font-black tracking-tight text-[#9E1B3B] leading-[0.84] select-none"
              style={{
                textShadow: '5px 5px 0px #F8D568',
              }}
            >
              <span className="block text-5xl sm:text-7xl md:text-8xl -rotate-6 -translate-x-10 sm:-translate-x-16">
                Tres
              </span>
              <span className="block text-6xl sm:text-8xl md:text-[7.5rem] -rotate-3">
                Leches
              </span>
            </div>

            {/* 3 Overlapping angled borderless slices like Reference #2 */}
            <div className="relative -mt-6 sm:-mt-10 z-10 flex items-center justify-center max-w-3xl w-full py-4">
              <motion.div
                initial={{ opacity: 0, y: 18, rotate: -14 }}
                whileInView={{ opacity: 1, y: 0, rotate: -12 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block w-52 md:w-64 aspect-[3/4] rounded-xl overflow-hidden shadow-[0_24px_38px_rgba(44,16,24,0.28)] -mr-10 z-0"
              >
                <ResilientImage
                  src={tresLeches.image}
                  alt={tresLeches.imageAlt}
                  className="w-full h-full object-cover scale-110"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-64 sm:w-72 md:w-80 aspect-[3/4] rounded-xl overflow-hidden shadow-[0_28px_46px_rgba(44,16,24,0.34)] z-20"
              >
                <ResilientImage
                  src={tresLeches.image}
                  alt={tresLeches.imageAlt}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18, rotate: 14 }}
                whileInView={{ opacity: 1, y: 0, rotate: 11 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="hidden sm:block w-52 md:w-64 aspect-[3/4] rounded-xl overflow-hidden shadow-[0_24px_38px_rgba(44,16,24,0.28)] -ml-10 z-10"
              >
                <ResilientImage
                  src={tresLeches.image}
                  alt={tresLeches.imageAlt}
                  className="w-full h-full object-cover scale-110"
                />
              </motion.div>
            </div>

            <div
              aria-hidden="true"
              className="-mt-6 sm:-mt-9 z-0 font-display font-black tracking-tight text-[#9E1B3B] text-5xl sm:text-7xl md:text-8xl leading-none -rotate-2 select-none"
              style={{
                textShadow: '5px 5px 0px #BFE2F5',
              }}
            >
              Casero
            </div>
          </div>

          {/* Bottom corner micro-copy & center clean CTA */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs sm:text-sm font-medium text-[#4A2631]">
            <p className="max-w-[210px] text-center sm:text-left leading-snug">
              Encárgalo por porción a {formatRD(tresLeches.price)} en{' '}
              {BUSINESS_INFO.shortLocation}.
            </p>

            <a
              href="#pedidos"
              onClick={(e) => {
                e.preventDefault();
                onUpdateQuantity(
                  tresLeches.id,
                  (quantities[tresLeches.id] ?? 0) + 1
                );
                onNavigate('pedidos');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl shadow-md transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
            >
              Pedir Tres Leches · {formatRD(tresLeches.price)}
            </a>

            <p className="max-w-[210px] text-center sm:text-right leading-snug">
              {BUSINESS_INFO.schedule} · WhatsApp {BUSINESS_INFO.whatsappDisplay}
            </p>
          </div>
        </div>
      </section>

      {/* BAND 3: Seamless Full-Bleed 4-Color Gingham & Cherry Lace Band (Reference #3 restored!) */}
      <section
        className="relative w-full overflow-hidden text-[#2C1018]"
        style={{
          backgroundColor: '#FFFFFF',
          backgroundImage: `url("data:image/svg+xml,${FOUR_COLOR_GRID_SVG}")`,
          backgroundSize: '192px 192px',
          backgroundRepeat: 'repeat',
        }}
      >
        {/* Top soft white fade so Band 2 transitions smoothly without a harsh cut */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 sm:h-20 bg-gradient-to-b from-white to-transparent z-[1]"
        />

        {/* Decorative Cherry lace medallions */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -top-6 -left-8 w-32 h-32 sm:w-44 sm:h-44 text-[#9E1B3B]/85 z-[2]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="60" cy="60" r="46" strokeDasharray="6 4" />
          <circle cx="60" cy="60" r="32" />
          <circle cx="60" cy="60" r="16" />
          <path d="M60 8 L68 38 L98 30 L76 54 L106 68 L74 74 L84 104 L60 82 L36 104 L46 74 L14 68 L44 54 L22 30 L52 38 Z" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none hidden sm:block absolute top-1/2 -right-14 -translate-y-1/2 w-44 h-44 text-[#9E1B3B]/80 z-[2]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="60" cy="60" r="50" strokeDasharray="5 4" />
          <circle cx="60" cy="60" r="34" />
          <circle cx="60" cy="60" r="18" />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 sm:pb-22 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left plated cake */}
          <div className="md:col-span-5 flex justify-center">
            <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden border-[10px] border-white shadow-2xl bg-white">
              <ResilientImage
                src={vainilla.image}
                alt={vainilla.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right editorial message placed DIRECTLY on the 4-color gingham squares (no card!) */}
          <div className="md:col-span-7 text-center md:text-left">
            <p className="text-xs sm:text-sm font-bold tracking-wide text-[#8D1734]">
              {BUSINESS_INFO.name} · Tradición Familiar
            </p>

            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black text-[#8D1734] leading-[1.06] text-balance drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
              Postres caseros hechos con dedicación
            </h2>

            <p className="mt-4 text-base sm:text-lg font-medium text-[#2C1018] leading-relaxed max-w-xl mx-auto md:mx-0">
              Recetas sencillas, ingredientes frescos y el sabor de siempre para
              tus cumpleaños, bautizos y mesas familiares en Licey al Medio.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3.5">
              <a
                href="#productos"
                onClick={(e) => goToPage(e, 'productos')}
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl shadow-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
              >
                Ver todos los productos
              </a>
              <a
                href="#contacto"
                onClick={(e) => goToPage(e, 'contacto')}
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-bold text-[#8D1734] bg-[#F8D568] hover:bg-[#F3C846] rounded-xl shadow-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
              >
                Compartir página
              </a>
            </div>
          </div>
        </div>

        {/* Scalloped Cherry Lace Border along bottom transitioning seamlessly into Footer */}
        <div
          aria-hidden="true"
          className="h-8 w-full bg-[#8D1734]"
          style={{
            maskImage:
              'radial-gradient(circle at 16px 0px, transparent 11px, black 12px)',
            maskSize: '32px 32px',
            maskRepeat: 'repeat-x',
            WebkitMaskImage:
              'radial-gradient(circle at 16px 0px, transparent 11px, black 12px)',
            WebkitMaskSize: '32px 32px',
            WebkitMaskRepeat: 'repeat-x',
          }}
        />
      </section>
    </div>
  );
}
