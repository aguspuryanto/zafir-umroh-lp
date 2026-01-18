
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Contact from './components/Contact';
import PackageCard from './components/PackageCard';
import FloatingWA from './components/FloatingWA';
import { UMROH_PACKAGES, COMPANY_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main>
        <Hero />
        
        <Features />

        <section id="packages" className="py-24 bg-emerald-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-sm font-bold text-emerald-600 tracking-widest uppercase mb-3">Pilihan Terbaik</h2>
              <p className="text-3xl md:text-5xl font-serif text-emerald-900 mb-6">Paket Umroh Eksklusif</p>
              <div className="h-1.5 w-24 bg-amber-400 mx-auto rounded-full mb-8"></div>
              <p className="text-gray-600 text-lg">
                Pilih paket yang paling sesuai dengan kebutuhan ibadah dan ketersediaan waktu Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {UMROH_PACKAGES.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
            
            <div className="mt-20 bg-emerald-900 rounded-[3rem] p-10 md:p-16 text-center text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-amber-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-400/10 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-serif mb-6">Siap Melangkah ke Baitullah?</h3>
                <p className="text-emerald-100/70 text-lg mb-10 max-w-2xl mx-auto">
                  Dapatkan penawaran harga terbaik untuk group atau keluarga. Kami siap mendampingi perjalanan spiritual Anda.
                </p>
                <a 
                  href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/-/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-amber-400 hover:bg-amber-500 text-emerald-900 px-10 py-4 rounded-2xl font-bold text-xl transition-all shadow-xl shadow-amber-400/10"
                >
                  Dapatkan Penawaran Khusus
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-24 bg-white border-t border-gray-100">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex flex-col lg:flex-row items-center gap-16">
               <div className="flex-1">
                 <div className="grid grid-cols-2 gap-4">
                   <img 
                    src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=400" 
                    className="w-full h-64 object-cover rounded-3xl" 
                    alt="Gallery 1" 
                   />
                   <img 
                    src="https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&q=80&w=400" 
                    className="w-full h-64 object-cover rounded-3xl mt-12" 
                    alt="Gallery 2" 
                   />
                 </div>
               </div>
               <div className="flex-1">
                  <h2 className="text-sm font-bold text-emerald-600 tracking-widest uppercase mb-4">Tentang Kami</h2>
                  <h3 className="text-3xl md:text-4xl font-serif text-emerald-900 mb-8">Zafir Umroh: Partner Terpercaya Ibadah Anda</h3>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    Berbekal pengalaman bertahun-tahun melayani tamu Allah, Zafir Umroh hadir dengan komitmen memberikan layanan prima. Kami memahami bahwa Umroh bukan sekadar perjalanan biasa, melainkan sebuah perjalanan ruhani yang sakral.
                  </p>
                  <ul className="space-y-4 mb-10">
                    <li className="flex items-center gap-4 text-emerald-900 font-medium">
                      <span className="text-amber-500 text-xl">✔</span> Berizin Resmi Kemenag RI
                    </li>
                    <li className="flex items-center gap-4 text-emerald-900 font-medium">
                      <span className="text-amber-500 text-xl">✔</span> Transparansi Biaya & Jadwal
                    </li>
                    <li className="flex items-center gap-4 text-emerald-900 font-medium">
                      <span className="text-amber-500 text-xl">✔</span> Muthawwif yang Ahli & Sabar
                    </li>
                  </ul>
               </div>
             </div>
           </div>
        </section>

        <Contact />
      </main>

      <footer className="bg-emerald-950 text-white/40 py-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Zafir Umroh. All Rights Reserved. Izin Umroh: {COMPANY_INFO.license}
          </p>
        </div>
      </footer>

      <FloatingWA />
    </div>
  );
};

export default App;
