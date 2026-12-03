import { HotelContent } from '../data/hotelContent';
import { ServicesGrid } from '../components/ServicesGrid';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

export function ServicesPage({ content }: PageProps) {
  return (
    <main className="pt-24 bg-alabaster min-h-screen flex flex-col justify-between">
      <div>
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-14">
          <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block mb-2">
            Hospitalidad & Comodidades
          </span>
          <h1 className="font-serif font-normal text-4xl sm:text-6xl text-charcoal">
            Servicios & <em className="italic text-bronze">Desayuno</em>
          </h1>
          <p className="text-sm text-stone-ink max-w-2xl mt-3 leading-relaxed">
            Check-in oficial desde las {content.hotel.checkIn} y Check-out hasta las {content.hotel.checkOut}. Atención presencial las 24 horas y custodia gratuita de equipaje.
          </p>
        </div>
        <ServicesGrid content={content} />
      </div>
      <LocationAndFooter content={content} showLocation={false} />
    </main>
  );
}
