import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { HotelContent, RoomItem, buildWhatsAppUrl } from '../data/hotelContent';
import { Reveal, EDITORIAL_EASE } from './Reveal';

interface RoomsShowcaseProps {
  content: HotelContent;
  showFilter?: boolean;
  standalone?: boolean;
}

function RoomEditorialRow({
  room,
  index,
  whatsappNumber,
  onOpenLightbox,
}: {
  room: RoomItem;
  index: number;
  whatsappNumber: string;
  onOpenLightbox: (images: string[], startIndex: number) => void;
}) {
  const [activeImg, setActiveImg] = useState(0);
  const [activeVariant, setActiveVariant] = useState(0);
  const currentVariant = room.variants?.length ? room.variants[activeVariant] : undefined;
  const images = currentVariant?.images?.length
    ? currentVariant.images
    : room.images?.length
      ? room.images
      : [];
  const displayedDescription = currentVariant?.description || room.description;
  const reversed = index % 2 === 1;

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hola Hotel Los Mirasoles, quisiera consultar disponibilidad y tarifa para: ${room.name}${currentVariant ? ` - ${currentVariant.label}` : ''} (${room.capacityText}).`
  );

  const nextImg = () => setActiveImg((prev) => (prev + 1) % images.length);
  const prevImg = () => setActiveImg((prev) => (prev - 1 + images.length) % images.length);

  return (
    <Reveal delay={0.05}>
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center py-12 lg:py-16 border-t border-hairline">
        {/* Large Interactive Image / Gallery Column */}
        <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
          <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-sand group">
            <img
              src={images[activeImg]}
              alt={`${room.name} - vista ${activeImg + 1}`}
              onClick={() => onOpenLightbox(images, activeImg)}
              className="w-full h-full object-cover cursor-pointer transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Subtle image counter & controls */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImg}
                  aria-label="Foto anterior"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-alabaster/90 hover:bg-white text-charcoal flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={nextImg}
                  aria-label="Siguiente foto"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-alabaster/90 hover:bg-white text-charcoal flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                </button>
                <div className="absolute bottom-4 right-4 bg-obsidian/75 backdrop-blur-sm text-alabaster text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
                  {currentVariant ? `${currentVariant.label} · ` : ''}
                  {String(activeImg + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                </div>
              </>
            )}
          </div>

          {/* Compact Single-Row Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex items-center gap-2.5 mt-3 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`relative w-20 sm:w-24 shrink-0 aspect-[16/10] rounded-md overflow-hidden border transition-all cursor-pointer ${
                    activeImg === i
                      ? 'border-bronze opacity-100 ring-1 ring-bronze/40'
                      : 'border-transparent opacity-60 hover:opacity-95'
                  }`}
                >
                  <img src={img} alt={`${room.name} miniatura ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Architectural Spec & Copy Column */}
        <div className={`lg:col-span-5 space-y-6 ${reversed ? 'lg:order-1' : ''}`}>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-bronze font-semibold">
              <span>{room.category}</span>
              <span className="text-stone-ink">{room.area}</span>
            </div>
            <h3 className="font-sans font-semibold text-2xl sm:text-3xl text-charcoal leading-[1.15]">
              {room.name}
            </h3>
            <p className="text-xs uppercase tracking-[0.16em] text-stone-ink pt-1">
              {room.bedConfig} · {room.capacityText}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] text-stone-ink leading-relaxed">
            {displayedDescription}
          </p>

          {/* Optional Room Variant Switcher (e.g. Opción 1 / Opción 2) */}
          {room.variants && room.variants.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {room.variants.map((variant, idx) => (
                <button
                  key={variant.label}
                  type="button"
                  onClick={() => {
                    setActiveVariant(idx);
                    setActiveImg(0);
                  }}
                  className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold border transition-colors cursor-pointer ${
                    activeVariant === idx
                      ? 'bg-obsidian text-alabaster border-obsidian'
                      : 'bg-transparent text-stone-ink border-hairline hover:border-charcoal'
                  }`}
                >
                  {variant.label}
                </button>
              ))}
            </div>
          )}

          {/* Clean Hairline Amenities List */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-hairline text-xs text-charcoal">
            {room.amenities.slice(0, 6).map((item) => (
              <li key={item} className="flex items-start gap-2 py-0.5">
                <span className="text-bronze mt-0.5">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Tariff & Direct WhatsApp CTA */}
          <div className="pt-5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-stone-ink block">
                Tarifa de referencia · Desayuno inc.
              </span>
              <span className="font-sans font-semibold text-2xl sm:text-3xl text-charcoal">
                {room.priceFrom} <span className="text-xs font-normal text-stone-ink">/ noche</span>
              </span>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-obsidian hover:bg-bronze text-alabaster px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors duration-300"
            >
              <span>Consultar esta habitación</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function RoomsShowcase({ content, showFilter = false, standalone = false }: RoomsShowcaseProps) {
  const [filter, setFilter] = useState<'all' | '2' | '3' | '4+'>('all');
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const filteredRooms = content.rooms.filter((room) => {
    if (filter === 'all') return true;
    if (filter === '2') return room.capacity === 2;
    if (filter === '3') return room.capacity === 3;
    if (filter === '4+') return room.capacity >= 4;
    return true;
  });

  return (
    <section
      id="habitaciones"
      className={`${standalone ? 'pt-10 pb-20 sm:pt-12 sm:pb-24' : 'py-20 sm:py-28'} bg-alabaster`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block">
                {standalone ? 'Catálogo Oficial · Necochea' : 'Habitaciones & Suites'}
              </span>
              {standalone ? (
                <h1 className="font-serif font-normal text-4xl sm:text-6xl text-charcoal leading-[1.06] tracking-tight">
                  Habitaciones & <em className="italic text-bronze">Suites</em>
                </h1>
              ) : (
                <h2 className="font-serif font-normal text-3xl sm:text-5xl text-charcoal leading-[1.08]">
                  Espacios luminosos para un descanso <em className="italic text-bronze">auténtico</em>
                </h2>
              )}
              {standalone && (
                <p className="text-sm text-stone-ink max-w-2xl pt-1 leading-relaxed">
                  Todas nuestras habitaciones incluyen Desayuno Buffet continental artesanal ({content.hotel.breakfastHours}), servicio diario de mucama y Wi-Fi de fibra óptica.
                </p>
              )}
            </div>

            {!showFilter ? (
              <Link
                to="/habitaciones"
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-charcoal border-b border-charcoal pb-1 hover:text-bronze hover:border-bronze transition-colors self-start md:self-end"
              >
                <span>Ver catálogo completo</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : (
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: 'Todas' },
                  { key: '2', label: '2 Huéspedes' },
                  { key: '3', label: '3 Huéspedes' },
                  { key: '4+', label: '4 o 5 Huéspedes' },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setFilter(opt.key as 'all' | '2' | '3' | '4+')}
                    className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-medium border transition-colors cursor-pointer ${
                      filter === opt.key
                        ? 'bg-obsidian text-alabaster border-obsidian'
                        : 'bg-transparent text-stone-ink border-hairline hover:border-charcoal hover:text-charcoal'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {/* Alternating Editorial Room Rows */}
        <div>
          {filteredRooms.map((room, index) => (
            <RoomEditorialRow
              key={room.id}
              room={room}
              index={index}
              whatsappNumber={content.contact.whatsappNumber}
              onOpenLightbox={(images, startIndex) => setLightbox({ images, index: startIndex })}
            />
          ))}
        </div>
      </div>

      {/* Minimalist Fullscreen Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[100] bg-obsidian/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar galería"
              className="absolute top-6 right-6 text-alabaster/80 hover:text-white p-2 cursor-pointer"
            >
              <X className="w-7 h-7 stroke-[1.5]" />
            </button>

            <div
              className="relative max-w-5xl w-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Anterior"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index - 1 + prev.images.length) % prev.images.length,
                        }
                      : null
                  )
                }
                className="absolute left-2 sm:left-4 w-11 h-11 bg-obsidian/70 hover:bg-obsidian text-alabaster flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                src={lightbox.images[lightbox.index]}
                alt="Vista ampliada"
                className="max-h-[82vh] w-auto object-contain"
              />

              <button
                type="button"
                aria-label="Siguiente"
                onClick={() =>
                  setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                  )
                }
                className="absolute right-2 sm:right-4 w-11 h-11 bg-obsidian/70 hover:bg-obsidian text-alabaster flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute -bottom-8 text-[11px] uppercase tracking-[0.22em] text-alabaster/70">
                {String(lightbox.index + 1).padStart(2, '0')} / {String(lightbox.images.length).padStart(2, '0')}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
