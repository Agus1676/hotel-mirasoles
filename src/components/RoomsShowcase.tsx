import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BedDouble, ChevronLeft, ChevronRight, Users, X } from 'lucide-react';
import { HotelContent, buildWhatsAppUrl } from '../data/hotelContent';

interface RoomsShowcaseProps {
  content: HotelContent;
}

export function RoomsShowcase({ content }: RoomsShowcaseProps) {
  const rooms = content.rooms;
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0]?.id || 'doble-matrimonial');
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const activeRoom = rooms.find((r) => r.id === selectedRoomId) || rooms[0];
  const images = activeRoom?.images?.length ? activeRoom.images : [];
  const safePhotoIdx = activePhoto < images.length ? activePhoto : 0;

  const handleSelectRoom = (id: string) => {
    setSelectedRoomId(id);
    setActivePhoto(0);
  };

  const waUrl = buildWhatsAppUrl(
    content.contact.whatsappNumber,
    `Hola Hotel Mirasoles, quisiera consultar disponibilidad y tarifa para: ${activeRoom.name} (${activeRoom.capacityText}).`
  );

  return (
    <section id="habitaciones" className="py-12 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Compact Header + Horizontal Scrollable Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-ocean block mb-1">
              Alojamiento
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Elegí tu habitación
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Categorías de habitaciones"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {rooms.map((room) => {
              const isSelected = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectRoom(room.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-ocean text-white border-ocean shadow-sm'
                      : 'bg-ice text-slate-600 border-slate-200/80 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {room.name.replace('Habitación ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Protagonist Card */}
        <AnimatePresence mode="wait">
          <motion.article
            key={activeRoom.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.04)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Photo + Mini Gallery */}
            <div className="lg:col-span-7 p-3 sm:p-4 bg-ice flex flex-col gap-3">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-200 group">
                <img
                  src={images[safePhotoIdx]}
                  alt={`${activeRoom.name} foto ${safePhotoIdx + 1}`}
                  onClick={() => setLightbox({ images, index: safePhotoIdx })}
                  className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
                />
                {images.length > 1 && (
                  <span className="absolute bottom-3 right-3 bg-slate-900/75 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-lg">
                    {safePhotoIdx + 1} / {images.length}
                  </span>
                )}
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-3 gap-2.5">
                  {images.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setActivePhoto(i)}
                      className={`aspect-[16/9] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        safePhotoIdx === i
                          ? 'border-ocean opacity-100'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${activeRoom.name} miniatura ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Room Details & Direct Action */}
            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ocean-soft text-ocean text-xs font-semibold">
                    <Users className="w-3.5 h-3.5" />
                    {activeRoom.capacityText}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ice border border-slate-200/80 text-slate-600 text-xs font-medium">
                    <BedDouble className="w-3.5 h-3.5 text-sand-gold" />
                    {activeRoom.area}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {activeRoom.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-1">{activeRoom.bedConfig}</p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{activeRoom.description}</p>

                {/* Clean Amenity Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeRoom.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="px-2.5 py-1 rounded-lg bg-ice border border-slate-200/80 text-slate-700 text-xs font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-slate-500 block">
                    Desde · Desayuno Buffet incluido
                  </span>
                  <span className="text-2xl font-bold text-slate-900">
                    {activeRoom.priceFrom}{' '}
                    <span className="text-xs font-normal text-slate-500">/ noche</span>
                  </span>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center justify-center gap-2 bg-ocean hover:bg-ocean-dark text-white px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Consultar esta habitación</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Cerrar galería"
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Anterior"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
                    : null
                )
              }
              className="absolute left-2 w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={lightbox.images[lightbox.index]}
              alt="Vista ampliada"
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />

            <button
              type="button"
              aria-label="Siguiente"
              onClick={() =>
                setLightbox((prev) =>
                  prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                )
              }
              className="absolute right-2 w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
