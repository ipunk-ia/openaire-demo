'use client';

import { FadeIn } from './FadeIn';

export function About() {
  const amenities = [
    { label: 'Resto', icon: '🍽️' },
    { label: 'Bar', icon: '🍸' },
    { label: 'Market', icon: '🛍️' },
    { label: 'Parkir Luas', icon: '🚗' },
    { label: 'Mushola', icon: '🕌' },
    { label: 'Live Music', icon: '🎸' }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-forest relative border-y border-wood/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Structural Typographic Layout */}
          <FadeIn direction="right">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-golden leading-tight">
                When Productivity Meets Comfort.
              </h2>
              <div className="h-px w-24 bg-golden/30"></div>
              <h3 className="text-2xl font-light italic text-warm-cream/80">
                "Life Happens, Coffee Helps."
              </h3>
            </div>
          </FadeIn>

          {/* Right Column - Description & Amenities */}
          <FadeIn direction="left" delay={0.2}>
            <div className="space-y-10">
              <p className="text-lg text-warm-cream/80 leading-relaxed font-light">
                Terletak strategis dekat Pantai Marina, Openaire menghadirkan ruang terbuka hijau yang luas dan asri. Nikmati perpaduan harmonis antara lingkungan penuh tanaman tropis, menu global pilihan, dan suasana hangat yang cocok untuk berkumpul bersama komunitas, makan santai, hingga perayaan spesial.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {amenities.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-forest-dark border border-wood/10 hover:border-golden/30 transition-colors">
                    <span className="text-2xl block">{item.icon}</span>
                    <span className="text-sm font-medium text-warm-cream/90">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-golden/10 to-transparent border border-golden/20">
                <p className="text-golden font-medium italic">
                  "Tempat nongkrong trendi dan luas dengan menu global di lingkungan penuh tanaman."
                </p>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
