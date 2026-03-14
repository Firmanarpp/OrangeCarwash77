import { Car, Instagram, Facebook, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const links = [
  { name: 'Beranda', href: '#home' },
  { name: 'Tentang Kami', href: '#about' },
  { name: 'Layanan', href: '#services' },
  { name: 'Harga', href: '#pricing' },
  { name: 'Galeri', href: '#gallery' },
  { name: 'Kontak', href: '#contact' },
];

const services = [
  'Cuci Eksterior Premium',
  'Vacuum Interior Detail',
  'Paket Cuci Komplit',
  'Poles Bodi (Salon)',
  'Wax & Nano Coating',
  'Pembersihan Mesin',
];

export function Footer() {
  return (
    <footer className="bg-accent text-white pt-20 pb-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & About */}
          <div className="space-y-6 lg:pe-4">
            <a href="#home" className="flex items-center gap-2 group w-fit">
              <div className="bg-primary text-white p-2 rounded-lg transition-transform group-hover:scale-105">
                <Car size={24} />
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-wide">
                Orange <span className="text-primary">Carwash</span> 77
              </span>
            </a>
            <p className="text-gray-400 leading-relaxed text-sm">
              Layanan cuci mobil profesional dengan hasil mengilap maksimal. Kami merawat kendaraan Anda layaknya milik kami sendiri.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-l-4 border-primary pl-3">Tautan Cepat</h4>
            <ul className="space-y-3">
              {links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-primary transition-colors duration-300 flex items-center gap-2 text-sm group">
                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-l-4 border-primary pl-3">Layanan Kami</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#services" className="text-gray-400 hover:text-primary transition-colors duration-300 flex items-center gap-2 text-sm group">
                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-l-4 border-primary pl-3">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  Jl. Suratmo No.171, Manyaran, Kec. Semarang Barat,<br/>
                  Kota Semarang, Jawa Tengah 50147
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span className="text-gray-400 text-sm">0817-1744-4053</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span className="text-gray-400 text-sm">firmanarpp@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} <span className="text-white font-semibold">Orange Carwash 77</span>. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
            <span>|</span>
            <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
