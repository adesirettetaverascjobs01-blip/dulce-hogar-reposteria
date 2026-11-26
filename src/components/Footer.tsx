import { BUSINESS_INFO } from '../data/bakeryData';
import { PageId } from './Header';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string; href: string }[] = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'productos', label: 'Productos', href: '#productos' },
  { id: 'pedidos', label: 'Pedidos', href: '#pedidos' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#8D1734] text-white py-9">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-display font-bold text-lg text-[#F8D568]">
            {BUSINESS_INFO.name}
          </p>
          <p className="mt-0.5 text-xs text-white/85">
            {BUSINESS_INFO.address} · {BUSINESS_INFO.schedule}
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-5 text-sm font-medium text-white"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="hover:text-[#F8D568] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
