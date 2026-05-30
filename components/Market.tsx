'use client';

import Image from 'next/image';
import { FadeIn } from './FadeIn';

export function Market() {
  const products = [
    { 
      name: 'Artisan Coffee Beans', 
      desc: 'House blend 250g', 
      price: 'Rp 85.000',
      image: 'https://picsum.photos/seed/resto-market1/400/400' 
    },
    { 
      name: 'Tropical Tumbler', 
      desc: 'Exclusive Openaire merch', 
      price: 'Rp 120.000',
      image: 'https://picsum.photos/seed/resto-market2/400/400' 
    },
    { 
      name: 'Local Sweet Treats', 
      desc: 'Oleh-oleh artisan semarang', 
      price: 'Rp 45.000',
      image: 'https://picsum.photos/seed/resto-market3/400/400' 
    },
  ];

  return (
    <section className="py-24 bg-forest-dark">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-warm-cream mb-4">
            The <span className="text-golden italic">Market</span>
          </h2>
          <p className="text-warm-cream/60 max-w-2xl mx-auto">
            Bawa pulang sedikit memori Openaire. Tersedia kurasi suvenir, produk lokal, dan aneka suguhan takeaway di area venue.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((prod, idx) => (
             <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-obsidian border border-wood/20 p-6 rounded-2xl flex flex-col items-center text-center group hover:border-golden/40 transition-colors">
                   <div className="relative w-full h-48 md:h-56 rounded-xl overflow-hidden mb-6 border border-obsidian shadow-lg">
                      <Image 
                        src={prod.image}
                        alt={prod.name}
                        fill
                        referrerPolicy="no-referrer"
                        className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                      />
                   </div>
                   <h3 className="font-bold text-warm-cream text-lg group-hover:text-golden transition-colors">{prod.name}</h3>
                   <p className="text-warm-cream/50 text-sm mb-4">{prod.desc}</p>
                   <span className="text-golden font-mono">{prod.price}</span>
                </div>
             </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
