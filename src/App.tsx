import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BakeryProduct, CelebrationPreset } from './data/bakeryData';
import { Header, PageId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OrderSection } from './components/OrderSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const VALID_PAGES: PageId[] = ['inicio', 'productos', 'pedidos', 'contacto'];

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'inicio';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? getPageFromHash() : 'inicio'
  );
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<BakeryProduct | null>(
    null
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (productId: string, nextQuantity: number) => {
    setQuantities((prev) => {
      const clamped = Math.max(0, nextQuantity);
      if (clamped === 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: clamped };
    });
  };

  const handleApplyPreset = (preset: CelebrationPreset) => {
    const nextQuantities: Record<string, number> = {};
    for (const item of preset.items) {
      nextQuantities[item.productId] = item.quantity;
    }
    setQuantities(nextQuantities);
  };

  const handleResetOrder = () => {
    setQuantities({});
  };

  const totalItemsCount = Object.values(quantities).reduce(
    (sum, qty) => sum + qty,
    0
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#2C1018]">
        <Header
          activePage={activePage}
          onNavigate={handleNavigate}
          totalItemsCount={totalItemsCount}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activePage === 'inicio' && (
              <motion.div
                key="page-inicio"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <HeroSection
                  quantities={quantities}
                  onUpdateQuantity={handleUpdateQuantity}
                  onNavigate={handleNavigate}
                />
              </motion.div>
            )}

            {activePage === 'productos' && (
              <motion.div
                key="page-productos"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <ProductsSection
                  quantities={quantities}
                  onUpdateQuantity={handleUpdateQuantity}
                  onApplyPreset={handleApplyPreset}
                  onSelectProduct={setSelectedProduct}
                  onNavigate={handleNavigate}
                />
              </motion.div>
            )}

            {activePage === 'pedidos' && (
              <motion.div
                key="page-pedidos"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <OrderSection
                  quantities={quantities}
                  onUpdateQuantity={handleUpdateQuantity}
                  onResetOrder={handleResetOrder}
                  onNavigate={handleNavigate}
                />
              </motion.div>
            )}

            {activePage === 'contacto' && (
              <motion.div
                key="page-contacto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <ContactSection onNavigate={handleNavigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />

        <ProductDetailModal
          product={selectedProduct}
          quantity={
            selectedProduct ? (quantities[selectedProduct.id] ?? 0) : 0
          }
          onClose={() => setSelectedProduct(null)}
          onUpdateQuantity={handleUpdateQuantity}
          onNavigate={handleNavigate}
        />
      </div>
    </MotionConfig>
  );
}
