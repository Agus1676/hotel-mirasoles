import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HotelContent, buildWhatsAppUrl } from '../data/hotelContent';
import { Reveal } from './Reveal';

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
        <section className="py-20 sm:py-28 bg-alabaster">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Contact & Distances */}
              <div className="lg:col-span-5 space-y-8">
                <Reveal>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block mb-3">
                    Ubicación & Contacto
                  </span>
                  <h2 className="font-serif font-normal text-4xl sm:text-5xl text-charcoal leading-[1.06] tracking-tight">
                    En el corazón de la <em className="italic text-bronze">Villa Balnearia</em>
                  </h2>
                </Reveal>

                <Reveal delay={0.08} className="space-y-4 text-sm text-stone-ink">
                  <p>{content.hotel.address}</p>
                  <div className="border-t border-hairline pt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between py-1 border-b border-hairline/70">
                      <span className="text-stone-ink">Playas céntricas</span>
                      <span className="font-semibold text-charcoal">250 metros</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-hairline/70">
                      <span className="text-stone-ink">Peatonal Calle 83</span>
                      <span className="font-semibold text-charcoal">100 metros</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-hairline/70">
                      <span className="text-stone-ink">Parque Miguel Lillo</span>
                      <span className="font-semibold text-charcoal">600 metros</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-hairline/70">
                      <span className="text-stone-ink">Check-in / Check-out</span>
                      <span className="font-semibold text-charcoal">
                        {content.hotel.checkIn} · {content.hotel.checkOut}
                      </span>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.14} className="space-y-2 text-xs">
                  <p>
                    <span className="uppercase tracking-[0.18em] text-stone-ink mr-2">WhatsApp:</span>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-charcoal hover:text-bronze transition-colors"
                    >
                      {content.contact.whatsappDisplay}
                    </a>
                  </p>
                  <p>
                    <span className="uppercase tracking-[0.18em] text-stone-ink mr-2">Email:</span>
                    <a
                      href={`mailto:${content.contact.email}`}
                      className="font-semibold text-charcoal hover:text-bronze transition-colors"
                    >
                      {content.contact.email}
                    </a>
                  </p>
                </Reveal>

                {/* FAQs Compact Accordion */}
                <Reveal delay={0.18} className="pt-4 space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-stone-ink font-semibold block mb-3">
                    Preguntas Frecuentes
                  </span>
                  {content.faqs.map((faq) => (
                    <details
                      key={faq.q}
                      className="border-b border-hairline py-3 group cursor-pointer"
                    >
                      <summary className="text-xs sm:text-sm font-medium text-charcoal flex items-center justify-between gap-4 list-none">
                        <span>{faq.q}</span>
                        <span className="text-bronze text-base leading-none group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="text-xs text-stone-ink mt-2.5 leading-relaxed pr-6">{faq.a}</p>
                    </details>
                  ))}
                </Reveal>
              </div>

              {/* Clean Map */}
              <div className="lg:col-span-7">
                <Reveal delay={0.1}>
                  <div className="aspect-[4/3] sm:aspect-[16/11] w-full rounded-xl overflow-hidden border border-hairline bg-sand">
                    <iframe
                      src={content.hotel.mapEmbedUrl}
                      className="w-full h-full border-0 grayscale-[25%] contrast-[1.02]"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ubicación Hotel Mirasoles Necochea"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Deep Charcoal Impact Footer */}
      <footer className="bg-obsidian text-alabaster pt-20 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top CTA + Links */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
            <div className="md:col-span-5 space-y-5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block">
                Reserva Directa · Sin Comisiones
              </span>
              <h2 className="font-serif font-normal text-4xl sm:text-5xl text-alabaster leading-[1.06] tracking-tight">
                Tu descanso frente al mar comienza acá.
              </h2>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-bronze hover:bg-bronze-dark text-white px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors duration-300"
              >
                <span>Consultar por WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </div>

            <div className="md:col-span-3 space-y-3 text-xs">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.22em] text-alabaster/50 font-semibold">
                Navegación
              </h3>
              <ul className="space-y-2.5 text-alabaster/80">
                <li>
                  <Link to="/" className="hover:text-bronze transition-colors">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link to="/habitaciones" className="hover:text-bronze transition-colors">
                    Habitaciones & Suites
                  </Link>
                </li>
                <li>
                  <Link to="/servicios" className="hover:text-bronze transition-colors">
                    Servicios & Desayuno
                  </Link>
                </li>
                <li>
                  <Link to="/reservas" className="hover:text-bronze transition-colors">
                    Cotizador Online
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-xs text-alabaster/75">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.22em] text-alabaster/50 font-semibold">
                Datos Oficiales
              </h3>
              <p>{content.hotel.address}</p>
              <p>
                Check-in {content.hotel.checkIn} · Check-out {content.hotel.checkOut}
              </p>
              <p>
                WhatsApp:{' '}
                <a href={waHref} target="_blank" rel="noreferrer" className="text-alabaster hover:text-bronze">
                  {content.contact.whatsappDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${content.contact.email}`} className="text-alabaster hover:text-bronze">
                  {content.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Giant Editorial Brand Wordmark (Instrument Serif) */}
          <div className="py-10 sm:py-14 border-b border-white/10 overflow-hidden">
            <p className="font-serif font-normal text-[clamp(2.5rem,9.5vw,8.5rem)] leading-[0.9] tracking-tight text-alabaster/95 text-center select-none whitespace-nowrap">
              HOTEL MIRASOLES
            </p>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-alabaster/50">
            <p>&copy; 2026 Hotel Mirasoles · Necochea, Buenos Aires, Argentina.</p>
            <div className="flex items-center gap-6">
              <span>{content.contact.receptionHours}</span>
              <Link
                to="/admin"
                className="opacity-40 hover:opacity-80 transition-opacity"
              >
                Panel CMS
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
