'use client';

import { FadeIn } from './FadeIn';
import { useEffect, useState } from 'react';

export function Hero() {
  // Array of floating leaf properties for CSS animation
  const [leaves, setLeaves] = useState<Array<{
    id: number;
    left: string;
    animationDuration: string;
    animationDelay: string;
    opacity: number;
    scale: number;
  }>>([]);

  useEffect(() => {
    setLeaves(Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: `${(Math.random() * 100).toFixed(2)}%`,
      animationDuration: `${(10 + Math.random() * 15).toFixed(2)}s`,
      animationDelay: `-${(Math.random() * 10).toFixed(2)}s`,
      opacity: Number((0.1 + Math.random() * 0.2).toFixed(2)),
      scale: Number((0.5 + Math.random() * 0.8).toFixed(2)),
    })));
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-forest-dark bg-bokeh">
      {/* Decorative Floating Leaves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {leaves.map((leaf) => (
          <div
            key={leaf.id}
            className="absolute -top-10 text-golden animate-leaf"
            style={{
              left: leaf.left,
              animationDuration: leaf.animationDuration,
              animationDelay: leaf.animationDelay,
              opacity: leaf.opacity,
              transform: `scale(${leaf.scale})`,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/24/svg">
              <path d="M21.99 22.01C21.99 22.01 22.01 10.5 12 3C-0.00999928 10.5 2.01 22.01 2.01 22.01C2.01 22.01 12 18.5 21.99 22.01ZM12 8C14.28 12.18 17.5 15.65 21.36 17.15C17.7 15.68 14.49 12.59 12 8Z" opacity="0.4"/>
            </svg>
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <FadeIn delay={0.2}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-golden/30 bg-forest/40 backdrop-blur-sm mb-8 animate-float">
            <span className="text-golden">⭐</span>
            <span className="text-warm-cream/90 text-sm font-medium">4.8 · 3,489 ulasan Google</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-warm-cream leading-[1.1] tracking-tight mb-6">
            Café ala Bali di <br />
            <span className="text-golden italic font-medium">Semarang</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.6}>
          <p className="text-lg md:text-xl text-warm-cream/80 mb-10 max-w-2xl mx-auto font-light">
            Resto · Bar · Market · Open Everyday 09.00 – 22.00
          </p>
        </FadeIn>

        <FadeIn delay={0.8} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-golden hover:bg-golden-dark text-obsidian font-bold transition-all shadow-[0_0_20px_rgba(212,160,23,0.3)] hover:shadow-[0_0_30px_rgba(212,160,23,0.5)]"
          >
            Lihat Menu
          </a>
          <a
            href="#reservasi"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-warm-cream/30 hover:border-golden hover:text-golden text-warm-cream font-medium transition-all backdrop-blur-sm flex items-center justify-center gap-2 group"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 group-hover:text-golden" stroke="currentColor" strokeWidth="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            Reservasi via WhatsApp
          </a>
        </FadeIn>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg  width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-warm-cream)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}
