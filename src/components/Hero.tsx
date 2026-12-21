import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HotelContent, submitBookingInquiry } from '../data/hotelContent';
import { HOTEL_MEDIA } from '../data/media';
import { EDITORIAL_EASE } from './Reveal';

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
  const [showInteriorMain, setShowInteriorMain] = useState(false);

  const primaryPhoto = content.hero.imageUrl || HOTEL_MEDIA.hero.main;
  const interiorPhoto = '/media/salon-mirasoles.jpg';
  const mainSrc = showInteriorMain ? interiorPhoto : primaryPhoto;
  const secondarySrc = showInteriorMain ? primaryPhoto : interiorPhoto;

  const handleQuickConsult = (e: FormEvent) => {
    e.preventDefault();
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff =
      !isNaN(start.getTime()) && !isNaN(end.getTime())
        ? Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))
        : 1;
    submitBookingInquiry({
      guestName: 'Consulta Rápida Hero',
      checkIn,
      checkOut,
      nights: diff,
      roomName: 'A definir',
      adults: Number(guests) || 2,
      children: 0,
      parking: false,
      comments: '',
      source: 'hero',
    });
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
    <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-alabaster text-charcoal">
      {/* Architectural Warm Sand Split Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[46%] bg-sand border-l border-hairline"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-bronze/[0.06] blur-3xl"
      />

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-20 sm:h-24 relative z-10" />

      {/* Main Split Editorial Hero (Crisp Framed Photos, Zero Pixelation) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 my-auto py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-bronze font-semibold">
              {content.hero.badge}
            </p>

            <h1 className="font-serif font-normal text-4xl sm:text-5xl xl:text-[4.1rem] leading-[1.06] text-charcoal">
              {content.hero.titlePrefix}
              <em className="italic font-normal text-bronze">{content.hero.titleItalic}</em>
              {content.hero.titleSuffix}
            </h1>

            <p className="text-stone-ink text-sm sm:text-base max-w-xl leading-relaxed font-normal">
              {content.hero.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-stone-ink border-t border-hairline">
              <span className="pt-3">Desayuno Buffet Incluido</span>
              <span className="pt-3 text-bronze">·</span>
              <span className="pt-3">A 150m del Mar</span>
              <span className="pt-3 text-bronze">·</span>
              <span className="pt-3">Cocheras Propias</span>
            </div>
          </motion.div>

          {/* Right: Framed Dual-Photo Showcase (keeps photos crisp at natural resolution) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 relative pb-5 sm:pb-6"
          >
            <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden border border-charcoal/10 shadow-[0_24px_60px_-20px_rgba(28,27,25,0.28)] bg-sand">
              <img
                src={mainSrc}
                alt={showInteriorMain ? 'Salón y cartel oficial de Hotel Los Mirasoles en Necochea' : HOTEL_MEDIA.hero.alt}
                className="w-full h-full object-cover object-center transition-opacity duration-500"
              />
            </div>

            {/* Interactive Secondary Photo Inset (swap between facade & lounge) */}
            <button
              type="button"
              onClick={() => setShowInteriorMain((prev) => !prev)}
              aria-label={showInteriorMain ? 'Ver fachada del hotel' : 'Ver salón del hotel'}
              className="group absolute bottom-0 left-3 sm:-left-6 w-36 sm:w-48 aspect-[16/10] rounded-lg overflow-hidden border-[3px] border-alabaster shadow-[0_16px_35px_-10px_rgba(28,27,25,0.35)] bg-sand cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              <img
                src={secondarySrc}
                alt={showInteriorMain ? HOTEL_MEDIA.hero.alt : 'Salón y cartel oficial de Hotel Los Mirasoles'}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-obsidian/80 backdrop-blur-xs text-[9px] uppercase tracking-[0.18em] text-alabaster/95 py-1 px-2 text-center">
                {showInteriorMain ? 'Ver fachada' : 'Ver salón'}
              </span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Integrated Quick Availability Bar at Bottom of Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.18, ease: EDITORIAL_EASE }}
        className="relative z-20 max-w-7xl mx-auto w-full px-6 pb-8 sm:pb-12"
      >
        <form
          onSubmit={handleQuickConsult}
          className="bg-white/95 backdrop-blur-md text-charcoal border border-hairline shadow-[0_18px_45px_-20px_rgba(28,27,25,0.16)] p-4 sm:p-5 lg:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          <div className="lg:col-span-3">
            <label
              htmlFor="hero-checkin"
              className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-1.5"
            >
              Check-in ({content.hotel.checkIn})
            </label>
            <input
              id="hero-checkin"
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent border-b border-hairline focus:border-bronze py-2 text-xs sm:text-sm font-medium text-charcoal focus:outline-none transition-colors"
            />
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="hero-checkout"
              className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-1.5"
            >
              Check-out ({content.hotel.checkOut})
            </label>
            <input
              id="hero-checkout"
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent border-b border-hairline focus:border-bronze py-2 text-xs sm:text-sm font-medium text-charcoal focus:outline-none transition-colors"
            />
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="hero-guests"
              className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-1.5"
            >
              Huéspedes
            </label>
            <select
              id="hero-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-transparent border-b border-hairline focus:border-bronze py-2 text-xs sm:text-sm font-medium text-charcoal focus:outline-none transition-colors cursor-pointer"
            >
              <option value="1">1 Huésped</option>
              <option value="2">2 Huéspedes</option>
              <option value="3">3 Huéspedes</option>
              <option value="4">4 Huéspedes</option>
              <option value="5">5 Huéspedes</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              className="group w-full flex items-center justify-center gap-2.5 rounded-md bg-obsidian hover:bg-bronze text-alabaster py-3.5 px-5 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors duration-300 cursor-pointer"
            >
              <span>Consultar disponibilidad</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
