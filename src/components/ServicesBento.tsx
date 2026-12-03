import { Car, Clock, Coffee, MapPin, Sparkles, Star, Wifi } from 'lucide-react';
import { HotelContent } from '../data/hotelContent';
import { HOTEL_MEDIA } from '../data/media';

interface ServicesBentoProps {
  content: HotelContent;
}

export function ServicesBento({ content }: ServicesBentoProps) {
  const breakfast = content.services[0];
  const locationSvc = content.services[1];
  const parking = content.services[2];
  const wifi = content.services[3];
  const reception = content.services[4];
  const housekeeping = content.services[5];
  const topReviews = content.reviews.slice(0, 2);

  return (
    <section id="servicios" className="py-12 md:py-16 bg-ice border-y border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-ocean block mb-1">
              Experiencia & Opiniones
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Servicios incluidos y reseñas reales
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Check-in {content.hotel.checkIn} · Check-out {content.hotel.checkOut}
          </p>
        </div>

        {/* Asymmetric Modern Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Featured Photo Card 1: Desayuno Buffet (2 cols) */}
          <div className="lg:col-span-2 relative min-h-[210px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col justify-end p-5 text-white">
            <img
              src={HOTEL_MEDIA.breakfast.main}
              alt={HOTEL_MEDIA.breakfast.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/45 to-slate-950/20" />
            <div className="relative z-10 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold">
                <Coffee className="w-3.5 h-3.5 text-sand-gold" />
                <span>{breakfast.subtitle}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold">{breakfast.title}</h3>
              <p className="text-xs text-slate-200 leading-relaxed max-w-lg">
                Medialunas artesanales, café de grano, frutas frescas y sector seguro sin TACC para celíacos.
              </p>
            </div>
          </div>

          {/* Featured Photo Card 2: Ubicación 250m del mar */}
          <div className="relative min-h-[210px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col justify-end p-5 text-white">
            <img
              src={HOTEL_MEDIA.services.ubicacion.src}
              alt={HOTEL_MEDIA.services.ubicacion.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/45 to-slate-950/20" />
            <div className="relative z-10 space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sand-gold">
                <MapPin className="w-3.5 h-3.5" />
                <span>A 250m del mar</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold">{locationSvc.title}</h3>
              <p className="text-xs text-slate-200 leading-snug">
                Calle 83 Nº 342 · A pasos de la playa y el Parque Miguel Lillo.
              </p>
            </div>
          </div>

          {/* Compact Service Card: Cocheras */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-3">
            <div className="w-9 h-9 rounded-xl bg-ocean-soft text-ocean flex items-center justify-center">
              <Car className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">{parking.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cocheras cubiertas y semicubiertas dentro del predio (reserva previa).
              </p>
            </div>
          </div>

          {/* Compact Service Card: Wi-Fi */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-3">
            <div className="w-9 h-9 rounded-xl bg-ocean-soft text-ocean flex items-center justify-center">
              <Wifi className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">{wifi.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Conexión simétrica sin cargo en habitaciones y áreas comunes.
              </p>
            </div>
          </div>

          {/* Compact Service Card: Recepción 24hs + Mucama */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-ocean-soft text-ocean flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{reception.title}</h3>
                <p className="text-xs text-slate-600">Custodia de valijas sin cargo.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-ocean-soft text-ocean flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{housekeeping.title}</h3>
                <p className="text-xs text-slate-600">Limpieza diaria y ropa de percal.</p>
              </div>
            </div>
          </div>

          {/* Integrated Reviews Block (4.9 ★ + 2 concise reviews) */}
          <div className="md:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-slate-900">4.9</span>
                <div className="flex items-center gap-0.5 text-sand-gold">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-sand-gold stroke-sand-gold" />
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-500">Huéspedes verificados</span>
              </div>
              <span className="text-[11px] font-semibold text-ocean bg-ocean-soft px-2.5 py-1 rounded-full">
                Necochea
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topReviews.map((rev) => (
                <div key={rev.id} className="space-y-1.5">
                  <p className="text-xs text-slate-700 leading-relaxed line-clamp-3">
                    “{rev.quote}”
                  </p>
                  <p className="text-[11px] font-semibold text-slate-900">
                    {rev.author}{' '}
                    <span className="font-normal text-slate-500">· {rev.origin}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
