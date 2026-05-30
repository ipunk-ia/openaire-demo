'use client';

import { FadeIn } from './FadeIn';

export function Testimonials() {
  const reviews = [
    {
      name: 'Violita Angelina',
      text: 'Iga-nya juara banget, bahkan lebih baik dari resto khusus iga. Plating juga cantik dan estetik.',
    },
    {
      name: 'Kamila Puri',
      text: 'Luas, asri, pelayan ramah. Masakannya seperti buatan rumah.',
    }
  ];

  return (
    <section className="py-24 bg-obsidian relative border-t border-wood/20">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn className="flex justify-center mb-12">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-golden/30 bg-forest/40">
            <span className="text-golden">⭐</span>
            <span className="text-warm-cream/90 text-sm font-medium">4.8 · 3,489 ulasan Google Maps</span>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
             <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-forest p-8 rounded-tr-3xl rounded-bl-3xl border border-wood/10 relative">
                   <div className="absolute top-6 right-8 text-6xl text-golden/10 font-display font-bold leading-none">"</div>
                   <div className="flex gap-1 mb-4">
                     {[...Array(5)].map((_, i) => <span key={i} className="text-golden text-sm">★</span>)}
                   </div>
                   <p className="text-warm-cream/80 text-lg sm:text-xl font-light italic mb-6 leading-relaxed">
                     "{rev.text}"
                   </p>
                   <p className="text-golden font-bold uppercase tracking-wider text-sm">{rev.name}</p>
                </div>
             </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
