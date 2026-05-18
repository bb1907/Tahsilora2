import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { Partners } from './components/home/Partners';
import { Features } from './components/home/Features';
import { Stats } from './components/home/Stats';
import { Security } from './components/home/Security';
import { CTA } from './components/home/CTA';

export default function App() {
  return (
    <div className="font-body selection:bg-primary-fixed-dim selection:text-on-primary-fixed min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Partners />
        <Features />
        <Stats />
        <Security />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
