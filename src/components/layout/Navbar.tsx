export function Navbar() {
  return (
    <header className="sticky top-0 w-full z-50 bg-surface/80 glass-nav shadow-sm shadow-on-surface/5">
      <nav className="flex justify-between items-center w-full px-8 py-5 max-w-7xl mx-auto">
        <div className="font-headline font-bold text-2xl tracking-tighter text-on-surface">
          Tahsilora
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a
            className="text-primary font-bold border-b-2 border-primary pb-1 font-body text-[0.875rem] transition-colors duration-200"
            href="#"
          >
            Platform
          </a>
          <a
            className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-body text-[0.875rem]"
            href="#"
          >
            Products
          </a>
          <a
            className="text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-body text-[0.875rem]"
            href="#"
          >
            Pricing
          </a>
        </div>
        <div className="flex items-center gap-6">
          <button className="hidden sm:block text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-body text-[0.875rem]">
            Log In
          </button>
          <button className="primary-gradient text-on-primary px-6 py-2.5 rounded-lg font-bold hover:opacity-90 active:scale-95 transition-all duration-200 shadow-sm">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}
