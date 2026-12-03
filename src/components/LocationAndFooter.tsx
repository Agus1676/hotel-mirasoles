import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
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

      {/* Senior UX/UI 4-Column Hospitality Footer */}
      <footer className="bg-obsidian text-alabaster pt-16 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
            {/* Col 1: Brand & Promise */}
            <div className="lg:col-span-4 space-y-4">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-block group text-left cursor-pointer"
                aria-label="Volver arriba"
              >
                <span className="font-serif text-3xl text-alabaster group-hover:text-bronze tracking-tight block leading-none transition-colors">
                  {content.hotel.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-bronze font-semibold mt-2 block">
                  Necochea · Costa Atlántica
                </span>
              </Link>
              <p className="text-xs text-alabaster/70 leading-relaxed max-w-sm">
                Hospitalidad costera a 250 metros del mar y del Parque Miguel Lillo. Desayuno buffet continental artesanal incluido y atención directa todo el año.
              </p>
              <div className="pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-md bg-bronze hover:bg-bronze-dark text-white px-5 py-3 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors duration-300"
                >
                  <span>Consultar disponibilidad</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Col 2: Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.22em] text-alabaster/45 font-semibold">
                Explorar
              </h3>
              <ul className="space-y-2.5 text-xs text-alabaster/80">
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

            {/* Col 3: Schedules */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.22em] text-alabaster/45 font-semibold">
                Estadía & Horarios
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                  <span className="text-alabaster/60">Check-in</span>
                  <span className="font-medium text-alabaster">{content.hotel.checkIn}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                  <span className="text-alabaster/60">Check-out</span>
                  <span className="font-medium text-alabaster">{content.hotel.checkOut}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                  <span className="text-alabaster/60">Desayuno Buffet</span>
                  <span className="font-medium text-alabaster">{content.hotel.breakfastHours}</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-alabaster/60">Recepción</span>
                  <span className="font-medium text-bronze">24 Horas</span>
                </div>
              </div>
            </div>

            {/* Col 4: Contact & Address */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.22em] text-alabaster/45 font-semibold">
                Contacto Directo
              </h3>
              <ul className="space-y-3 text-xs text-alabaster/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-bronze mt-0.5 shrink-0" />
                  <span>{content.hotel.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-bronze shrink-0" />
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-bronze transition-colors"
                  >
                    {content.contact.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-bronze shrink-0" />
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="hover:text-bronze transition-colors break-all"
                  >
                    {content.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-alabaster/60">
                  <Clock className="w-3.5 h-3.5 text-bronze shrink-0" />
                  <span>{content.contact.receptionHours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Clean Bottom Bar */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-alabaster/50">
            <p>&copy; 2026 Hotel Mirasoles · Necochea, Buenos Aires, Argentina.</p>
            <div className="flex items-center gap-5">
              <span>Trato directo sin comisiones</span>
              <Link to="/admin" className="text-[10px] opacity-35 hover:opacity-85 transition-opacity">
                Admin
              </Link>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1 text-alabaster/70 hover:text-bronze transition-colors cursor-pointer"
              >
                <span>Subir</span>
                <ArrowUp className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
