import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { HotelContent, buildWhatsAppUrl } from '../data/hotelContent';
import { EDITORIAL_EASE } from './Reveal';

interface NavbarProps {
  content: HotelContent;
}

const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/habitaciones', label: 'Habitaciones' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/reservas', label: 'Cotizador' },
];

export function Navbar({ content }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const useLightText = isHome && !scrolled;

  const waHref = buildWhatsAppUrl(
    content.contact.whatsappNumber,
    `Hola ${content.hotel.name}, quisiera consultar disponibilidad y tarifas en Necochea.`
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          useLightText
            ? 'bg-transparent text-alabaster py-5'
            : 'bg-alabaster/90 backdrop-blur-md border-b border-hairline text-charcoal py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-baseline gap-2.5"
          >
            <span
              className={`font-serif text-2xl sm:text-[26px] font-medium tracking-tight transition-colors ${
                useLightText ? 'text-alabaster' : 'text-charcoal'
              }`}
            >
              {content.hotel.name}
            </span>
            <span
              className={`hidden sm:inline text-[10px] uppercase tracking-[0.24em] font-medium transition-colors ${
                useLightText ? 'text-alabaster/70' : 'text-stone-ink'
              }`}
            >
              Necochea
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative text-[11px] uppercase tracking-[0.2em] font-medium transition-colors pb-1 ${
                    useLightText
                      ? active
                        ? 'text-white'
                        : 'text-alabaster/75 hover:text-white'
                      : active
                      ? 'text-charcoal'
                      : 'text-stone-ink hover:text-charcoal'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-px ${
                        useLightText ? 'bg-bronze' : 'bg-bronze'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className={`group inline-flex items-center gap-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold px-5 py-2.5 border transition-colors duration-300 ${
                useLightText
                  ? 'border-alabaster/40 text-alabaster hover:bg-alabaster hover:text-charcoal'
                  : 'border-charcoal text-charcoal hover:bg-charcoal hover:text-alabaster'
              }`}
            >
              <span>Reservar</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menú"
            className={`lg:hidden p-2 transition-colors ${
              useLightText ? 'text-alabaster' : 'text-charcoal'
            }`}
          >
            <Menu className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[60] bg-obsidian text-alabaster flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <span className="font-serif text-2xl font-medium block">{content.hotel.name}</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-bronze">
                  Necochea · Costa Atlántica
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Cerrar menú"
                className="p-2 text-alabaster/80 hover:text-white"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 py-8">
              {NAV_LINKS.map((link, idx) => {
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-baseline gap-4 font-serif text-3xl sm:text-4xl transition-colors ${
                      active ? 'text-bronze italic' : 'text-alabaster hover:text-bronze'
                    }`}
                  >
                    <span className="font-sans text-[11px] tracking-[0.2em] text-alabaster/40">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-white/10 pt-6 space-y-4">
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-alabaster/65">
                <span>Check-in: {content.hotel.checkIn}</span>
                <span>Check-out: {content.hotel.checkOut}</span>
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="group w-full flex items-center justify-between px-5 py-3.5 bg-bronze text-white text-xs uppercase tracking-[0.18em] font-medium"
              >
                <span>Consultar por WhatsApp</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
