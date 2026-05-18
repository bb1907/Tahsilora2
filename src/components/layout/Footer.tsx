import { Globe, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#f7fafc] border-t border-gray-100 w-full mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-16 px-8 py-20 max-w-7xl mx-auto">
        <div className="md:col-span-2">
          <Link to="/" className="font-display font-extrabold text-2xl tracking-tighter mb-6 block">
            <span className="text-[#0a2540]">Tahsil</span>
            <span className="text-[#635bff]">ora</span>
          </Link>
          <p className="font-body text-[#425466] text-sm leading-relaxed mb-6">
            Yeni nesil ödeme orkestrasyonu platformu ile<br /> işletmenizi yarına hazırlayın.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-[#635bff]/10 hover:border-[#635bff]/20 transition-all cursor-pointer group">
              <Globe className="text-[#425466] group-hover:text-[#635bff] w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-[#635bff]/10 hover:border-[#635bff]/20 transition-all cursor-pointer group">
              <Mail className="text-[#425466] group-hover:text-[#635bff] w-5 h-5" />
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold text-[#0a2540] mb-4 font-display">Ürünler</h4>
          <ul className="space-y-3">
            <li><Link to="/urunler" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">OraPay</Link></li>
            <li><Link to="/urunler" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">OraGateway</Link></li>
            <li><Link to="/urunler" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">OraShield</Link></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold text-[#0a2540] mb-4 font-display">Şirket</h4>
          <ul className="space-y-3">
            <li><Link to="/hakkimizda" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">Hakkımızda</Link></li>
            <li><Link to="/fiyatlandir" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">Fiyatlandırma</Link></li>
            <li><Link to="/kariyer" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">Kariyer</Link></li>
            <li><Link to="/blog" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">Blog</Link></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold text-[#0a2540] mb-4 font-display">Destek</h4>
          <ul className="space-y-3">
            <li><Link to="/iletisim" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">İletişim</Link></li>
            <li><Link to="/gelistiriciler" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">Dokümantasyon</Link></li>
            <li><Link to="/yardim" className="text-[#425466] hover:text-[#635bff] transition-colors text-sm">Yardım Merkezi</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-100 py-8">
         <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-[#425466]">
              © 2026 Tahsilora. Mimari Hassasiyet ile tasarlanmıştır.
            </p>
            <div className="flex items-center gap-6">
               <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-md">TCMB Lisanslı Kuruluşlar ile Çalışır</span>
               <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-md">PCI-DSS Sertifikalı</span>
            </div>
            <div className="flex gap-6 text-sm text-[#425466]">
              <Link to="/kvkk" className="hover:text-[#635bff]">KVKK</Link>
              <Link to="/guvenlik" className="hover:text-[#635bff]">Güvenlik</Link>
              <Link to="/kosullar" className="hover:text-[#635bff]">Kullanım Koşulları</Link>
            </div>
         </div>
      </div>
    </footer>
  );
}
