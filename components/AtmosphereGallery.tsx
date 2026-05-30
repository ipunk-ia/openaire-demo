'use client';

import Image from 'next/image';
import { FadeIn } from './FadeIn';
import { useRef } from 'react';

export function AtmosphereGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const images = [
    'https://picsum.photos/seed/resto-vibes1/600/800',
    'https://picsum.photos/seed/resto-vibes2/600/800',
    'https://picsum.photos/seed/resto-vibes3/600/800',
    'https://picsum.photos/seed/resto-vibes4/600/800',
    'https://picsum.photos/seed/resto-vibes5/600/800',
    'https://picsum.photos/seed/resto-vibes6/600/800',
    'https://picsum.photos/seed/resto-vibes7/600/800',
    'https://picsum.photos/seed/resto-vibes8/600/800'
  ];

  return (
    <section className="py-24 bg-obsidian border-y border-wood/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <FadeIn>
           <h2 className="text-3xl md:text-5xl font-display font-bold text-warm-cream text-center md:text-left">
             Atmosphere & <span className="text-golden italic">Gallery</span>
           </h2>
        </FadeIn>
      </div>

      <div className="relative w-full">
         <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-4 px-6 md:px-12 pb-8 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
         >
            {images.map((imgUrl, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="shrink-0 snap-center first:pl-0">
                <div className="relative w-[280px] md:w-[320px] aspect-[4/5] rounded-2xl overflow-hidden border border-wood/20 hover:border-golden/30 transition-all">
                  <Image 
                    src={imgUrl} 
                    alt={`Atmosphere & Gallery ${idx + 1}`} 
                    fill 
                    referrerPolicy="no-referrer"
                    className="object-cover" 
                  />
                  {/* Subtle hover reflection */}
                  <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity mix-blend-overlay"></div>
                </div>
              </FadeIn>
            ))}
         </div>
         {/* Fade edges */}
         <div className="absolute top-0 bottom-0 left-0 w-12 md:w-24 bg-gradient-to-r from-obsidian to-transparent pointer-events-none"></div>
         <div className="absolute top-0 bottom-0 right-0 w-12 md:w-24 bg-gradient-to-l from-obsidian to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
}
