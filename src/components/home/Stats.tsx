export function Stats() {
  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div className="space-y-4">
          <div className="text-6xl font-display font-extrabold text-primary tracking-tighter">
            %99.9
          </div>
          <p className="font-label uppercase tracking-widest text-on-surface-variant font-semibold text-[0.75rem]">
            Uptime Garantisi
          </p>
          <p className="text-sm text-outline">
            Kritik iş süreçlerinizde kesintisiz operasyonel süreklilik sağlıyoruz.
          </p>
        </div>
        <div className="space-y-4">
          <div className="text-6xl font-display font-extrabold text-primary tracking-tighter">
            20+
          </div>
          <p className="font-label uppercase tracking-widest text-on-surface-variant font-semibold text-[0.75rem]">
            Bağlantı Noktası
          </p>
          <p className="text-sm text-outline">
            Banka ve ödeme kuruluşlarıyla tek entegrasyonda tam uyumluluk.
          </p>
        </div>
        <div className="space-y-4">
          <div className="text-6xl font-display font-extrabold text-primary tracking-tighter">
            %15+
          </div>
          <p className="font-label uppercase tracking-widest text-on-surface-variant font-semibold text-[0.75rem]">
            Dönüşüm Artışı
          </p>
          <p className="text-sm text-outline">
            Optimize edilmiş ödeme akışları sayesinde sepet terk etme oranını azaltın.
          </p>
        </div>
      </div>
    </section>
  );
}
