import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Budi Santoso',
    role: 'Pengusaha',
    text: 'Sangat puas dengan pelayanan Orange Carwash 77. Mobil saya yang tadinya kusam karena sering dipakai ke luar kota, kini kembali mengilap seperti baru lagi. Pengerjaannya cepat namun sangat detail.',
    rating: 5,
  },
  {
    name: 'Siti Aminah',
    role: 'Ibu Rumah Tangga',
    text: 'Langganan cuci mobil mingguan di sini. Ruang tunggunya nyaman, pelayanannya ramah, harganya pun juga masuk akal. Interior mobil wangi dan bersih maksimal. Sangat direkomendasikan!',
    rating: 5,
  },
  {
    name: 'Rizky Pratama',
    role: 'Karyawan Swasta',
    text: 'Pertama kali coba paket cuci komplit, hasilnya di luar ekspektasi. Noda aspal di bagian bawah bodi bersih total dan jamur kaca hilang. Overall mantap, pertahankan kualitasnya!',
    rating: 4,
  },
  {
    name: 'Aditya Nugroho',
    role: 'Mahasiswa',
    text: 'Tempat cuci mobil andalan sebelum malam minggu. Hasil cuci eksteriornya juara, pantulan bodinya bisa dipakai ngaca. Harganya juga cocok buat kantong mahasiswa.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-full h-full -translate-y-1/2 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-transparent to-gray-50/50"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[400px] bg-primary/5 rounded-[100%] blur-3xl translate-y-1/2 translate-x-1/4"></div>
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
              Testimoni Pelanggan
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">
              Apa Kata <span className="text-primary">Pelanggan</span> Kami?
            </h2>
            <p className="text-accent-light text-lg">
              Kepercayaan dan kepuasan Anda adalah bukti nyata dari komitmen kami memberikan yang terbaik.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl transition-shadow flex flex-col h-full relative"
            >
              <Quote className="absolute top-6 right-6 text-gray-100 w-12 h-12 -z-0" />
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < testimonial.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"} 
                  />
                ))}
              </div>
              
              <p className="text-accent-light leading-relaxed mb-8 flex-grow relative z-10 text-sm md:text-base italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto border-t border-gray-100 pt-6 relative z-10">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-accent">{testimonial.name}</h4>
                  <span className="text-xs text-accent-light">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
