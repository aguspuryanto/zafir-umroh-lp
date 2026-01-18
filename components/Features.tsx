
import React from 'react';

const FeatureCard = ({ icon, title, description }: { icon: string, title: string, description: string }) => (
  <div className="p-8 rounded-2xl bg-white shadow-xl shadow-emerald-900/5 border border-emerald-50 transition-all hover:translate-y-[-5px]">
    <div className="text-4xl mb-6">{icon}</div>
    <h3 className="text-xl font-bold text-emerald-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-emerald-600 tracking-widest uppercase mb-3">Keunggulan Kami</h2>
          <p className="text-3xl md:text-4xl font-serif text-emerald-900 mb-6">Mengapa Memilih Zafir Umroh?</p>
          <div className="h-1.5 w-24 bg-amber-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            icon="✊"
            title="Harga All In"
            description="Beneran 'All In' tanpa biaya tersembunyi. Sudah termasuk perlengkapan, handling, dan asuransi."
          />
          <FeatureCard 
            icon="🏆"
            title="Ibadah Maksimal"
            description="Bimbingan ibadah yang intensif sesuai Sunnah dengan Muthawwif berpengalaman."
          />
          <FeatureCard 
            icon="🛫"
            title="Start SBY & JKT"
            description="Kemudahan akses keberangkatan dari bandara Juanda Surabaya maupun Soekarno-Hatta Jakarta."
          />
          <FeatureCard 
            icon="🕋"
            title="Izin Resmi"
            description="Kami adalah penyelenggara resmi dengan izin Kemenag RI yang valid dan terverifikasi."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
