import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { HotelContent, buildWhatsAppUrl } from '../data/hotelContent';

interface NavbarProps {
  content: HotelContent;
}

export function Navbar({ content }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const overHero = isHome && !scrolled;

  const waHref = buildWhatsAppUrl(
    content.contact.whatsappNumber,
    `Hola ${content.hotel.name}, quisiera consultar disponibilidad y tarifas en Necochea.`
  );

  const navItems = [
    { label: 'Habitaciones', to: isHome ? '#habitaciones' : '/habitaciones', isAnchor: isHome },
    { label: 'Servicios', to: isHome ? '#servicios' : '/servicios', isAnchor: isHome },
    { label: 'Ubicación', to: isHome ? '#ubicacion' : '/#ubicacion', isAnchor: isHome },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          overHero
            ? 'bg-slate-950/20 backdrop-blur-sm text-white py-3.5'
            : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-slate-900 py-3 shadow-[0_1px_12px_rgba(15,23,42,0.05)]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Clean Sans-Serif Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span
              className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                overHero ? 'bg-white text-ocean' : 'bg-ocean text-white'
              }`}
            >
              M
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-semibold text-base sm:text-lg tracking-tight">
                {content.hotel.name}
              </span>
              <span
                className={`text-[10px] font-medium ${
                  overHero ? 'text-white/75' : 'text-slate-500'
                }`}
              >
                Necochea · Costa Atlántica
              </span>
            </div>
          </Link>

          {/* Desktop 3 Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            {navItems.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.to}
                  className={`text-sm font-medium transition-colors ${
                    overHero
                      ? 'text-white/90 hover:text-white'
                      : 'text-slate-600 hover:text-ocean'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`text-sm font-medium transition-colors ${
                    overHero
                      ? 'text-white/90 hover:text-white'
                      : 'text-slate-600 hover:text-ocean'
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/reservas"
              className={`text-sm font-medium px-3 py-2 rounded-xl transition-colors ${
                overHero
                  ? 'text-white/90 hover:bg-white/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Cotizador
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 bg-ocean hover:bg-ocean-dark text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Reservar</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menú"
            className={`md:hidden p-2.5 rounded-xl transition-colors ${
              overHero ? 'text-white hover:bg-white/10' : 'text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Clean Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[60] bg-slate-900 text-white flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-ocean text-white flex items-center justify-center font-bold text-sm">
                  M
                </span>
                <span className="font-semibold text-lg">{content.hotel.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Cerrar menú"
                className="p-2.5 rounded-xl text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 py-6">
              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className="py-3 px-4 rounded-xl text-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Inicio
              </Link>
              <Link
                to="/habitaciones"
                onClick={() => setDrawerOpen(false)}
                className="py-3 px-4 rounded-xl text-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Habitaciones
              </Link>
              <Link
                to="/servicios"
                onClick={() => setDrawerOpen(false)}
                className="py-3 px-4 rounded-xl text-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Servicios & Desayuno
              </Link>
              <Link
                to="/reservas"
                onClick={() => setDrawerOpen(false)}
                className="py-3 px-4 rounded-xl text-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Cotizador Online
              </Link>
            </nav>

            <div className="border-t border-white/10 pt-5 space-y-3">
              <p className="text-xs text-slate-400">
                Check-in {content.hotel.checkIn} · Check-out {content.hotel.checkOut}
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-ocean hover:bg-ocean-dark text-white py-3.5 px-5 rounded-xl text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discreet Mobile Bottom Quick Bar (Thumb-friendly) */}
      {location.pathname !== '/admin' && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 flex items-center justify-between gap-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.06)]">
          <Link
            to="/reservas"
            className="flex-1 text-center py-2.5 px-3 rounded-xl border border-slate-200 bg-ice text-slate-900 text-xs font-semibold"
          >
            Cotizar estadía
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-ocean text-white text-xs font-semibold"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      )}
    </>
  );
}
