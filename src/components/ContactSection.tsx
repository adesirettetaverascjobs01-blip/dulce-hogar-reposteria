import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Clock, Copy, MapPin, Share2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';
import { PageId } from './Header';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  onNavigate: (page: PageId) => void;
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  const [shareUrl, setShareUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    setShareUrl(cleanUrl);
  }, []);

  const handleCopyShareLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;
  const shareStatusText = `¡Hola! Conoce los bizcochos, galletas y postres caseros de ${BUSINESS_INFO.name} en ${BUSINESS_INFO.shortLocation} y haz tu pedido aquí: ${shareUrl}`;
  const shareOnWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(shareStatusText)}`;

  return (
    <section
      id="contacto"
      className="relative py-12 sm:py-16 bg-white text-[#2C1018] min-h-[75vh] overflow-x-hidden"
    >
      {/* Subtle top atmospheric wash matching Inicio & Productos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-[#F8D568]/25 via-[#BFE2F5]/20 to-white"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('inicio');
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8D1734] hover:underline transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </a>
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#8D1734]">
            {BUSINESS_INFO.name} · Atención directa
          </p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#9E1B3B] text-balance">
            Contacto
          </h1>
          <p className="mt-3 text-base text-[#4A2631] leading-relaxed">
            Visítanos o escríbenos en {BUSINESS_INFO.name} para consultar sobre
            nuestros bizcochos, galletas y postres por encargo.
          </p>
        </motion.div>

        {/* Three Balanced Contact Cards: Ubicación, Horario de atención, WhatsApp */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {/* A. Ubicación */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between bg-[#F4FAFE] rounded-3xl border border-[#BFE2F5] p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow duration-200 min-w-0"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F8D568] text-[#8D1734] flex items-center justify-center shadow-xs">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-display text-xl sm:text-2xl font-bold text-[#9E1B3B]">
                Nuestra ubicación
              </h2>

              <p className="mt-2.5 text-base font-semibold text-[#2C1018] leading-relaxed">
                {BUSINESS_INFO.address}.
              </p>
            </div>

            <p className="mt-5 pt-4 border-t border-[#BFE2F5]/80 text-xs sm:text-sm text-[#4A2631]">
              {BUSINESS_INFO.name} · Repostería familiar por encargo.
            </p>
          </motion.article>

          {/* B. Horario de atención */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between bg-[#F4FAFE] rounded-3xl border border-[#BFE2F5] p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow duration-200 min-w-0"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F8D568] text-[#8D1734] flex items-center justify-center shadow-xs">
                <Clock className="w-6 h-6" aria-hidden="true" />
              </div>

              <h2 className="mt-5 font-display text-xl sm:text-2xl font-bold text-[#9E1B3B]">
                Horario de atención
              </h2>

              <p className="mt-2.5 text-base font-bold text-[#2C1018]">
                Lunes a sábado
              </p>
              <p className="mt-1 text-base font-semibold text-[#4A2631] tabular-nums">
                8:00 a. m. – 6:00 p. m.
              </p>
            </div>

            <p className="mt-5 pt-4 border-t border-[#BFE2F5]/80 text-xs sm:text-sm text-[#4A2631]">
              Atendemos tus encargos de lunes a sábado, de 8:00 a. m. a 6:00 p. m.
            </p>
          </motion.article>

          {/* C. WhatsApp */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between bg-white rounded-3xl border-2 border-[#9ACFE9] p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-0"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#9E1B3B] text-white flex items-center justify-center shadow-xs">
                <WhatsAppIcon className="w-6 h-6" />
              </div>

              <h2 className="mt-5 font-display text-xl sm:text-2xl font-bold text-[#9E1B3B]">
                Atención al cliente
              </h2>

              <p className="mt-2.5 text-xl font-extrabold text-[#2C1018] tabular-nums">
                {BUSINESS_INFO.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#4A2631]">
                WhatsApp directo ({BUSINESS_INFO.note})
              </p>
            </div>

            <div className="mt-6">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl shadow-sm transition-all duration-150 active:scale-[0.99] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9E1B3B]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                Contáctanos por WhatsApp
              </a>
            </div>
          </motion.article>
        </div>

        {/* Cherry Shareable Link Card for WhatsApp Status */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 bg-[#8D1734] text-white rounded-3xl p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-center gap-2.5 text-[#F8D568]">
              <Share2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold">
                Enlace para tu estado de WhatsApp
              </span>
            </div>

            <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
              Comparte {BUSINESS_INFO.name}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed">
              Copia este enlace o compártelo directo por WhatsApp para que tus
              familiares y clientes conozcan el menú desde su celular.
            </p>
          </div>

          <div className="lg:col-span-6 min-w-0 space-y-3">
            <div>
              <label htmlFor="share-page-url" className="sr-only">
                Enlace de la página para compartir
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="share-page-url"
                  type="text"
                  readOnly
                  value={shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="flex-1 min-w-0 min-h-[46px] px-3.5 py-2.5 text-sm text-white bg-[#6B0E25] border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F8D568]"
                />

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-[#8D1734] bg-[#F8D568] hover:bg-[#F3C846] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#8D1734] focus-visible:ring-[#F8D568]"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      ¡Enlace copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copiar enlace
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <a
                href="#pedidos"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('pedidos');
                }}
                className="text-sm font-semibold text-[#F8D568] hover:underline whitespace-nowrap"
              >
                Ir al formulario de pedidos →
              </a>

              <a
                href={shareOnWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-[#2C1018] bg-[#BFE2F5] hover:bg-[#A6D7F0] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                Compartir por WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
