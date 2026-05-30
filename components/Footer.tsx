export function Footer() {
  return (
    <footer className="bg-obsidian pt-16 pb-8 border-t border-wood/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-16">
          <div className="text-center md:text-left">
             <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                <div className="w-8 h-10 rounded-t-full border border-golden bg-forest-dark flex items-center justify-center p-1.5 relative overflow-hidden">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/24/svg" className="w-full h-full text-golden">
                    <path d="M12 21A9 9 0 0 1 3 12A9 9 0 0 1 12 3C15 3 17 4 19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M12 11C12 11 13.5 8 16 8C18.5 8 20 10.5 20 13C20 16 16 19 12 21C8 19 4 16 4 13C4 10.5 5.5 8 8 8C10.5 8 12 11 12 11Z" fill="currentColor" opacity="0.4"/>
                  </svg>
                </div>
                <span className="font-display font-bold text-2xl text-warm-cream tracking-tight">OPENAIRE</span>
             </div>
             <p className="text-warm-cream/50 text-sm tracking-widest uppercase mb-6">Resto · Bar · Market · Semarang</p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4 text-warm-cream/70 font-medium text-sm">
             <a href="#menu" className="hover:text-golden transition-colors">Menu</a>
             <a href="#reservasi" className="hover:text-golden transition-colors">Reservasi</a>
             <a href="#events" className="hover:text-golden transition-colors">Events</a>
             <a href="#" className="hover:text-golden transition-colors text-golden">Instagram @openaire.smg</a>
          </div>
        </div>
        
        <div className="border-t border-wood/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-warm-cream/40">
           <p>&copy; {new Date().getFullYear()} Openaire Resto Bar Market. All rights reserved.</p>
           <p>Jl. Marina Raya No.88, Semarang</p>
        </div>
      </div>
    </footer>
  );
}
