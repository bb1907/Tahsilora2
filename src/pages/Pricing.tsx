import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Pricing() {
  const plans = [
    {
      name: "Başlangıç",
      price: "2.500",
      description: "Yeni başlayan girişimler ve KOBİ'ler için temel ödeme çözümleri.",
      features: ["Aylık 1M ₺'ye kadar işlem hacmi", "Sanal POS entegrasyonları", "OraLink ile e-posta / SMS ödeme", "Basit Raporlama", "7/24 E-posta Desteği"]
    },
    {
      name: "Profesyonel",
      price: "5.000",
      isPopular: true,
      description: "Büyüyen şirketler için gelişmiş orkestrasyon ve analiz araçları.",
      features: ["Aylık 5M ₺'ye kadar işlem hacmi", "OraGateway ile akıllı yönlendirme", "OraHesap ile Açık Bankacılık", "MRR & Churn Analizi", "Gelişmiş Fraud Koruması", "ERP & Ön Muhasebe Entegrasyonu"]
    },
    {
      name: "Kurumsal",
      price: "Özel",
      description: "Yüksek hacimli ve global vizyonlu kurumsal yapılar için özel tahsilat orkestrasyonu.",
      features: ["Sınırsız işlem hacmi", "Paywall & Global Monetizasyon", "Banka kampanya yönetimi", "Pazar yeri alt üye işyeri dağıtımı", "SLA Garantisi", "Özel Müşteri Başarı Yöneticisi"]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-8 py-24"
    >
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-[#0a2540] mb-6 tracking-tight">
          Şeffaf ve Esnek Fiyatlandırma
        </h1>
        <p className="text-lg text-[#425466]">
          İşletmenizin büyüklüğüne ve ihtiyaçlarına en uygun altyapıyı seçin. Sürpriz ücret yok, karmaşık komisyon tabloları yok.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <div key={idx} className={`relative p-8 rounded-2xl border ${plan.isPopular ? 'border-[#635bff] shadow-2xl shadow-[#635bff]/10' : 'border-gray-200 bg-white shadow-sm'} ${plan.name === 'Profesyonel' ? 'transform md:-translate-y-4' : ''}`}>
            {plan.isPopular && (
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-[#635bff] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                En Popüler
              </div>
            )}
            <h3 className="text-xl font-bold text-[#0a2540] mb-2">{plan.name}</h3>
            <p className="text-[#425466] text-sm h-12 mb-6">{plan.description}</p>
            <div className="mb-6">
              <span className="text-4xl font-black text-[#0a2540]">{plan.price === 'Özel' ? '' : '₺'}{plan.price}</span>
              <span className="text-[#425466]">{plan.price === 'Özel' ? ' Fiyatlandırma' : ' / ay'}</span>
            </div>
            <Link to="/demo" className={`block w-full text-center py-3 rounded-xl font-semibold transition-all mb-8 ${plan.isPopular ? 'bg-[#635bff] text-white hover:bg-[#5851eb]' : 'bg-[#f7fafc] text-[#0a2540] hover:bg-gray-100'}`}>
              Hemen Başla
            </Link>
            <div className="space-y-4">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#635bff] shrink-0" />
                  <span className="text-sm text-[#425466]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
