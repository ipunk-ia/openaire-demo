'use client';

import { FadeIn } from './FadeIn';
import { MapPin, Clock, Info, Phone } from 'lucide-react';

export function VisitLocation() {
  return (
    <section id="lokasi" className="py-24 bg-forest relative">
      <div className="max-w-7xl mx-auto px-6">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            <FadeIn>
               <h2 className="text-4xl md:text-5xl font-display font-bold text-warm-cream mb-8">
                 Kunjungi <span className="text-golden italic">Kami</span>
               </h2>
               
               <div className="space-y-6">
                 <div className="flex gap-4">
                    <MapPin className="text-golden shrink-0 mt-1" size={24} />
                    <div>
                       <h4 className="text-warm-cream font-bold mb-1">Alamat</h4>
                       <p className="text-warm-cream/70 font-light">Jl. Marina Raya No.88, Kota Semarang,<br />Jawa Tengah 50144</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <Clock className="text-golden shrink-0 mt-1" size={24} />
                    <div>
                       <h4 className="text-warm-cream font-bold mb-1">Jam Buka</h4>
                       <p className="text-warm-cream/70 font-light">Setiap Hari 09.00 – 22.00</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <Info className="text-golden shrink-0 mt-1" size={24} />
                    <div>
                       <h4 className="text-warm-cream font-bold mb-1">Fasilitas & Info</h4>
                       <p className="text-warm-cream/70 font-light text-sm">Harga: Rp 50.000 – 150.000 / orang<br/>Parkir: Motor Rp 3.000 · Mobil Rp 5.000</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <Phone className="text-golden shrink-0 mt-1" size={24} />
                    <div>
                       <h4 className="text-warm-cream font-bold mb-1">Telepon / WhatsApp</h4>
                       <p className="text-warm-cream/70 font-light">0819-9354-8888</p>
                    </div>
                 </div>
               </div>

               <div className="mt-10 flex flex-wrap gap-4">
                  <a href="#" className="px-6 py-3 rounded-full bg-golden hover:bg-golden-dark text-obsidian font-bold transition-all">
                    Buka Google Maps
                  </a>
                  <a href="https://wa.me/6281993548888" className="px-6 py-3 rounded-full border border-warm-cream/30 hover:border-golden hover:text-golden text-warm-cream transition-all">
                    Pesan via WA
                  </a>
               </div>
            </FadeIn>

            <FadeIn delay={0.2} className="h-[400px] lg:h-[600px] w-full rounded-3xl rounded-tr-[100px] bg-forest-dark border border-wood/20 relative overflow-hidden flex items-center justify-center group">
               <iframe 
                 src="https://maps.google.com/maps?q=Openaire%20Resto%20Bar%20Market%20Semarang&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 className="grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
               ></iframe>
            </FadeIn>

         </div>
      </div>
    </section>
  );
}
