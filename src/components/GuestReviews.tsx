import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { HotelContent } from '../data/hotelContent';
import { Reveal } from './Reveal';

interface GuestReviewsProps {
  content: HotelContent;
}

export function GuestReviews({ content }: GuestReviewsProps) {
  const reviews = content.reviews;
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);
  const clampedStart = Math.min(startIndex, maxIndex);

  const prev = () => setStartIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setStartIndex((i) => (i >= maxIndex ? 0 : i + 1));

  const visibleReviews = reviews.slice(clampedStart, clampedStart + visibleCount);

  return (
    <section className="py-20 sm:py-28 bg-reviews border-b border-hairline">
      <div className="max-w-7xl mx-auto px-6">
        {/* Bold Verified Rating Header + Circular Carousel Controls */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-stone-300/70">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block">
                Experiencias Reales
              </span>
              <h2 className="font-serif font-normal text-4xl sm:text-5xl text-charcoal leading-[1.06] tracking-tight">
                Lo que destacan nuestros <em className="italic text-bronze">huéspedes</em>
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-6">
              <div className="flex items-center gap-4 bg-card-soft border border-hairline rounded-md px-5 py-3">
                <span className="font-sans font-semibold text-2xl sm:text-3xl text-charcoal tracking-tight">
                  4.9 / 5
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-0.5 text-bronze">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="w-3.5 h-3.5 fill-bronze stroke-bronze" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink font-semibold block">
                    Huéspedes verificados
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Reseña anterior"
                  className="w-11 h-11 rounded-full border border-charcoal/25 bg-card-soft hover:bg-obsidian hover:text-alabaster hover:border-obsidian text-charcoal flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Siguiente reseña"
                  className="w-11 h-11 rounded-full border border-charcoal/25 bg-card-soft hover:bg-obsidian hover:text-alabaster hover:border-obsidian text-charcoal flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Carousel of Clean Cards */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="bg-card-soft border border-hairline rounded-md p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors duration-300 hover:border-bronze/50"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl leading-none text-bronze/60 select-none">
                    “
                  </span>
                  <span className="font-sans text-xs font-semibold text-charcoal">
                    {review.rating}
                  </span>
                </div>
                <p className="font-sans text-sm sm:text-[15px] text-charcoal leading-relaxed">
                  {review.quote}
                </p>
              </div>

              <div className="pt-5 border-t border-hairline">
                <h3 className="font-sans font-semibold text-sm text-charcoal">{review.author}</h3>
                <p className="text-xs text-stone-ink mt-0.5">
                  {review.origin} · {review.stayType}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
