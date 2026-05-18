import { motion } from 'motion/react';
import { Layers } from 'lucide-react';

export function Integrations() {
  const sections = [
    {
      title: "Türkiye'nin Tüm Önemli Bankaları",
      desc: "19+ banka entegrasyonu tek bir API'de.",
      items: ["Akbank", "Garanti BBVA", "İş Bankası", "Yapı Kredi", "Ziraat Bankası", "Vakıfbank", "Halkbank", "QNB Finansbank", "TEB", "Kuveyt Türk", "DenizBank"]
    },
    {
      title: "Ödeme Kuruluşları (PSP)",
      desc: "En popüler yerel ödeme ağ geçitleri.",
      items: ["iyzico", "PayTR", "Param", "Moka", "Hepsipay", "Ozan", "Sipay", "Elekse"]
    },
    {
      title: "Açık Bankacılık & Cüzdanlar",
      desc: "Kurumsal B2B tahsilat işlemleri için uçtan uca altyapılar.",
      items: ["Tüm Bankalar (Açık Bankacılık)", "BKM Express", "Masterpass", "GarantiPay", "Fast", "B2B Sadakat Puanları"]
    },
    {
      title: "ERP & Ticari Yazılımlar",
      desc: "Muhasebe ve finansal süreçlerinizle %100 uyumlu.",
      items: ["Logo", "Mikro", "Netsis", "DİA", "Paraşüt", "Zirve", "Nebim", "Akınsoft"]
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
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-sm font-semibold mb-6">
          <Layers className="w-4 h-4" />
          Sınırsız Entegrasyon Gücü
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-[#0a2540] mb-6 tracking-tight">
          Tahsilora Entegrasyon Ekosistemi
        </h1>
        <p className="text-lg text-[#425466]">
          Tahsilora'ya bir kez entegre olun, Türkiye'deki tüm tahsilat yöntemlerine ve kurumsal ticari yazılımlarınıza anında erişin.
        </p>
      </div>

      <div className="space-y-20">
        {sections.map((sec, idx) => (
          <div key={idx}>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#0a2540] mb-2">{sec.title}</h2>
              <p className="text-[#425466]">{sec.desc}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {sec.items.map((item, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-xl hover:border-[#635bff]/40 hover:shadow-lg transition-all group">
                  {/* Text-based fallback for logos since actual image URLs aren't reliable without a CDN */}
                  <span className="font-display font-black text-gray-400 group-hover:text-[#635bff] transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
