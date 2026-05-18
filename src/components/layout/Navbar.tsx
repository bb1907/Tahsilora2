import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <nav className="flex justify-between items-center w-full px-8 py-5 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-2xl tracking-tighter group">
          <div className="w-8 h-8 bg-[#0a2540] rounded flex items-center justify-center shadow-sm group-hover:-translate-x-1 transition-transform duration-300">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span>
            <span className="text-[#0a2540]">Tahsil</span>
            <span className="text-[#635bff]">ora</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/urunler" className="text-[#425466] font-medium hover:text-[#0a2540] transition-colors text-sm">
            Ürünler
          </Link>
          <Link to="/gelistiriciler" className="text-[#425466] font-medium hover:text-[#0a2540] transition-colors text-sm">
            Geliştiriciler
          </Link>
          <Link to="/entegrasyonlar" className="text-[#425466] font-medium hover:text-[#0a2540] transition-colors text-sm">
            Entegrasyonlarımız
          </Link>
          <Link to="/fiyatlandir" className="text-[#425466] font-medium hover:text-[#0a2540] transition-colors text-sm">
            Fiyatlandırma
          </Link>
          <Link to="/hakkimizda" className="text-[#425466] font-medium hover:text-[#0a2540] transition-colors text-sm">
            Hakkımızda
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Link to="/demo" className="bg-[#635bff] hover:bg-[#5851eb] text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm">
            Demo Talebi
          </Link>
        </div>
      </nav>
    </header>
  );
}
