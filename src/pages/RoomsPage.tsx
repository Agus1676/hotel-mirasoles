import { HotelContent } from '../data/hotelContent';
import { RoomsShowcase } from '../components/RoomsShowcase';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

export function RoomsPage({ content }: PageProps) {
  return (
    <main className="pt-20 bg-white min-h-screen flex flex-col justify-between">
      <RoomsShowcase content={content} />
      <LocationAndFooter content={content} showLocation={false} />
    </main>
  );
}
