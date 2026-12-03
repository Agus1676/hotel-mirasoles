import { HotelContent } from '../data/hotelContent';
import { ServicesBento } from '../components/ServicesBento';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

export function ServicesPage({ content }: PageProps) {
  return (
    <main className="pt-20 bg-ice min-h-screen flex flex-col justify-between">
      <ServicesBento content={content} />
      <LocationAndFooter content={content} showLocation={false} />
    </main>
  );
}
