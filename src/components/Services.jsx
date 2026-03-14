import { motion } from 'framer-motion';
import { Droplets, Car, Sparkles, Wand2, Shield, Wind } from 'lucide-react';

const services = [
  {
    icon: Droplets,
    title: 'Cuci Eksterior',
    description: 'Pembersihan menyeluruh bagian luar mobil dengan sampo premium untuk mengangkat debu, kotoran, dan noda jalanan.',
  },
  {
    icon: Wind,
    title: 'Vacuum Interior',
    description: 'Membersihkan debu dan kotoran dari karpet, jok, dan celah-celah interior agar kabin terasa segar.',
  },
  {
    icon: Car,
    title: 'Cuci Komplit',
    description: 'Paket bundling cuci eksterior dan vacuum interior untuk kebersihan maksimal luar dan dalam.',
  },
  {
    icon: Sparkles,
    title: 'Salon Mobil',
    description: 'Perawatan instensif untuk mengembalikan warna asli cat, menghilangkan baret halus, dan jamur kaca.',
  },
  {
    icon: Shield,
    title: 'Wax / Coating',
    description: 'Perlindungan ekstra untuk cat mobil agar mengilap lebih lama dan tahan terhadap cuaca ekstrem.',
  },
  {
    icon: Wand2,
    title: 'Cuci Interior',
    description: 'Pembersihan detail khusus bagian dalam mobil, termasuk dashboard, panel pintu, dan plafon.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-40 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gray-100/50 rounded-full blur-3xl"></div>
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
              Layanan Kami
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">
              Solusi Tepat untuk <span className="text-primary">Perawatan Mobil</span>
            </h2>
            <p className="text-accent-light text-lg">
              Kami menyediakan berbagai paket layanan cuci dan perawatan mobil yang bisa disesuaikan dengan kebutuhan Anda.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
              >
                {/* Decorative shape inside card */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500 z-0"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white text-primary transition-colors duration-300">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-accent mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-accent-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
