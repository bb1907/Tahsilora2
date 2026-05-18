import { Check, Shield, ShieldHalf } from 'lucide-react';

export function Security() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="bg-surface-container-high rounded-3xl p-12 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="relative z-10 lg:w-1/2">
            <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-4 py-2 rounded-full mb-8">
              <ShieldHalf className="w-5 h-5 fill-primary/20" />
              <span className="font-bold text-sm">Kurumsal Seviye Güvenlik</span>
            </div>
            <h2 className="text-4xl font-headline font-bold mb-6 tracking-tight text-on-surface">
              Güvenliğiniz Bizim Mimari Temelimizdir
            </h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
              Verileriniz, küresel olarak kabul görmüş en sıkı güvenlik
              protokolleri ile korunur. Ödeme altyapımızın her katmanı, siber
              tehditlere karşı proaktif bir şekilde denetlenir.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                  <Check className="text-white w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-on-surface">
                    PCI-DSS Level 1 Sertifikasyonu
                  </h4>
                  <p className="text-sm text-on-surface-variant">
                    Kredi kartı verileri için en yüksek endüstri standardı uyumluluğu.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                  <Check className="text-white w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-on-surface">
                    AES-256 Uçtan Uca Şifreleme
                  </h4>
                  <p className="text-sm text-on-surface-variant">
                    Tüm veri trafiği askeri düzeyde şifreleme ile güvence altına alınır.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="lg:w-1/2 relative flex justify-center">
            <div className="w-72 h-72 lg:w-96 lg:h-96 bg-white rounded-full shadow-2xl flex items-center justify-center relative">
              <div className="absolute inset-4 rounded-full border-2 border-primary/5 border-dashed"></div>
              <Shield className="text-primary w-32 h-32 lg:w-48 lg:h-48 fill-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
