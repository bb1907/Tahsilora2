import { motion } from 'motion/react';

export function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-8 py-24"
    >
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-[#0a2540] mb-6 tracking-tight">
          Ödeme ekosisteminin merkezindeyiz.
        </h1>
        <p className="text-lg text-[#425466]">
          Tahsilora, şirketlerin ödeme akışlarını mükemmelleştirerek finansal altyapıyı tek bir platformdan yönetmelerini sağlayan lider finansal teknoloji şirketidir.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#0a2540] mb-6">Misyonumuz</h2>
          <p className="text-[#425466] leading-relaxed mb-6">
            Tahsilora olarak, paranın internet üzerindeki akışını hızlandırıyoruz. E-ticaret sitelerinden B2B bayilik ağlarına, SaaS girişimlerinden dev pazar yerlerine kadar her ölçekteki işletmenin finansal karmaşıklığı aşmasına yardımcı oluyoruz.
          </p>
          <p className="text-[#425466] leading-relaxed">
            API öncelikli yaklaşımımız ve yenilikçi çözümlerimiz (OraPay, OraGateway, OraHesap) sayesinde işletmeler, ödeme altyapısına değil, kendi temel ürünlerine ve büyümeye odaklanabiliyorlar.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-[#f7fafc] p-6 rounded-2xl border border-gray-100">
            <div className="text-4xl font-display font-black text-[#635bff] mb-2">5000+</div>
            <div className="text-[#425466] font-medium">Aktif İşletme</div>
          </div>
          <div className="bg-[#f7fafc] p-6 rounded-2xl border border-gray-100">
            <div className="text-4xl font-display font-black text-[#635bff] mb-2">20B ₺</div>
            <div className="text-[#425466] font-medium">Aylık İşlem Hacmi</div>
          </div>
          <div className="bg-[#f7fafc] p-6 rounded-2xl border border-gray-100">
            <div className="text-4xl font-display font-black text-[#635bff] mb-2">99.9%</div>
            <div className="text-[#425466] font-medium">Uptime Garantisi</div>
          </div>
          <div className="bg-[#f7fafc] p-6 rounded-2xl border border-gray-100">
            <div className="text-4xl font-display font-black text-[#635bff] mb-2">15+</div>
            <div className="text-[#425466] font-medium">Ürün Ailesi</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
