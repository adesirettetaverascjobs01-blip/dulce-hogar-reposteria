import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Eye, Minus, Plus } from 'lucide-react';
import {
  BakeryProduct,
  CELEBRATION_PRESETS,
  CelebrationPreset,
  PRODUCTS,
  ProductCategory,
  formatRD,
} from '../data/bakeryData';
import { PageId } from './Header';
import { ResilientImage } from './ResilientImage';

interface ProductsSectionProps {
  quantities: Record<string, number>;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onApplyPreset: (preset: CelebrationPreset) => void;
  onSelectProduct: (product: BakeryProduct) => void;
  onNavigate: (page: PageId) => void;
}

type FilterValue = 'Todos' | ProductCategory;

const FILTER_OPTIONS: FilterValue[] = [
  'Todos',
  'Bizcochos',
  'Galletas',
  'Postres y Dulces',
];

export function ProductsSection({
  quantities,
  onUpdateQuantity,
  onApplyPreset,
  onSelectProduct,
  onNavigate,
}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('Todos');
  const [appliedPresetId, setAppliedPresetId] = useState<string | null>(null);

  const visibleProducts =
    activeFilter === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeFilter);

  const selectedCount = Object.values(quantities).reduce(
    (sum, qty) => sum + qty,
    0
  );

  const getPresetTotal = (preset: CelebrationPreset) =>
    preset.items.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

  const handlePresetClick = (preset: CelebrationPreset) => {
    onApplyPreset(preset);
    setAppliedPresetId(preset.id);
    window.setTimeout(() => {
      setAppliedPresetId((current) =>
        current === preset.id ? null : current
      );
    }, 3000);
  };

  const goToPage = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <section
      id="productos"
      className="relative overflow-x-hidden pb-14 sm:pb-20 bg-white text-[#2C1018] min-h-[75vh]"
    >
      {/* Subtle top atmospheric wash & lace accent inspired by Inicio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#F8D568]/30 via-[#BFE2F5]/20 to-white"
      />

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none hidden sm:block absolute -top-10 -right-12 w-44 h-44 text-[#9E1B3B]/15"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <circle cx="60" cy="60" r="46" strokeDasharray="6 4" />
        <circle cx="60" cy="60" r="32" />
        <circle cx="60" cy="60" r="16" />
        <path d="M60 8 L68 38 L98 30 L76 54 L106 68 L74 74 L84 104 L60 82 L36 104 L46 74 L14 68 L44 54 L22 30 L52 38 Z" />
      </motion.svg>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="mb-5">
          <a
            href="#inicio"
            onClick={(e) => goToPage(e, 'inicio')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8D1734] hover:underline transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </a>
        </div>

        {/* Animated editorial header + category tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs sm:text-sm font-semibold text-[#8D1734]">
              Menú artesanal · Precios en pesos dominicanos
            </p>
            <h1 className="mt-1.5 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#9E1B3B] text-balance">
              Nuestros postres
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            role="group"
            aria-label="Filtrar productos por categoría"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#E4F3FC] border border-[#BFE2F5] rounded-xl self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeFilter === category;
              const categoryCount =
                category === 'Todos'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isActive}
                  className={`relative min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#8D1734] hover:text-[#5F0C20]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="products-category-tab"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[#9E1B3B] rounded-lg"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {category}{' '}
                    <span className="opacity-80 tabular-nums">
                      ({categoryCount})
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* All 6 products visible together in a responsive grid */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-[680px] max-w-[90vw] h-[360px] rounded-full bg-[#F8D568]/25 blur-3xl"
          />

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProducts.map((product, index) => {
              const qty = quantities[product.id] ?? 0;

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col bg-white rounded-3xl border border-[#BFE2F5] overflow-hidden shadow-xs hover:shadow-lg transition-shadow duration-200"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`Ver detalles de ${product.name}`}
                    className="relative aspect-[4/3] w-full bg-[#E4F3FC] overflow-hidden border-b border-[#BFE2F5] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9E1B3B]"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#9E1B3B]/90 text-white text-xs font-medium backdrop-blur-xs opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      Ver detalles
                    </span>
                  </button>

                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#4A2631]">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.unitLabel}</span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <h2 className="font-display text-xl font-bold text-[#2C1018]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#9E1B3B] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:underline"
                        >
                          {product.name}
                        </button>
                      </h2>
                      <span className="text-base sm:text-lg font-extrabold text-[#9E1B3B] tabular-nums whitespace-nowrap shrink-0">
                        {formatRD(product.price)}
                        {product.id === 'galletas-avena' && (
                          <span className="text-xs font-semibold text-[#4A2631]">
                            {' '}
                            la docena
                          </span>
                        )}
                        {product.id === 'tres-leches' && (
                          <span className="text-xs font-semibold text-[#4A2631]">
                            {' '}
                            la porción
                          </span>
                        )}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#4A2631] flex-1">
                      {product.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E4F3FC]">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#8D1734] bg-[#F8D568] hover:bg-[#9E1B3B] hover:text-white rounded-xl transition-colors duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          Agregar al pedido
                        </button>
                      ) : (
                        <div className="flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-[#BFE2F5] rounded-xl bg-[#F4FAFE]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(product.id, qty - 1)
                              }
                              aria-label={`Quitar uno de ${product.name}`}
                              className="w-11 h-11 inline-flex items-center justify-center text-[#8D1734] hover:bg-[#F8D568]/50 rounded-l-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                            >
                              <Minus className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <span
                              aria-live="polite"
                              className="w-9 text-center text-sm font-bold text-[#2C1018] tabular-nums"
                            >
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(product.id, qty + 1)
                              }
                              aria-label={`Agregar otro ${product.name}`}
                              className="w-11 h-11 inline-flex items-center justify-center text-[#8D1734] hover:bg-[#F8D568]/50 rounded-r-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <a
                            href="#pedidos"
                            onClick={(e) => goToPage(e, 'pedidos')}
                            className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                          >
                            Ir al pedido
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Summary bar when items are selected */}
        {selectedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 p-4 sm:p-5 bg-[#F8D568] border border-[#9E1B3B]/15 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
          >
            <p className="text-sm sm:text-base text-[#2C1018]">
              Llevas{' '}
              <strong className="font-bold text-[#8D1734] tabular-nums">
                {selectedCount}{' '}
                {selectedCount === 1
                  ? 'artículo seleccionado'
                  : 'artículos seleccionados'}
              </strong>{' '}
              en tu lista de encargo.
            </p>
            <a
              href="#pedidos"
              onClick={(e) => goToPage(e, 'pedidos')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
            >
              Continuar a Pedidos
            </a>
          </motion.div>
        )}

        {/* Interactive Celebration Combo Presets in Sky Blue */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 p-5 sm:p-6 bg-[#E4F3FC] rounded-3xl border border-[#BFE2F5]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#9E1B3B]">
                Combos rápidos para tu celebración
              </h2>
              <p className="text-xs sm:text-sm text-[#4A2631]">
                Carga una combinación sugerida con un toque y ajústala a tu
                gusto.
              </p>
            </div>
            {appliedPresetId && (
              <a
                href="#pedidos"
                onClick={(e) => goToPage(e, 'pedidos')}
                className="text-xs sm:text-sm font-bold text-[#9E1B3B] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Ir al pedido ahora →
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {CELEBRATION_PRESETS.map((preset) => {
              const isJustApplied = appliedPresetId === preset.id;
              const presetTotal = getPresetTotal(preset);

              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B] ${
                    isJustApplied
                      ? 'bg-white border-[#9E1B3B] shadow-sm'
                      : 'bg-white/90 hover:bg-white border-[#BFE2F5] hover:border-[#9E1B3B]/45'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-base font-bold text-[#2C1018]">
                      {preset.title}
                    </span>
                    <span className="text-sm font-bold text-[#9E1B3B] tabular-nums shrink-0">
                      {formatRD(presetTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A2631]">
                    {preset.subtitle}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E1B3B]">
                    {isJustApplied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Cargado en tu pedido
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        Usar esta combinación
                      </>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
