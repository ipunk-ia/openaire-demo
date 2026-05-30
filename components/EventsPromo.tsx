'use client';

import { FadeIn } from './FadeIn';

export function EventsPromo() {
  const events = [
    {
      title: 'BBQ Night All You Can Eat',
      desc: 'Nikmati sajian daging panggang premium di bawah gemerlap lampu malam.',
      tags: ['BBQ Set', 'Weekend', 'Live Music'],
      gradient: 'from-[#5C3D1E]/40 to-[#0A0D08]'
    },
    {
      title: 'Wedding Package',
      desc: 'Wujudkan pernikahan impian berkonsep nature garden di pusat kota.',
      tags: ['Wedding', 'Intimate', 'Venue'],
      gradient: 'from-[#D4A017]/20 to-[#1A2E1A]'
    },
    {
      title: 'Community Gathering',
      desc: 'Ruang luas yang fleksibel untuk kumpul komunitas atau Corporate MICE.',
      tags: ['MICE', 'Komunitas', 'Gathering'],
      gradient: 'from-[#0D2010] to-[#5C3D1E]/30'
    }
  ];

  return (
    <section id="events" className="py-24 bg-obsidian">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-warm-cream mb-4">What's <span className="text-golden italic">On</span></h2>
            <p className="text-warm-cream/60">Temukan promo menarik dan reservasi paket acara Anda.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Graduation 🎓', 'Sweet 17', 'Wedding'].map(tag => (
              <span key={tag} className="px-4 py-2 rounded-full border border-forest bg-forest-dark text-warm-cream/80 text-xs font-bold uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="relative group overflow-hidden rounded-2xl bg-forest aspect-[4/5] border border-wood/20 hover:border-golden/50 transition-all flex flex-col justify-end p-8">
                {/* Background placeholder */}
                <div className={`absolute inset-0 bg-gradient-to-t ${event.gradient} opacity-80 group-hover:scale-105 transition-transform duration-700`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent"></div>
                
                <div className="relative z-10">
                  <div className="flex flex-wrap gap-2 mb-4 shrink-0">
                    {event.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-golden px-2 py-1 border border-golden/30 rounded-md backdrop-blur-sm bg-obsidian/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-warm-cream mb-3 leading-tight">{event.title}</h3>
                  <p className="text-warm-cream/70 text-sm mb-6">{event.desc}</p>
                  <a href="#reservasi" className="inline-block px-5 py-2.5 rounded-full bg-warm-cream hover:bg-golden text-obsidian text-sm font-bold transition-colors">
                    Tanya via WA
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
