'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'Bar', href: '#hours' },
    { label: 'Events', href: '#events' },
    { label: 'Reservasi', href: '#reservasi' },
    { label: 'Tentang', href: '#about' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-forest/90 backdrop-blur-md py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-12 rounded-t-full border border-golden bg-forest-dark flex items-center justify-center p-2 relative overflow-hidden transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/24/svg" className="w-5 h-5 text-golden">
              <path d="M12 21A9 9 0 0 1 3 12A9 9 0 0 1 12 3C15 3 17 4 19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 11C12 11 13.5 8 16 8C18.5 8 20 10.5 20 13C20 16 16 19 12 21C8 19 4 16 4 13C4 10.5 5.5 8 8 8C10.5 8 12 11 12 11Z" fill="currentColor" opacity="0.4"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-2xl leading-none text-warm-cream tracking-tight">OPENAIRE</span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-golden/80 font-bold mt-1">Resto · Bar · Market</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-warm-cream/80 hover:text-golden text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservasi"
            className="bg-golden hover:bg-golden-dark text-obsidian px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(212,160,23,0.2)] hover:shadow-[0_0_25px_rgba(212,160,23,0.4)]"
          >
            Reservasi Sekarang
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-warm-cream p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-forest-dark border-t border-forest border-b shadow-xl">
          <div className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-warm-cream py-2 border-b border-forest/50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
