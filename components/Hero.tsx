
import React from 'react';
import { COMPANY_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1565552134017-d7100b46486a?auto=format&fit=crop&q=80&w=2000" 
          alt="Masjidil Haram" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6">
            <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="text-white text-sm font-medium">Izin Resmi: {COMPANY_INFO.license}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight">
            Ibadah Maksimal, <br />
            <span className="text-amber-400">Explore Tak Tertinggal</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
            Wujudkan impian ibadah Umroh Anda bersama Zafir Umroh. Layanan profesional dengan harga yang beneran "All In". Start keberangkatan dari Surabaya (SBY) & Jakarta (JKT).
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#packages"
              className="bg-amber-400 hover:bg-amber-500 text-emerald-900 px-8 py-4 rounded-xl font-bold text-lg text-center transition-all transform hover:translate-y-[-2px] shadow-xl"
            >
              Lihat Paket Umroh
            </a>
            <a 
              href="#contact"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg text-center transition-all"
            >
              Konsultasi Gratis
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/${i}/64/64`}
                  className="w-12 h-12 rounded-full border-2 border-emerald-900 object-cover"
                  alt="Testimonial"
                />
              ))}
            </div>
            <div>
              <p className="text-white font-bold text-lg">{COMPANY_INFO.igFollowers} Follower</p>
              <p className="text-white/60 text-sm">Dipercaya ribuan jamaah setiap tahun</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
