import { motion } from 'framer-motion';
import { CalendarCheck, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 rounded-full bg-gray-200/50 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm w-fit mx-auto lg:mx-0">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              Buka Setiap Hari 08.00 - 20.00
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-accent leading-tight">
              Cuci Mobil Lebih <span className="text-primary relative inline-block">Bersih<div className="absolute -bottom-2 left-0 w-full h-3 bg-primary/20 -z-10 transform -rotate-1"></div></span>, Cepat, dan Mengilap
            </h1>
            
            <p className="text-lg md:text-xl text-accent-light max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Layanan cuci mobil terpercaya dengan hasil maksimal, tenaga profesional, dan harga terjangkau.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 justify-center lg:justify-start">
              <a 
                href="#contact" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-[0_4px_14px_0_rgba(249,115,22,0.39)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.23)] hover:-translate-y-1"
              >
                <CalendarCheck size={20} />
                Pesan Sekarang
              </a>
              <a 
                href="#services" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border-2 border-gray-200 hover:border-primary hover:text-primary text-accent px-8 py-3.5 rounded-xl font-semibold transition-all duration-300"
              >
                Lihat Layanan
                <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[500px] flex items-center justify-center"
          >
            {/* Visual background for image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
            <div className="absolute inset-0 bg-accent rounded-[3rem] transform -rotate-2 scale-100 -z-10"></div>
            
            {/* Image placeholder - using a generic premium car image from unsplash */}
            <div className="relative w-full h-full min-h-[300px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Premium Car Wash Service" 
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Floating badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-4"
              >
                <div className="bg-primary/20 p-3 rounded-full text-primary">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-accent mb-0">Hasil Mengilap</p>
                  <p className="text-xs text-accent-light mb-0">Garansi kepuasan</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
