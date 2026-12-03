import { HotelContent } from '../data/hotelContent';
import { Hero } from '../components/Hero';
import { RoomsShowcase } from '../components/RoomsShowcase';
import { ServicesBento } from '../components/ServicesBento';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

export function HomePage({ content }: PageProps) {
  return (
    <main>
      <Hero content={content} />
      <RoomsShowcase content={content} />
      <ServicesBento content={content} />
      <LocationAndFooter content={content} showLocation={true} />
    </main>
  );
}
