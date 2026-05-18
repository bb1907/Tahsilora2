export function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7 z-10">
          <span className="font-label uppercase tracking-widest text-primary font-semibold text-[0.75rem] mb-6 block">
            Yeni Nesil Ödeme Orkestrasyonu
          </span>
          <h1 className="font-display text-5xl lg:text-[4.5rem] leading-[1.05] font-extrabold text-on-surface tracking-tighter mb-8">
            Ödemelerinizi Tek Noktadan{' '}
            <span className="text-primary">Orkestra Edin</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed mb-12">
            Karmaşık ödeme süreçlerini basitleştirin, dönüşüm oranlarınızı artırın ve
            küresel ölçekte büyümenin önündeki finansal engelleri kaldırın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="primary-gradient text-on-primary px-10 py-4 rounded-lg font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
              Hemen Başlayın
            </button>
            <button className="bg-surface-container-low text-on-secondary-container px-10 py-4 rounded-lg font-bold text-lg hover:bg-surface-container transition-colors">
              Ürünü İnceleyin
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="absolute inset-0 bg-primary-fixed/50 blur-[120px] rounded-full -z-10"></div>
          <div className="rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-700 bg-surface-container-lowest">
            <img
              alt="Tahsilora Dashboard"
              className="w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAACrvWBmsN_tk2LV-ob6Z_qjam5fYxtLSqHACjeTugXiaNTZedcVXcdxFcMkzj4_LCK2rRUp_IcJhkpV4a5qbIIZuOXBZrz03YF7HMJlNjSncXFjPMleYMxcpDRuSbSXGoF_8YQXXTdYBAdi-3hRrIV37varlV4Esv0GNEiO07riZexdi2kJknRaePy6-u7LlBpI9w8FwPAJuw-izw5U7bm81OQ3a0CG1GF7sLiFmaGe2pJfyGQB0j4CRwba5wSavmiog702aYDBNl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
