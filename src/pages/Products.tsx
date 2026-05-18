import { motion } from 'motion/react';
import { CreditCard, Route, Server, Shield, Wallet, Repeat, Fingerprint, Store, Link as LinkIcon, Briefcase, Smartphone, Settings } from 'lucide-react';

export function Products() {
  const products = [
    { name: 'OraPay', desc: 'Tüm bankalar ve ödeme kuruluşlarıyla tek tıkla sanal POS entegrasyonu.', icon: <CreditCard className="w-6 h-6" /> },
    { name: 'OraGateway', desc: 'Dünya standartlarında ödeme orkestrasyonu altyapısı ve çoklu API desteği.', icon: <Server className="w-6 h-6" /> },
    { name: 'OraRoute', desc: 'Düşük komisyon ve yüksek onay oranlarına göre akıllı ödeme yönlendirme.', icon: <Route className="w-6 h-6" /> },
    { name: 'OraPass', desc: 'PCI-DSS sertifikalı güvenli kart saklama ve tek tıkla (one-click) ödeme.', icon: <Fingerprint className="w-6 h-6" /> },
    { name: 'OraMarket', desc: 'Pazar yeri modelleri için alt üye işyeri yönetimi ve otomatik hakediş dağıtımı.', icon: <Store className="w-6 h-6" /> },
    { name: 'OraLink', desc: 'Herhangi bir entegrasyon gerektirmeden saniyeler içinde SMS veya e-posta ile ödeme alma.', icon: <LinkIcon className="w-6 h-6" /> },
    { name: 'OraWallet', desc: 'BKM Express, Masterpass, Apple Pay, Google Pay ve alternatif cüzdan entegrasyonları.', icon: <Wallet className="w-6 h-6" /> },
    { name: 'OraShield', desc: 'Yapay zeka destekli gelişmiş Fraud ve Risk yönetimi modülü.', icon: <Shield className="w-6 h-6" /> },
    { name: 'OraSub', desc: 'Abonelik tabanlı iş modelleri, Paywall altyapısı ve otomatik tekrarlayan tahsilatlar.', icon: <Repeat className="w-6 h-6" /> },
    { name: 'OraHesap', desc: 'Tüm banka hesaplarını Açık Bankacılık üzerinden tek ekranda ve ERP entegre şekilde yönetin.', icon: <Briefcase className="w-6 h-6" /> },
    { name: 'OraPocket', desc: 'Markanıza özel kapalı devre dijital cüzdan ve sadakat/puan yönetimi.', icon: <Smartphone className="w-6 h-6" /> },
    { name: 'OraB2B', desc: 'Bayi ödemeleri, açık hesap yönetimi ve B2B tahsilat orkestrasyonu.', icon: <Settings className="w-6 h-6" /> },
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
          Finansal Özgürlüğün Kapısını Aralayın
        </h1>
        <p className="text-lg text-[#425466]">
          Tahsilora'nın Ora ekosistemiyle ödeme süreçlerinizin her detayını kontrol altına alın. Modern, güvenli ve performans odaklı çözümler.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#635bff]/20 transition-all group">
            <div className="w-12 h-12 bg-[#f3f4fa] text-[#635bff] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#635bff] group-hover:text-white transition-colors">
              {product.icon}
            </div>
            <h3 className="text-xl font-bold text-[#0a2540] mb-3">{product.name}</h3>
            <p className="text-[#425466] leading-relaxed text-sm">
              {product.desc}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
