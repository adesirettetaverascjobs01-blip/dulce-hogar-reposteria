import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

export type PageId = 'inicio' | 'productos' | 'pedidos' | 'contacto';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  totalItemsCount: number;
}

const NAV_LINKS: { id: PageId; label: string; href: string }[] = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'productos', label: 'Productos', href: '#productos' },
  { id: 'pedidos', label: 'Pedidos', href: '#pedidos' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export function Header({
  activePage,
  onNavigate,
  totalItemsCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8D568]/95 backdrop-blur-md border-b border-[#9E1B3B]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand wordmark (single line) */}
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, 'inicio')}
          className="font-sans text-base sm:text-lg font-bold tracking-tight text-[#8D1734] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B] rounded-sm"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: 4 concise single-line nav links (desktop) */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3B111C]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B] rounded-sm ${
                  isActive
                    ? 'border-[#9E1B3B] text-[#8D1734] font-bold'
                    : 'border-transparent hover:border-[#9E1B3B]/50 hover:text-[#8D1734]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#pedidos"
            onClick={(e) => handleLinkClick(e, 'pedidos')}
            className="inline-flex items-center justify-center min-h-[40px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl shadow-xs transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8D568] focus-visible:ring-[#9E1B3B]"
          >
            Haz tu pedido
            {totalItemsCount > 0 && (
              <span className="ml-1.5 tabular-nums">({totalItemsCount})</span>
            )}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#9E1B3B]/20 bg-white/85 text-[#8D1734] hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Menú móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#9E1B3B]/15 bg-white px-4 py-3 shadow-md"
          >
            <ul className="flex flex-col divide-y divide-[#BFE2F5]/60">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between min-h-[44px] px-2 text-base transition-colors duration-150 ${
                        isActive
                          ? 'font-bold text-[#9E1B3B]'
                          : 'font-medium text-[#2C1018] hover:text-[#9E1B3B]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-xs font-semibold text-[#9E1B3B]">
                          Actual
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
