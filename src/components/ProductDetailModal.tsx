import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { BakeryProduct, formatRD } from '../data/bakeryData';
import { PageId } from './Header';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: BakeryProduct | null;
  quantity: number;
  onClose: () => void;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onNavigate: (page: PageId) => void;
}

export function ProductDetailModal({
  product,
  quantity,
  onClose,
  onUpdateQuantity,
  onNavigate,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2C1018]/65 backdrop-blur-xs p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
        >
          <motion.div
            key="product-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl border border-[#BFE2F5] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalles del producto"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 text-[#9E1B3B] border border-[#BFE2F5] shadow-sm hover:bg-[#F8D568] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-6 aspect-[4/3] sm:aspect-auto sm:h-full bg-[#E4F3FC]">
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4A2631]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.unitLabel}</span>
                  </div>

                  <h3
                    id="modal-product-title"
                    className="mt-2 font-display text-2xl font-bold text-[#2C1018]"
                  >
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xl font-extrabold text-[#9E1B3B] tabular-nums">
                    {formatRD(product.price)}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#4A2631]">
                    {product.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#E4F3FC]">
                    <p className="text-xs font-semibold text-[#8D1734]">
                      Rendimiento sugerido: {product.servings}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#2C1018]"
                        >
                          <Check
                            className="w-4 h-4 text-[#9E1B3B] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E4F3FC] flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#4A2631]">
                      Cantidad
                    </span>
                    <div className="inline-flex items-center border border-[#BFE2F5] rounded-xl bg-[#F4FAFE]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(
                            product.id,
                            Math.max(0, quantity - 1)
                          )
                        }
                        aria-label={`Quitar uno de ${product.name}`}
                        className="w-11 h-11 inline-flex items-center justify-center text-[#9E1B3B] hover:bg-[#F8D568]/50 rounded-l-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="w-10 text-center text-sm font-bold text-[#2C1018] tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(product.id, quantity + 1)
                        }
                        aria-label={`Agregar otro ${product.name}`}
                        className="w-11 h-11 inline-flex items-center justify-center text-[#9E1B3B] hover:bg-[#F8D568]/50 rounded-r-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {quantity === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateQuantity(product.id, 1);
                      }}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      Agregar al pedido ({formatRD(product.price)})
                    </button>
                  ) : (
                    <a
                      href="#pedidos"
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        onNavigate('pedidos');
                      }}
                      className="w-full min-h-[46px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#8D1734] bg-[#F8D568] hover:bg-[#F3C846] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                    >
                      Listo · Ir a confirmar pedido
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
