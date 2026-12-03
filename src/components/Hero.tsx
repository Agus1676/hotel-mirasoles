import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { HotelContent } from '../data/hotelContent';
import { HOTEL_MEDIA } from '../data/media';

interface HeroProps {
  content: HotelContent;
}

function getDefaultDates() {
  const today = new Date();
  const checkIn = new Date(today);
  checkIn.setDate(today.getDate() + 7);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkIn.getDate() + 3);
  return {
    inStr: checkIn.toISOString().split('T')[0],
    outStr: checkOut.toISOString().split('T')[0],
  };
}

export function Hero({ content }: HeroProps) {
  const defaults = getDefaultDates();
  const [checkIn, setCheckIn] = useState(defaults.inStr);
  const [checkOut, setCheckOut] = useState(defaults.outStr);
  const [guests, setGuests] = useState('2');

  const handleQuickConsult = (e: FormEvent) => {
    e.preventDefault();
    const msg =
      `Hola ${content.hotel.name}, quisiera consultar disponibilidad:%0A` +
      `• Ingreso (Check-in ${content.hotel.checkIn}): ${checkIn}%0A` +
      `• Egreso (Check-out ${content.hotel.checkOut}): ${checkOut}%0A` +
      `• Huéspedes: ${guests} ${guests === '1' ? 'persona' : 'personas'}%0A` +
      `Muchas gracias.`;
    const cleanNum = (content.contact.whatsappNumber || '5492262324248').replace(/\D/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative min-h-[82svh] md:min-h-[85svh] flex flex-col justify-end overflow-hidden bg-slate-900 text-white pt-20 pb-8 sm:pb-10">
      {/* Bright Background Photo with Clean Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={content.hero.imageUrl || HOTEL_MEDIA.hero.main}
          alt={HOTEL_MEDIA.hero.alt}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/45 to-slate-950/40" />
      </div>

      {/* Compact Content + Integrated Quick Search Bar */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-medium text-white">
            <MapPin className="w-3.5 h-3.5 text-sand-gold" />
            <span>Necochea · A 250 metros del mar</span>
          </div>

          <h1 className="font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight text-white">
            Tu estadía luminosa y cómoda frente a la costa de Necochea
          </h1>

          <p className="text-slate-200 text-sm sm:text-base max-w-xl leading-relaxed">
            Habitaciones modernas, desayuno buffet continental incluido y atención directa las 24 hs.
          </p>
        </motion.div>

        {/* Compact Mobile-First Quick Availability Bar */}
        <motion.form
          onSubmit={handleQuickConsult}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="bg-white/95 backdrop-blur-md text-slate-900 rounded-2xl border border-slate-200/80 shadow-[0_12px_36px_rgba(15,23,42,0.18)] p-3.5 sm:p-4 grid grid-cols-2 lg:grid-cols-12 gap-3 items-end"
        >
          <div className="col-span-1 lg:col-span-3">
            <label
              htmlFor="hero-checkin"
              className="block text-[11px] font-semibold text-slate-500 mb-1"
            >
              Check-in ({content.hotel.checkIn})
            </label>
            <input
              id="hero-checkin"
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-ice border border-slate-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-ocean"
            />
          </div>

          <div className="col-span-1 lg:col-span-3">
            <label
              htmlFor="hero-checkout"
              className="block text-[11px] font-semibold text-slate-500 mb-1"
            >
              Check-out ({content.hotel.checkOut})
            </label>
            <input
              id="hero-checkout"
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-ice border border-slate-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-ocean"
            />
          </div>

          <div className="col-span-2 lg:col-span-3">
            <label
              htmlFor="hero-guests"
              className="block text-[11px] font-semibold text-slate-500 mb-1"
            >
              Huéspedes
            </label>
            <select
              id="hero-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-ice border border-slate-200 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-ocean cursor-pointer"
            >
              <option value="1">1 Huésped</option>
              <option value="2">2 Huéspedes</option>
              <option value="3">3 Huéspedes</option>
              <option value="4">4 Huéspedes</option>
              <option value="5">5 Huéspedes</option>
            </select>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="group w-full flex items-center justify-center gap-2 bg-ocean hover:bg-ocean-dark text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Consultar disponibilidad</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
