import { motion } from 'framer-motion';

const images = [
  {
    src: '/images/gallery/gallery_orange_car_shine.png',
    alt: 'Orange Carwash Signature Shine',
    category: 'Premium',
  },
  {
    src: '/images/gallery/gallery_snow_wash.png',
    alt: 'Proses Snow Wash Premium',
    category: 'Proses',
  },
  {
    src: '/images/gallery/gallery_interior_detail.png',
    alt: 'Interior Detailing Mewah',
    category: 'Interior',
  },
  {
    src: '/images/gallery/gallery_nano_coating.png',
    alt: 'Aplikasi Nano Ceramic Coating',
    category: 'Coating',
  },
  {
    src: '/images/gallery/gallery_wheel_cleaning.png',
    alt: 'Pembersihan Velg & Ban',
    category: 'Detailing',
  },
  {
    src: '/images/gallery/gallery_water_beading.png',
    alt: 'Efek Hydrophobic Nano Ceramic',
    category: 'Hasil Akhir',
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              Galeri
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">
              Hasil Kerja <span className="text-primary">Nyata</span>
            </h2>
            <p className="text-accent-light text-lg">
              Intip proses kerja kami dan hasil akhir menakjubkan dari setiap kendaraan yang kami tangani.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-2xl aspect-[4/3] shadow-md border border-gray-100"
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-primary font-bold text-sm tracking-wider uppercase mb-1 drop-shadow-md">
                  {image.category}
                </span>
                <span className="text-white font-medium text-lg drop-shadow-md">
                  {image.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
