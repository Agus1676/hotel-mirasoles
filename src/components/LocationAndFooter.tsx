import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { HotelContent, buildWhatsAppUrl } from '../data/hotelContent';

interface LocationAndFooterProps {
  content: HotelContent;
  showLocation?: boolean;
}

export function LocationAndFooter({ content, showLocation = true }: LocationAndFooterProps) {
  const waHref = buildWhatsAppUrl(
    content.contact.whatsappNumber,
    `Hola ${content.hotel.name}, quisiera consultar disponibilidad y tarifas en Necochea.`
  );

  return (
    <>
      {showLocation && (
        <section id="ubicacion" className="py-12 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Compact Contact & Hours Card */}
              <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-ice p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ocean block">
                    Ubicación & Contacto
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    En el centro de Necochea
                  </h2>

                  <div className="space-y-2.5 pt-2 text-sm text-slate-700">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-ocean mt-0.5 shrink-0" />
                      <span>{content.hotel.address}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-ocean mt-0.5 shrink-0" />
                      <span>
                        Check-in: <strong>{content.hotel.checkIn}</strong> · Check-out:{' '}
                        <strong>{content.hotel.checkOut}</strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Mail className="w-4 h-4 text-ocean mt-0.5 shrink-0" />
                      <a
                        href={`mailto:${content.contact.email}`}
                        className="hover:text-ocean transition-colors break-all"
                      >
                        {content.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-ocean hover:bg-ocean-dark text-white px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{content.contact.whatsappDisplay}</span>
                  </a>
                  <Link
                    to="/reservas"
                    className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    Cotizador
                  </Link>
                </div>
              </div>

              {/* Clean Compact Map */}
              <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200/80 min-h-[260px] lg:min-h-[300px] bg-ice">
                <iframe
                  src={content.hotel.mapEmbedUrl}
                  className="w-full h-full min-h-[260px] border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Hotel Mirasoles Necochea"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Compact Dark Slate Footer (py-10 max, NO giant wordmark) */}
      <footer className="bg-slate-900 text-slate-300 py-10 pb-20 md:pb-10 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            {/* Left: Logo + brief tagline */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-ocean text-white flex items-center justify-center font-bold text-xs">
                  M
                </span>
                <span className="font-semibold text-base text-white">{content.hotel.name}</span>
              </div>
              <p className="text-xs text-slate-400">
                Hospitalidad costera a 250m del mar · Necochea, Buenos Aires.
              </p>
            </div>

            {/* Center: Links */}
            <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-300">
              <Link to="/" className="hover:text-white transition-colors">
                Inicio
              </Link>
              <Link to="/habitaciones" className="hover:text-white transition-colors">
                Habitaciones
              </Link>
              <Link to="/servicios" className="hover:text-white transition-colors">
                Servicios
              </Link>
              <Link to="/reservas" className="hover:text-white transition-colors">
                Cotizador
              </Link>
            </nav>

            {/* Right: Contact */}
            <div className="text-xs text-slate-400 space-y-0.5 md:text-right">
              <p className="text-white font-medium">{content.contact.whatsappDisplay}</p>
              <p>{content.contact.email}</p>
            </div>
          </div>

          {/* Minimal Bottom Copyright + Discreet Panel CMS Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
            <p>&copy; 2026 Hotel Mirasoles · Calle 83 Nº 342, Necochea.</p>
            <div className="flex items-center gap-4">
              <span>Check-in {content.hotel.checkIn} · Check-out {content.hotel.checkOut}</span>
              <Link to="/admin" className="opacity-50 hover:opacity-100 transition-opacity">
                Panel CMS
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
