import { HotelContent } from '../data/hotelContent';
import { RoomsShowcase } from '../components/RoomsShowcase';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

export function RoomsPage({ content }: PageProps) {
  return (
    <main className="pt-24 bg-alabaster min-h-screen flex flex-col justify-between">
      <div>
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-6 border-b border-hairline">
          <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block mb-2">
            Catálogo Oficial · Necochea
          </span>
          <h1 className="font-serif font-normal text-4xl sm:text-6xl text-charcoal">
            Habitaciones & <em className="italic text-bronze">Suites</em>
          </h1>
          <p className="text-sm text-stone-ink max-w-2xl mt-3 leading-relaxed">
            Todas nuestras habitaciones incluyen Desayuno Buffet continental artesanal ({content.hotel.breakfastHours}), servicio diario de mucama y Wi-Fi de fibra óptica.
          </p>
        </div>
        <RoomsShowcase content={content} showFilter={true} />
      </div>
      <LocationAndFooter content={content} showLocation={false} />
    </main>
  );
}
