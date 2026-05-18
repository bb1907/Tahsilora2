import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Integrations } from './pages/Integrations';
import { Pricing } from './pages/Pricing';
import { About } from './pages/About';
import { Developers } from './pages/Developers';
import { Demo } from './pages/Demo';
import { AnimatePresence } from 'motion/react';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      {/* @ts-ignore */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/urunler" element={<Products />} />
        <Route path="/entegrasyonlar" element={<Integrations />} />
        <Route path="/fiyatlandir" element={<Pricing />} />
        <Route path="/hakkimizda" element={<About />} />
        <Route path="/gelistiriciler" element={<Developers />} />
        <Route path="/demo" element={<Demo />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="font-body text-on-surface bg-surface min-h-screen flex flex-col selection:bg-[#635bff]/20 selection:text-[#635bff]">
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
