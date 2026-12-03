import { HotelContent } from '../data/hotelContent';
import { Hero } from '../components/Hero';
import { HotelEssence } from '../components/HotelEssence';
import { RoomsShowcase } from '../components/RoomsShowcase';
import { ServicesGrid } from '../components/ServicesGrid';
import { GuestReviews } from '../components/GuestReviews';
import { LocationAndFooter } from '../components/LocationAndFooter';

interface PageProps {
  content: HotelContent;
}

export function HomePage({ content }: PageProps) {
  return (
    <main>
      <Hero content={content} />
      <HotelEssence content={content} />
      <RoomsShowcase content={content} showFilter={false} />
      <ServicesGrid content={content} />
      <GuestReviews content={content} />
      <LocationAndFooter content={content} showLocation={true} />
    </main>
  );
}
