import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const packages = [
  {
    name: 'Cuci Interior',
    price: '25.000',
    description: 'Fokus kebersihan bagian dalam mobil',
    features: ['Vacuum kabin', 'Pembersihan dashboard', 'Pembersihan kaca dalam', 'Pengharum kabin'],
  },
  {
    name: 'Cuci Eksterior',
    price: '35.000',
    description: 'Pembersihan luar mobil secara intensif',
    features: ['Cuci bodi & kaca', 'Pembersihan velg & ban', 'Semir ban', 'Pengeringan microfiber'],
  },
  {
    name: 'Cuci Komplit',
    price: '55.000',
    description: 'Kombinasi layanan interior & eksterior',
    features: ['Cuci Eksterior full', 'Cuci Interior full', 'Semir ban premium', 'Wax cair'],
    isPopular: true,
  },
  {
    name: 'Wax / Coating',
    price: '100.000',
    prefix: 'mulai',
    description: 'Perlindungan kilau ekstra lama',
    features: ['Cuci komplit', 'Aplikasi wax premium', 'Proteksi jamur', 'Tahan lama'],
  },
  {
    name: 'Salon Mobil',
    price: '250.000',
    prefix: 'mulai',
    description: 'Perawatan mendalam seluruh bagian mobil',
    features: ['Detailing eksterior', 'Detailing interior', 'Pembersihan ruang mesin', 'Poles bodi (hilang baret)'],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              Daftar Harga
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">
              Harga <span className="text-primary">Terjangkau</span> Kualitas Premium
            </h2>
            <p className="text-accent-light text-lg">
              Pilih paket layanan yang paling sesuai dengan kebutuhan mobil Anda.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-8 items-stretch pt-4">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] bg-white rounded-3xl p-8 border transition-all duration-300",
                pkg.isPopular 
                  ? "border-primary shadow-[0_10px_40px_-10px_rgba(249,115,22,0.3)] lg:-mt-4 lg:mb-4" 
                  : "border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:border-gray-200"
              )}
            >
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-primary-hover text-white px-4 py-1 rounded-full text-sm font-bold shadow-md whitespace-nowrap">
                  Paling Populer
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-accent mb-2">{pkg.name}</h3>
                <p className="text-accent-light text-sm">{pkg.description}</p>
              </div>
              
              <div className="mb-6 pb-6 border-b border-gray-100">
                {pkg.prefix && <span className="text-sm text-accent-light font-medium mr-1">{pkg.prefix}</span>}
                <span className="text-3xl font-extrabold text-accent">Rp{pkg.price}</span>
              </div>
              
              <ul className="flex-grow space-y-4 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-primary shrink-0 mt-0.5" size={18} />
                    <span className="text-accent-light">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href="#contact" 
                className={cn(
                  "mt-auto w-full py-3 rounded-xl font-semibold text-center transition-colors duration-300",
                  pkg.isPopular
                    ? "bg-primary hover:bg-primary-hover text-white shadow-md shadow-primary/30"
                    : "bg-primary/10 hover:bg-primary hover:text-white text-primary"
                )}
              >
                Pilih Paket
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
