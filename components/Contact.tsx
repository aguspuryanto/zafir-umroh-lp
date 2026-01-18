
import React from 'react';
import { COMPANY_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-emerald-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif mb-8">Hubungi Kami</h2>
            <p className="text-emerald-200/80 text-lg mb-10 max-w-md">
              Tim konsultan kami siap membantu Anda merencanakan perjalanan ibadah yang paling berkesan.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl border border-white/20">
                  📍
                </div>
                <div>
                  <h4 className="font-bold text-amber-400 mb-1">Alamat Kantor</h4>
                  <p className="text-emerald-100/70 text-sm leading-relaxed max-w-xs">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl border border-white/20">
                  📱
                </div>
                <div>
                  <h4 className="font-bold text-amber-400 mb-1">WhatsApp & Telepon</h4>
                  <p className="text-emerald-100/70 text-lg font-medium">
                    {COMPANY_INFO.whatsapp}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl border border-white/20">
                  📸
                </div>
                <div>
                  <h4 className="font-bold text-amber-400 mb-1">Instagram</h4>
                  <p className="text-emerald-100/70 text-lg font-medium">
                    @{COMPANY_INFO.instagram}
                  </p>
                  <p className="text-emerald-400 text-xs mt-1">
                    {COMPANY_INFO.igFollowers} Pengikut
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 inline-block">
              <p className="text-sm font-medium mb-2 text-emerald-300">Izin Umroh Resmi:</p>
              <p className="text-xl font-bold font-mono tracking-wider">{COMPANY_INFO.license}</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-amber-400/20 rounded-3xl blur-3xl"></div>
            <div className="relative h-[450px] rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.173877028131!2d112.730248!3d-7.334005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fb915993245d%3A0xe6798835848c41d1!2sJl.%20Delta%20Sari%20Indah%20No.7%2C%20Koreksari%2C%20Kureksari%2C%20Kec.%20Waru%2C%20Kabupaten%20Sidoarjo%2C%20Jawa%20Timur%2061256!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
