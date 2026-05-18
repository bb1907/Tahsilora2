export function CTA() {
  return (
    <section className="py-32 px-8 text-center bg-surface">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl lg:text-6xl font-display font-extrabold tracking-tighter mb-10 text-on-surface">
          Finansal operasyonlarınızda yeni bir dönem başlatın.
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button className="primary-gradient text-on-primary px-12 py-5 rounded-lg font-bold text-xl shadow-xl shadow-primary/30 hover:scale-[1.02] transition-transform">
            Şimdi Kaydolun
          </button>
          <button className="bg-surface-container-lowest text-on-surface px-12 py-5 rounded-lg font-bold text-xl hover:bg-surface-container-low transition-colors shadow-sm">
            Satış Ekibiyle Görüşün
          </button>
        </div>
      </div>
    </section>
  );
}
