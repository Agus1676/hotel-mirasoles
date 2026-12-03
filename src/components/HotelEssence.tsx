import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HotelContent } from '../data/hotelContent';
import { HOTEL_MEDIA } from '../data/media';
import { Reveal } from './Reveal';

interface HotelEssenceProps {
  content: HotelContent;
}

export function HotelEssence({ content }: HotelEssenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const detailY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      ref={containerRef}
      className="py-20 sm:py-28 lg:py-32 bg-alabaster border-b border-hairline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy Column with Generous Breathing Room */}
          <div className="lg:col-span-5 space-y-7">
            <Reveal>
              <span className="text-[11px] uppercase tracking-[0.22em] text-bronze font-semibold block mb-3">
                {content.essence.eyebrow}
              </span>
              <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] text-charcoal">
                {content.essence.titlePrefix}
                <em className="italic font-normal text-bronze">{content.essence.titleItalic}</em>
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="space-y-4 text-sm sm:text-[15px] text-stone-ink leading-relaxed">
              <p>{content.essence.body}</p>
              <p>{content.essence.secondaryBody}</p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-hairline">
                <div>
                  <span className="font-sans font-semibold text-xl sm:text-2xl text-charcoal block">
                    {content.hotel.checkIn}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink mt-1 block">
                    Check-in
                  </span>
                </div>
                <div>
                  <span className="font-sans font-semibold text-xl sm:text-2xl text-charcoal block">
                    {content.hotel.checkOut}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink mt-1 block">
                    Check-out
                  </span>
                </div>
                <div>
                  <span className="font-sans font-semibold text-xl sm:text-2xl text-charcoal block">250 m</span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-stone-ink mt-1 block">
                    A la playa
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Staggered Two-Photo Composition with Subtle Parallax */}
          <div className="lg:col-span-7 relative">
            <Reveal delay={0.1}>
              <div className="lg:pl-12">
                <div className="aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden bg-sand">
                  <img
                    src={content.essence.primaryImage || HOTEL_MEDIA.essence.primary}
                    alt={HOTEL_MEDIA.essence.primaryAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                  />
                </div>
              </div>
            </Reveal>

            {/* Overlapping Detail Photo */}
            <motion.div
              style={{ y: detailY }}
              className="hidden sm:block w-56 md:w-64 lg:w-72 aspect-[4/3] rounded-xl overflow-hidden border-4 border-alabaster shadow-xl bg-sand sm:-mt-28 lg:-mt-32 relative z-10"
            >
              <img
                src={content.essence.detailImage || HOTEL_MEDIA.essence.detail}
                alt={HOTEL_MEDIA.essence.detailAlt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
