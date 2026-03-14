import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Send, CreditCard } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    const text = `Halo Orange Carwash 77%0A%0ASaya ingin booking jadwal:%0A- Nama: ${formData.name}%0A- No. HP: ${formData.phone}%0A- Layanan: ${formData.service || 'Belum Dipilih'}%0A- Tanggal: ${formData.date}%0A- Pesan: ${formData.message}%0A%0AMohon konfirmasi jadwalnya. Terima kasih.`;
    window.open(`https://wa.me/6281717444053?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-gray-200/50 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              Booking & Kontak
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">
              Siap Membuat Mobil Anda <span className="text-primary">Kembali Bersinar?</span>
            </h2>
            <p className="text-accent-light text-lg">
              Hubungi kami langsung atau isi form booking di bawah ini untuk reservasi jadwal pencucian tanpa perlu antre panjang.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          
          {/* Form Booking */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative">
              <h3 className="text-2xl font-bold text-accent mb-6">Formulir Booking Online</h3>
              
              <form onSubmit={handleBooking} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-accent" htmlFor="name">Nama Lengkap</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 placeholder-gray-400"
                      placeholder="Masukkan nama Anda"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-accent" htmlFor="phone">Nomor WhatsApp</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 placeholder-gray-400"
                      placeholder="Contoh: 0817..."
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-accent" htmlFor="service">Jenis Layanan</label>
                    <div className="relative">
                      <select 
                        id="service"
                        name="service"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 appearance-none text-gray-700"
                        onChange={handleChange}
                      >
                        <option value="">Pilih layanan...</option>
                        <option value="Cuci Eksterior">Cuci Eksterior - Rp35.000</option>
                        <option value="Cuci Interior">Cuci Interior - Rp25.000</option>
                        <option value="Cuci Komplit">Cuci Komplit - Rp55.000</option>
                        <option value="Wax / Coating">Wax / Coating - Estimasi Berubah</option>
                        <option value="Salon Mobil">Salon Mobil - Estimasi Berubah</option>
                        <option value="Lainnya">Lainnya / Konsultasi Dulu</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-accent" htmlFor="date">Tanggal Booking</label>
                    <input 
                      type="date" 
                      id="date"
                      name="date"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 text-gray-700 font-sans"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-accent" htmlFor="message">Pesan Tambahan (Opsional)</label>
                  <textarea 
                    id="message"
                    name="message"
                    rows="3"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 placeholder-gray-400 resize-none"
                    placeholder="Contoh: Tolong bersihkan sisa permen di bawah jok belakang ya mas."
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    className="w-full flex justify-center items-center gap-2 bg-[#25D366] hover:bg-[#1fbc5b] text-white py-4 rounded-xl font-bold text-lg transition-colors duration-300 shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)]"
                  >
                    <Send size={20} />
                    Booking via WhatsApp
                  </button>
                  <p className="text-center text-xs text-accent-light mt-3 px-4">
                    Anda akan diarahkan ke WhatsApp untuk konfirmasi detail booking.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-accent mb-2">Informasi Kontak</h3>
              <p className="text-accent-light leading-relaxed mb-8">
                Silahkan datang langsung ke tempat kami atau hubungi nomor layanan untuk pertanyaan seputar paket cuci mobil.
              </p>
            </div>

            <div className="space-y-6">
              {/* Info Item */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-gray-100 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent mb-1">Alamat Kami</h4>
                  <p className="text-accent-light text-sm md:text-base font-medium leading-relaxed">
                    Jl. Suratmo No.171, Manyaran, Kec. Semarang Barat,<br/>
                    Kota Semarang, Jawa Tengah 50147
                  </p>
                </div>
              </div>

              {/* Info Item */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-gray-100 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent mb-1">Telepon & WhatsApp</h4>
                  <p className="text-accent-light text-sm md:text-base font-medium">0817-1744-4053</p>
                  <p className="text-accent-light text-sm">Respon cepat via WhatsApp</p>
                </div>
              </div>

              {/* Info Item */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-gray-100 text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent mb-1">Jam Operasional</h4>
                  <div className="flex flex-col gap-1 text-sm md:text-base">
                    <div className="flex justify-between w-48 text-accent-light border-b border-gray-100 pb-1">
                      <span>Senin - Jumat:</span> <span>08.00 - 20.00</span>
                    </div>
                    <div className="flex justify-between w-48 text-accent-light border-b border-gray-100 pb-1 pt-1">
                      <span>Sabtu:</span> <span>08.00 - 21.00</span>
                    </div>
                    <div className="flex justify-between w-48 text-accent-light font-medium text-primary pt-1">
                      <span>Minggu/Libur:</span> <span>07.00 - 21.00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Item */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-gray-100 text-primary">
                  <CreditCard size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent mb-1">Metode Pembayaran</h4>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-gray-100 text-xs font-semibold rounded text-accent">Cash</span>
                    <span className="px-3 py-1 bg-gray-100 text-xs font-semibold rounded text-accent">QRIS</span>
                    <span className="px-3 py-1 bg-gray-100 text-xs font-semibold rounded text-accent">Transfer Bank</span>
                  </div>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
