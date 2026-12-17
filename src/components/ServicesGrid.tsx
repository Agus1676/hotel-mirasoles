import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Car, Clock, Coffee, MapPin, Sparkles } from 'lucide-react';
import { HotelContent, ServiceItem } from '../data/hotelContent';
import { HOTEL_MEDIA } from '../data/media';
import { Reveal, EDITORIAL_EASE } from './Reveal';

interface ServicesGridProps {
  content: HotelContent;
}

const SERVICE_ICONS: Record<string, typeof Coffee> = {
  'desayuno-buffet': Coffee,
  ubicacion: MapPin,
  cocheras: Car,
  recepcion: Clock,
  mucama: Sparkles,
};

function resolveServiceKey(service?: ServiceItem): string {
  if (!service) return 'desayuno-buffet';
  if (HOTEL_MEDIA.services[service.id]) return service.id;
  const text = `${service.id} ${service.title}`.toLowerCase();
  if (text.includes('desayuno')) return 'desayuno-buffet';
  if (text.includes('cochera') || text.includes('estacionamiento')) return 'cocheras';
  if (text.includes('recepci') || text.includes('24')) return 'recepcion';
  if (text.includes('mucama') || text.includes('limpieza')) return 'mucama';
  if (text.includes('turis') || text.includes('ubicaci') || text.includes('playa')) return 'ubicacion';
  return 'desayuno-buffet';
}

export function ServicesGrid({ content }: ServicesGridProps) {
  const services = content.services;
  const [activeId, setActiveId] = useState<string>(services[0]?.id || 'desayuno-buffet');
  const activeService = services.find((s) => s.id === activeId) || services[0];
  const activeKey = resolveServiceKey(activeService);
  const activeMedia =
    HOTEL_MEDIA.services[activeKey] || HOTEL_MEDIA.services['desayuno-buffet'];

  return (
    <>
      {/* Editorial Breakfast Spotlight (Deep Charcoal Contrast) */}
      <section className="py-20 sm:py-28 bg-obsidian text-alabaster">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block mb-3">
                  Gastronomía Matutina
                </span>
                <h2 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-alabaster leading-[1.06] tracking-tight">
                  Mañanas con aroma a café recién molido y <em className="italic text-[#DFC49F]">medialunas</em>
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="text-alabaster/75 text-sm sm:text-[15px] leading-relaxed">
                  Todas nuestras tarifas incluyen el Desayuno Buffet continental artesanal servido en nuestro salón luminoso de {content.hotel.breakfastHours}: pastelería fresca, pan de campo, frutas de estación, fiambres y sector seguro sin TACC para celíacos.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  <div>
                    <span className="font-sans font-semibold text-lg sm:text-xl text-alabaster block">
                      {content.hotel.breakfastHours}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-alabaster/55 mt-1 block">
                      Todos los días
                    </span>
                  </div>
                  <div>
                    <span className="font-sans font-semibold text-lg sm:text-xl text-[#DFC49F] block">
                      Sin TACC
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-alabaster/55 mt-1 block">
                      Opción celíacos
                    </span>
                  </div>
                  <div>
                    <span className="font-sans font-semibold text-lg sm:text-xl text-alabaster block">
                      Incluido
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-alabaster/55 mt-1 block">
                      Sin recargos
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <Link
                  to="/servicios"
                  className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] font-medium text-alabaster border-b border-bronze pb-1.5 hover:text-bronze transition-colors pt-2"
                >
                  <span>Explorar servicios del hotel</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-charcoal">
                    <img
                      src={HOTEL_MEDIA.breakfast.main}
                      alt={HOTEL_MEDIA.breakfast.alt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                  </div>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-charcoal">
                    <img
                      src={HOTEL_MEDIA.breakfast.secondary}
                      alt={HOTEL_MEDIA.breakfast.secondaryAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 2-Column Services Showcase (Sticky Photo + Editorial List / Mobile Accordion) */}
      <section className="py-20 sm:py-28 bg-sand border-b border-hairline">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl space-y-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block">
                  Servicios & Comodidades
                </span>
                <h2 className="font-serif font-normal text-4xl sm:text-5xl text-charcoal leading-[1.06] tracking-tight">
                  Todo resuelto con <em className="italic text-bronze">prolijidad</em>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-stone-ink max-w-sm leading-relaxed">
                Seleccioná cada servicio para ver los detalles de tu estadía en Necochea.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column (Sticky on Desktop, Top Preview on Mobile) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-alabaster border border-hairline shadow-sm">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMedia.src}
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-transparent p-6">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#DFC49F] font-semibold block">
                    {activeService?.number} · {activeService?.badge}
                  </span>
                  <p className="font-sans font-medium text-sm sm:text-base text-alabaster mt-1">
                    {activeService?.title}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Editorial List / Accordion */}
            <div className="lg:col-span-7 border-t border-stone-300/80">
              {services.map((service) => {
                const isActive = service.id === activeId;
                const resolvedKey = resolveServiceKey(service);
                const Icon = SERVICE_ICONS[resolvedKey] || Sparkles;

                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveId(service.id)}
                    className={`border-b border-stone-300/80 transition-colors duration-300 ${
                      isActive ? 'bg-alabaster/60' : 'hover:bg-alabaster/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(service.id)}
                      aria-expanded={isActive}
                      className="w-full text-left py-6 px-4 sm:px-6 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-center gap-4 sm:gap-6">
                        <span
                          className={`font-sans text-xs font-semibold tracking-[0.18em] transition-colors ${
                            isActive ? 'text-bronze' : 'text-stone-ink/70'
                          }`}
                        >
                          {service.number}
                        </span>
                        <h3
                          className={`font-sans text-lg sm:text-xl font-semibold transition-colors ${
                            isActive ? 'text-charcoal' : 'text-charcoal/75'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-stone-ink font-medium">
                          {service.badge}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                            isActive
                              ? 'bg-obsidian text-alabaster border-obsidian'
                              : 'border-stone-300/90 text-stone-ink'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 stroke-[1.75]" />
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 sm:px-6 pb-6 pl-12 sm:pl-16 space-y-3">
                            <p className="text-xs sm:text-sm text-stone-ink leading-relaxed">
                              {service.description}
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.18em] text-bronze font-semibold">
                              {service.subtitle}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
