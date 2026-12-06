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
    <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-obsidian text-alabaster">
      {/* Fullscreen Ken Burns Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={content.hero.imageUrl || HOTEL_MEDIA.hero.main}
          alt={HOTEL_MEDIA.hero.alt}
          className="w-full h-full object-cover object-center animate-ken-burns"
        />
        {/* Subtle directional scrim for crisp editorial legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/55 via-obsidian/30 to-obsidian/85" />
      </div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-20 sm:h-24 relative z-10" />

      {/* Main Editorial Title Block */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 my-auto py-10 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="max-w-3xl space-y-6"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-alabaster/80 font-medium">
            {content.hero.badge}
          </p>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.05] text-alabaster">
            {content.hero.titlePrefix}
            <em className="italic font-normal text-[#DFC49F]">{content.hero.titleItalic}</em>
            {content.hero.titleSuffix}
          </h1>

          <p className="text-alabaster/80 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
            {content.hero.subtitle}
          </p>
        </motion.div>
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
          className="bg-alabaster/95 backdrop-blur-md text-charcoal border border-hairline p-4 sm:p-5 lg:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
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
