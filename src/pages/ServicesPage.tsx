import { HotelContent } from '../data/hotelContent';
import { ServicesGrid } from '../components/ServicesGrid';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

export function ServicesPage({ content }: PageProps) {
  return (
    <main className="pt-20 bg-alabaster min-h-screen flex flex-col justify-between">
      <div>
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-10 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block mb-2">
              Hospitalidad & Comodidades
            </span>
            <h1 className="font-serif font-normal text-4xl sm:text-6xl text-charcoal tracking-tight">
              Servicios & <em className="italic text-bronze">Desayuno</em>
            </h1>
          </div>
          <p className="text-sm text-stone-ink max-w-md leading-relaxed">
            Check-in oficial desde las {content.hotel.checkIn} y Check-out hasta las {content.hotel.checkOut}. Atención presencial las 24 horas y custodia gratuita de equipaje.
          </p>
        </div>
        <ServicesGrid content={content} />
      </div>
      <LocationAndFooter content={content} showLocation={false} />
    </main>
  );
}
