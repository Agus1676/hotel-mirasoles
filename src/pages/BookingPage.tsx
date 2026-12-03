import { useState, useMemo, FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { HotelContent } from '../data/hotelContent';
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
    <main className="pt-20 bg-ice min-h-screen flex flex-col justify-between">
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-6 space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-ocean block">
            Reserva Directa · Sin Intermediarios
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900">
            Cotizador de Estadía
          </h1>
          <p className="text-sm text-slate-600">
            Calculá tus noches y enviá la consulta directa a Recepción por WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="res-checkin"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Ingreso (Check-in {content.hotel.checkIn})
              </label>
              <input
                id="res-checkin"
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-ice border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-ocean"
              />
            </div>

            <div>
              <label
                htmlFor="res-checkout"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Egreso (Check-out {content.hotel.checkOut})
              </label>
              <input
                id="res-checkout"
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-ice border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-ocean"
              />
            </div>
          </div>

          <div className="bg-ocean-soft border border-ocean/15 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-medium text-ocean block">Duración calculada</span>
              <p className="text-xl font-bold text-slate-900">
                {nights > 0 ? `${nights} ${nights === 1 ? 'noche' : 'noches'}` : 'Seleccioná fechas'}
              </p>
            </div>
            <span className="text-xs font-semibold text-ocean">
              {nights >= 5 ? '15% OFF por 5+ noches' : 'Desayuno Buffet incluido'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="res-room" className="block text-xs font-semibold text-slate-600 mb-1.5">
                Habitación
              </label>
              <select
                id="res-room"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="w-full bg-ice border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-ocean"
              >
                {content.rooms.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name}
                  </option>
                ))}
                <option value="Indistinto / Lo disponible">Indistinto</option>
              </select>
            </div>

            <div>
              <label htmlFor="res-adults" className="block text-xs font-semibold text-slate-600 mb-1.5">
                Adultos
              </label>
              <select
                id="res-adults"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full bg-ice border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-ocean"
              >
                <option value="1">1 Adulto</option>
                <option value="2">2 Adultos</option>
                <option value="3">3 Adultos</option>
                <option value="4">4 Adultos</option>
                <option value="5">5 Adultos</option>
              </select>
            </div>

            <div>
              <label htmlFor="res-children" className="block text-xs font-semibold text-slate-600 mb-1.5">
                Menores
              </label>
              <select
                id="res-children"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="w-full bg-ice border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-ocean"
              >
                <option value="0">Sin menores</option>
                <option value="1">1 menor</option>
                <option value="2">2 menores</option>
                <option value="3">3 menores</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label htmlFor="res-name" className="block text-xs font-semibold text-slate-600 mb-1.5">
                Nombre y Apellido
              </label>
              <input
                id="res-name"
                type="text"
                required
                placeholder="Ej: Carolina Rossi"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full bg-ice border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-ocean"
              />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer pt-5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={parking}
                onChange={(e) => setParking(e.target.checked)}
                className="w-4 h-4 accent-ocean rounded"
              />
              <span>Solicitar espacio de cochera</span>
            </label>
          </div>

          <div>
            <label htmlFor="res-comments" className="block text-xs font-semibold text-slate-600 mb-1.5">
              Observaciones (Opcional)
            </label>
            <textarea
              id="res-comments"
              rows={2}
              placeholder="Horario aproximado de llegada, practicuna, opciones sin TACC, etc."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full bg-ice border border-slate-200 rounded-xl p-3 text-sm text-slate-900 focus:outline-none focus:border-ocean"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              WhatsApp oficial: <strong className="text-slate-900">{content.contact.whatsappDisplay}</strong>
            </p>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 bg-ocean hover:bg-ocean-dark text-white px-6 py-3.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Enviar consulta por WhatsApp</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </form>
      </div>
      <LocationAndFooter content={content} showLocation={false} />
    </main>
  );
}
