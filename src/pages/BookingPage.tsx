import { useState, useMemo, FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { HotelContent, submitBookingInquiry } from '../data/hotelContent';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

function getDefaultRange() {
  const today = new Date();
  const inDate = new Date(today);
  inDate.setDate(today.getDate() + 7);
  const outDate = new Date(inDate);
  outDate.setDate(inDate.getDate() + 4);
  return {
    inStr: inDate.toISOString().split('T')[0],
    outStr: outDate.toISOString().split('T')[0],
  };
}

export function BookingPage({ content }: PageProps) {
  const defaults = getDefaultRange();
  const [checkIn, setCheckIn] = useState(defaults.inStr);
  const [checkOut, setCheckOut] = useState(defaults.outStr);
  const [roomName, setRoomName] = useState(content.rooms[0]?.name || 'Habitación Doble Matrimonial');
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');
  const [guestName, setGuestName] = useState('');
  const [parking, setParking] = useState(false);
  const [comments, setComments] = useState('');

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitBookingInquiry({
      guestName: guestName || 'Consulta Web',
      checkIn,
      checkOut,
      nights: nights || 1,
      roomName,
      adults: Number(adults) || 2,
      children: Number(children) || 0,
      parking,
      comments: comments.trim(),
      source: 'cotizador',
    });
    const message =
      `Hola ${content.hotel.name}, solicito cotización y disponibilidad:%0A` +
      `• Titular: ${guestName || 'Sin especificar'}%0A` +
      `• Check-in (${content.hotel.checkIn}): ${checkIn}%0A` +
      `• Check-out (${content.hotel.checkOut}): ${checkOut} (${nights} ${nights === 1 ? 'noche' : 'noches'})%0A` +
      `• Categoría: ${roomName}%0A` +
      `• Pasajeros: ${adults} adultos${children !== '0' ? ` + ${children} menores` : ''}%0A` +
      `• Cochera: ${parking ? 'Sí, solicito lugar' : 'No requerida'}%0A` +
      (comments.trim() ? `• Observaciones: ${comments.trim()}%0A` : '') +
      `Muchas gracias.`;
    const cleanNum = (content.contact.whatsappNumber || '5492262324248').replace(/\D/g, '');
    window.open(`https://wa.me/${cleanNum}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="pt-24 bg-alabaster min-h-screen flex flex-col justify-between">
      <div className="max-w-4xl mx-auto w-full px-6 py-12 sm:py-16">
        <div className="mb-10 space-y-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block">
            Reserva Directa · Sin Intermediarios
          </span>
          <h1 className="font-serif font-normal text-4xl sm:text-5xl text-charcoal">
            Cotizador de <em className="italic text-bronze">Estadía</em>
          </h1>
          <p className="text-sm text-stone-ink max-w-xl leading-relaxed">
            Completá las fechas y tus preferencias. Calculamos las noches en vivo y preparamos tu consulta ordenada para enviarla directo a Recepción por WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-hairline p-6 sm:p-10 space-y-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="res-checkin"
                className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
              >
                Fecha de Ingreso (Check-in {content.hotel.checkIn})
              </label>
              <input
                id="res-checkin"
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border-b border-hairline focus:border-bronze py-2.5 text-sm text-charcoal bg-transparent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="res-checkout"
                className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
              >
                Fecha de Egreso (Check-out {content.hotel.checkOut})
              </label>
              <input
                id="res-checkout"
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border-b border-hairline focus:border-bronze py-2.5 text-sm text-charcoal bg-transparent focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-sand border border-hairline p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-stone-ink block">
                Duración calculada
              </span>
              <p className="font-serif text-2xl text-charcoal">
                {nights > 0 ? `${nights} ${nights === 1 ? 'noche' : 'noches'}` : 'Seleccioná fechas válidas'}
              </p>
            </div>
            <span className="text-xs text-bronze font-medium">
              {nights >= 5 ? 'Aplica 15% OFF por estadía de 5+ noches' : 'Desayuno Buffet continental incluido'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="res-room"
                className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
              >
                Habitación
              </label>
              <select
                id="res-room"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="w-full border-b border-hairline focus:border-bronze py-2.5 text-sm text-charcoal bg-transparent focus:outline-none"
              >
                {content.rooms.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name}
                  </option>
                ))}
                <option value="Indistinto / Lo disponible">Indistinto / Lo disponible</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="res-adults"
                className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
              >
                Adultos
              </label>
              <select
                id="res-adults"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full border-b border-hairline focus:border-bronze py-2.5 text-sm text-charcoal bg-transparent focus:outline-none"
              >
                <option value="1">1 Adulto</option>
                <option value="2">2 Adultos</option>
                <option value="3">3 Adultos</option>
                <option value="4">4 Adultos</option>
                <option value="5">5 Adultos</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="res-children"
                className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
              >
                Menores
              </label>
              <select
                id="res-children"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="w-full border-b border-hairline focus:border-bronze py-2.5 text-sm text-charcoal bg-transparent focus:outline-none"
              >
                <option value="0">Sin menores</option>
                <option value="1">1 menor</option>
                <option value="2">2 menores</option>
                <option value="3">3 menores</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
            <div>
              <label
                htmlFor="res-name"
                className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
              >
                Nombre y Apellido
              </label>
              <input
                id="res-name"
                type="text"
                required
                placeholder="Ej: Carolina Rossi"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full border-b border-hairline focus:border-bronze py-2.5 text-sm text-charcoal bg-transparent focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-3 cursor-pointer py-2 text-xs sm:text-sm text-charcoal">
              <input
                type="checkbox"
                checked={parking}
                onChange={(e) => setParking(e.target.checked)}
                className="w-4 h-4 accent-bronze"
              />
              <span>Solicitar espacio de cochera en el predio</span>
            </label>
          </div>

          <div>
            <label
              htmlFor="res-comments"
              className="block text-[10px] uppercase tracking-[0.2em] text-stone-ink font-semibold mb-2"
            >
              Observaciones (Opcional)
            </label>
            <textarea
              id="res-comments"
              rows={3}
              placeholder="Horario aproximado de llegada, practicuna, opciones celíacas sin TACC, etc."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full border border-hairline focus:border-bronze p-3 text-sm text-charcoal bg-alabaster/40 focus:outline-none"
            />
          </div>

          <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-stone-ink">
              Recepción Oficial · WhatsApp <strong className="text-charcoal">{content.contact.whatsappDisplay}</strong>
            </p>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2.5 bg-obsidian hover:bg-bronze text-alabaster px-6 py-4 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
            >
              <span>Enviar consulta por WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </div>
      <LocationAndFooter content={content} showLocation={false} />
    </main>
  );
}
