'use client';

import { FadeIn } from './FadeIn';

export function Hours() {
  const sessions = [
    { label: 'Breakfast', time: '09:00 – 11:00' },
    { label: 'À La Carte', time: '11:30 – 21:00' },
    { label: 'Late Bites', time: '21:00 – 22:00' },
    { label: 'Bar', time: 'All Day' },
  ];

  return (
    <section id="hours" className="py-20 bg-forest-dark border-t border-wood/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <FadeIn className="text-center mb-16">
          <span className="text-golden text-sm font-bold tracking-widest uppercase mb-2 block">Jam Operasional</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-warm-cream">Sesi & Layanan</h2>
        </FadeIn>

        <div className="relative max-w-4xl mx-auto">
          {/* Horizontal line for desktop, vertical for mobile */}
          <div className="absolute left-6 md:left-0 top-0 bottom-0 md:bottom-auto md:top-1/2 w-px md:w-full md:h-px bg-wood/50 md:-translate-y-1/2"></div>
          
          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-8 md:gap-4">
            {sessions.map((session, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="flex relative items-center md:flex-col md:items-center">
                {/* Dot */}
                <div className="w-3 h-3 rounded-full bg-golden absolute left-6 md:left-auto md:static -translate-x-1.5 md:translate-x-0 shadow-[0_0_10px_rgba(212,160,23,0.8)]"></div>
                
                {/* Content */}
                <div className="pl-14 md:pl-0 md:pt-6 md:text-center shrink-0">
                  <h4 className="text-warm-cream font-bold text-lg mb-1">{session.label}</h4>
                  <p className="text-golden/80 font-mono text-sm">{session.time}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
