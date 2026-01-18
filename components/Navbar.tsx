
import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isScrolled ? 'bg-emerald-900' : 'bg-white'}`}>
              <span className={`font-bold text-xl ${isScrolled ? 'text-white' : 'text-emerald-900'}`}>Z</span>
            </div>
            <span className={`font-bold text-xl tracking-tight ${isScrolled ? 'text-emerald-900' : 'text-white'}`}>
              Zafir Umroh
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className={`font-medium transition-colors ${isScrolled ? 'text-gray-600 hover:text-emerald-600' : 'text-white/90 hover:text-white'}`}>Home</a>
            <a href="#packages" className={`font-medium transition-colors ${isScrolled ? 'text-gray-600 hover:text-emerald-600' : 'text-white/90 hover:text-white'}`}>Paket</a>
            <a href="#about" className={`font-medium transition-colors ${isScrolled ? 'text-gray-600 hover:text-emerald-600' : 'text-white/90 hover:text-white'}`}>Tentang Kami</a>
            <a href="#contact" className={`font-medium transition-colors ${isScrolled ? 'text-gray-600 hover:text-emerald-600' : 'text-white/90 hover:text-white'}`}>Kontak</a>
          </div>

          <a 
            href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/-/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-400 hover:bg-amber-500 text-emerald-900 px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg text-sm md:text-base"
          >
            Daftar Sekarang
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
