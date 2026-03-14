import { motion } from 'framer-motion';
import { Sparkles, Clock, Smile, Tag, ShieldCheck, Wrench } from 'lucide-react';

const features = [
  {
    title: 'Bersih Maksimal',
    description: 'Kami menjamin setiap sudut mobil Anda bersih sempurna dari kotoran dan noda membandel.',
    icon: Sparkles,
  },
  {
    title: 'Cepat & Efisien',
    description: 'Proses pencucian dilakukan dengan alur kerja yang efektif tanpa mengurangi detail dan kualitas.',
    icon: Clock,
  },
  {
    title: 'Pelayanan Ramah',
    description: 'Kenyamanan pelanggan adalah prioritas. Kami siap melayani dengan senyum dan keramahan.',
    icon: Smile,
  },
  {
    title: 'Harga Terjangkau',
    description: 'Kualitas premium tidak harus mahal. Kami menawarkan harga terbaik untuk perawatan mobil Anda.',
    icon: Tag,
  },
  {
    title: 'Tenaga Berpengalaman',
    description: 'Ditangani langsung oleh tim profesional yang terlatih dan mengerti seluk-beluk detail kendaraan.',
    icon: ShieldCheck,
  },
  {
    title: 'Peralatan Modern',
    description: 'Menggunakan mesin, alat, dan sampo cuci standar salon mobil untuk hasil aman dan mengilap.',
    icon: Wrench,
  },
];

export function Features() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="why-us">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Header & Description */}
          <div className="lg:w-1/3 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
                Kenapa Pilih Kami
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-accent mb-6 leading-tight">
                Alasan Memilih<br/>
                <span className="text-primary">Orange Carwash 77</span>
              </h2>
              <p className="text-accent-light text-lg mb-8 leading-relaxed">
                Kami tidak sekadar mencuci mobil Anda, kami merawatnya. Berbagai keunggulan yang membedakan layanan kami dari tempat lain.
              </p>
              
              <a 
                href="#gallery" 
                className="hidden lg:inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300"
              >
                Lihat Hasil Kerja Kami
              </a>
            </motion.div>
          </div>
          
          {/* Features Grid */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4 group"
                  >
                    <div className="shrink-0 mt-1">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white text-primary transition-colors duration-300 shadow-sm border border-gray-100">
                        <Icon size={24} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-accent mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-accent-light leading-relaxed text-sm md:text-base">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            <a 
                href="#gallery" 
                className="lg:hidden w-full mt-10 inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300"
              >
                Lihat Hasil Kerja Kami
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
