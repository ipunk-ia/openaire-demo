'use client';

import Image from 'next/image';
import { FadeIn } from './FadeIn';

export function MenuHighlights() {
  const items = [
    {
      name: 'Nasgor Iga Bakar',
      price: 'Rp 120k',
      badge: 'Signature',
      image: 'https://picsum.photos/seed/resto-nasgor/800/800'
    },
    {
      name: 'Iga Bakar Pandawa',
      price: 'Rp 150k',
      image: 'https://picsum.photos/seed/resto-iga/600/600'
    },
    {
      name: 'Brunch on Tray',
      price: 'Rp 85k',
      image: 'https://picsum.photos/seed/resto-brunch/600/600'
    },
    {
      name: 'Butterscotch Latte',
      price: 'Rp 50k',
      image: 'https://picsum.photos/seed/resto-coffee/600/600'
    },
    {
      name: 'Pisang Goreng Malaka',
      price: 'Rp 45k',
      image: 'https://picsum.photos/seed/resto-snack/600/600'
    },
    {
      name: 'Es Kelapa Muda Premium',
      price: 'Rp 45k',
      image: 'https://picsum.photos/seed/resto-dessert/600/600'
    }
  ];

  return (
    <section id="menu" className="py-24 bg-obsidian relative">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-warm-cream mb-4">
            Menu <span className="text-golden italic">Pilihan</span>
          </h2>
          <p className="text-warm-cream/60">Eksplorasi rasa global dalam suasana tropis</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const isLarge = idx === 0;
            return (
              <FadeIn 
                key={idx} 
                delay={idx * 0.1}
                className={`group relative overflow-hidden rounded-2xl border border-wood/20 hover:border-golden/40 transition-all ${
                  isLarge ? 'md:col-span-2 md:row-span-2 min-h-[400px] md:min-h-full' : 'min-h-[260px]'
                }`}
              >
                <Image 
                  src={item.image}
                  alt={item.name}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/40 to-transparent"></div>
                
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end">
                  {item.badge && (
                    <div className="mb-3 self-start bg-golden/20 backdrop-blur-md text-golden text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest border border-golden/30">
                      {item.badge}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-end gap-4">
                    <h3 className={`${isLarge ? 'text-2xl md:text-3xl' : 'text-xl'} font-display font-medium text-warm-cream group-hover:text-golden transition-colors`}>
                      {item.name}
                    </h3>
                    <span className="font-mono text-sm px-3 py-1 bg-obsidian/80 backdrop-blur-sm rounded-full text-golden shrink-0 border border-wood/30 mb-1">
                      {item.price}
                    </span>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.4} className="mt-16 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 group text-golden font-medium hover:text-warm-cream transition-colors text-sm uppercase tracking-widest"
          >
            View Full Menu
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
