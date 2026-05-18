import { motion } from 'motion/react';
import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export function Demo() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto px-8 py-24"
    >
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-[#0a2540] mb-6 tracking-tight">
          Sistemi Kendi Gözlerinizle Görün
        </h1>
        <p className="text-lg text-[#425466]">
          Tahsilora'nın size nasıl değer katacağını uzman ekibimizle birlikte keşfedin. Detaylı bilgi ve demo sunumu için formu doldurun.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-[#0a2540]/5 border border-gray-100 p-8 md:p-12">
        {submitted ? (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="text-center py-16"
            >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-[#0a2540] mb-4">Talebiniz Alındı!</h2>
                <p className="text-[#425466] text-lg">En kısa sürede uzman ekibimiz demo toplantısı için sizinle iletişime geçecektir.</p>
            </motion.div>
        ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-[#0a2540]">Ad Soyad</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#635bff] focus:ring-2 focus:ring-[#635bff]/20 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-[#0a2540]">Şirket Adı</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#635bff] focus:ring-2 focus:ring-[#635bff]/20 outline-none transition-all" placeholder="Şirketiniz A.Ş." />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0a2540]">İş E-posta Adresi</label>
                    <input required type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#635bff] focus:ring-2 focus:ring-[#635bff]/20 outline-none transition-all" placeholder="isim@sirketiniz.com" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0a2540]">Telefon Numarası</label>
                    <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#635bff] focus:ring-2 focus:ring-[#635bff]/20 outline-none transition-all" placeholder="+90 5XX XXX XX XX" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#0a2540]">Aylık İşlem Hacminiz</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#635bff] focus:ring-2 focus:ring-[#635bff]/20 outline-none transition-all bg-white">
                        <option>Belirtilmemiş</option>
                        <option>0 - 100.000 TL</option>
                        <option>100.000 TL - 1 Milyon TL</option>
                        <option>1 Milyon TL - 10 Milyon TL</option>
                        <option>10 Milyon TL+</option>
                    </select>
                </div>
                
                <button disabled={loading} type="submit" className="w-full bg-[#635bff] hover:bg-[#5851eb] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-[#635bff]/20 transition-all flex items-center justify-center gap-2 mt-8 disabled:opacity-70">
                    {loading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                        <>Demo Talep Et <Send className="w-5 h-5" /></>
                    )}
                </button>
            </form>
        )}
      </div>
    </motion.div>
  );
}
