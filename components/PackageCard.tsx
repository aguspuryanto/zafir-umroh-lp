
import React from 'react';
import { UmrohPackage } from '../types';
import { COMPANY_INFO } from '../constants';

interface Props {
  pkg: UmrohPackage;
}

const PackageCard: React.FC<Props> = ({ pkg }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-emerald-100">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent opacity-60"></div>
        {pkg.tag && (
          <div className="absolute top-4 right-4 bg-amber-400 text-emerald-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            {pkg.tag}
          </div>
        )}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1 rounded-lg text-sm font-medium inline-flex items-center gap-2">
            <span className="text-amber-400">⏱</span> {pkg.duration}
          </div>
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold text-emerald-900 mb-3">{pkg.title}</h3>
        <p className="text-gray-600 mb-6 text-sm line-clamp-2">{pkg.description}</p>
        
        <div className="space-y-3 mb-8">
          {pkg.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <span className="text-gray-700 text-sm font-medium">{feature}</span>
            </div>
          ))}
        </div>

        <a 
          href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/-/g, '')}?text=Assalamu'alaikum, saya tertarik dengan ${pkg.title} ${pkg.duration}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-colors shadow-lg shadow-emerald-900/10"
        >
          Pesan Sekarang
        </a>
      </div>
    </div>
  );
};

export default PackageCard;
