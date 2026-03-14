import { motion } from 'framer-motion';
import { CheckCircle2, Car, Users, Zap, Sparkles } from 'lucide-react';

const stats = [
  { icon: Car, value: '500+', label: 'Mobil Dicuci' },
  { icon: Users, value: '100+', label: 'Pelanggan Tetap' },
  { icon: Zap, value: 'Cepat', label: 'Pelayanan Cepat' },
  { icon: Sparkles, value: 'Mengilap', label: 'Hasil Maksimal' },
];

const highlights = [
  'Kualitas Kebersihan Terjamin',
  'Ketelitian Tingkat Tinggi',
  'Pelayanan Ramah & Profesional',
  'Kepuasan Pelanggan Nomor 1',
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Image and Stats Collage */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg h-48 relative">
                  <div className="absolute inset-0 bg-black/20 z-10"></div>
                  <img src="/images/gallery/gallery_interior_detail.png" alt="Carwash detail" className="w-full h-full object-cover" />
                </div>
                <div className="bg-primary hover:bg-primary-hover transition-colors rounded-2xl p-6 shadow-lg text-white flex flex-col items-center justify-center h-48">
                  <span className="text-4xl font-bold mb-2">5+</span>
                  <span className="text-sm font-medium text-center opacity-90">Tahun<br/>Pengalaman</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 flex flex-col items-center justify-center h-48">
                  <Sparkles className="text-primary mb-3" size={40} />
                  <span className="text-xl font-bold text-accent">Premium</span>
                  <span className="text-sm text-accent-light text-center">Equipment</span>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg h-48 relative">
                  <div className="absolute inset-0 bg-black/20 z-10"></div>
                  <img src="/images/gallery/gallery_orange_car_shine.png" alt="Carwash service" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            {/* Decoration */}
            <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-primary/10 rounded-full blur-xl -z-10"></div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              Tentang Kami
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-accent mb-6">
              Dedikasi Kami untuk <span className="text-primary">Mobil Kesayangan</span> Anda
            </h2>
            <p className="text-accent-light text-lg mb-8 leading-relaxed text-justify">
              Orange Carwash 77 bukan sekadar tempat mencuci mobil. Kami adalah mitra perawatan kendaraan yang memahami bahwa mobil Anda adalah investasi yang berharga. Dengan tenaga profesional dan peralatan modern, kami menghadirkan layanan prima untuk mengembalikan kilau kendaraan Anda.
            </p>

            <ul className="space-y-4 mb-10">
              {highlights.map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex items-center gap-3 text-accent font-medium text-lg"
                >
                  <CheckCircle2 className="text-primary" size={24} />
                  {item}
                </motion.li>
              ))}
            </ul>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-8 border-t border-gray-200">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="text-center group"
                  >
                    <div className="mx-auto w-12 h-12 bg-white shadow-md rounded-full flex items-center justify-center mb-3 group-hover:-translate-y-1 transition-transform border border-gray-50">
                      <Icon className="text-primary" size={20} />
                    </div>
                    <div className="text-xl font-bold text-accent mb-1">{stat.value}</div>
                    <div className="text-xs text-accent-light uppercase tracking-wider font-semibold">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
