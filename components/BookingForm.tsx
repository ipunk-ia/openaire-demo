'use client';

import { useState } from 'react';
import { FadeIn } from './FadeIn';

export function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    session: 'Breakfast (09:00 - 11:00)',
    guests: '2',
    purpose: 'Makan Santai',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const waNumber = '6281993548888';
    const text = `Halo Openaire, saya ingin reservasi meja:
    
Nama: ${formData.name}
No. HP: ${formData.phone}
Tanggal: ${formData.date}
Sesi: ${formData.session}
Jumlah Tamu: ${formData.guests} Orang
Keperluan: ${formData.purpose}
Catatan Tambahan: ${formData.notes || '-'}

Mohon konfirmasi ketersediaannya. Terima kasih!`;

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
    
    window.open(waUrl, '_blank');
  };

  const inputClasses = "w-full bg-obsidian border-b border-wood/40 text-warm-cream pb-2 pt-4 px-1 focus:outline-none focus:border-golden transition-colors font-light text-lg placeholder:text-warm-cream/20";
  const labelClasses = "block text-xs font-bold uppercase tracking-wider text-golden/80 mb-1";

  return (
    <section id="reservasi" className="py-24 bg-forest relative">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <div className="w-16 h-20 border-t-full rounded-t-full border-t border-l border-r border-golden/30 mx-auto mb-6 flex items-end justify-center pb-2">
             <div className="w-2 h-2 rounded-full bg-golden"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-warm-cream mb-4">
            Reservasi <span className="text-golden italic">Meja</span>
          </h2>
          <p className="text-warm-cream/60">Pesan meja Anda sekarang, konfirmasi instan via WhatsApp.</p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <form onSubmit={handleSubmit} className="bg-forest-dark p-8 md:p-12 rounded-3xl border border-wood/20 shadow-2xl relative overflow-hidden">
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-golden/20 rounded-tl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-golden/20 rounded-br-3xl"></div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <label className={labelClasses}>Nama Lengkap</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className={inputClasses} placeholder="John Doe" />
              </div>
              <div>
                <label className={labelClasses}>Nomor WhatsApp</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClasses} placeholder="0812..." />
              </div>
              
              <div>
                 <label className={labelClasses}>Tanggal Kunjungan</label>
                 <input required type="date" name="date" value={formData.date} onChange={handleChange} className={inputClasses} />
              </div>
              <div>
                 <label className={labelClasses}>Sesi Waktu</label>
                 <select name="session" value={formData.session} onChange={handleChange} className={inputClasses}>
                    <option>Breakfast (09:00 - 11:00)</option>
                    <option>À La Carte (11:30 - 21:00)</option>
                    <option>Late Bites (21:00 - 22:00)</option>
                 </select>
              </div>

              <div>
                <label className={labelClasses}>Jumlah Tamu</label>
                <input required type="number" min="1" max="100" name="guests" value={formData.guests} onChange={handleChange} className={inputClasses} />
              </div>
              <div>
                 <label className={labelClasses}>Keperluan</label>
                 <select name="purpose" value={formData.purpose} onChange={handleChange} className={inputClasses}>
                    <option>Makan Santai</option>
                    <option>Ulang Tahun</option>
                    <option>Kumpul Komunitas / Gathering</option>
                    <option>Meeting / MICE</option>
                    <option>Lainnya</option>
                 </select>
              </div>
            </div>

            <div className="mb-12">
               <label className={labelClasses}>Catatan Tambahan (Opsional)</label>
               <textarea name="notes" value={formData.notes} onChange={handleChange} className={`${inputClasses} resize-none`} rows={2} placeholder="Permintaan khusus..."></textarea>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <button type="submit" className="w-full sm:w-auto px-8 py-4 rounded-full bg-golden hover:bg-golden-dark text-obsidian font-bold transition-all flex items-center justify-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                Konfirmasi via WhatsApp
              </button>
              <span className="text-warm-cream/40 text-sm">atau</span>
              <a href="tel:081993548888" className="text-warm-cream hover:text-golden font-medium transition-colors">
                Telepon: 0819-9354-8888
              </a>
            </div>

          </form>
        </FadeIn>
      </div>
    </section>
  );
}
