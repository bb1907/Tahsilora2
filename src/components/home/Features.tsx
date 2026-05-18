import { ArrowRight, BarChart, Link, RefreshCw, Repeat, Route, ShieldCheck } from 'lucide-react';

export function Features() {
  return (
    <section className="py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl font-headline font-bold tracking-tight mb-4 text-on-surface">
            Mimari Hassasiyetle Geliştirildi
          </h2>
          <p className="text-on-surface-variant max-w-2xl text-lg">
            Finansal operasyonlarınızın her aşamasında kontrolü elinizde tutun.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-xl flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
            <div className="mb-12">
              <div className="w-14 h-14 rounded-full bg-secondary-fixed/40 flex items-center justify-center mb-8">
                <Route className="text-primary w-7 h-7" />
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4 text-on-surface">Akıllı Yönlendirme</h3>
              <p className="text-on-surface-variant leading-relaxed max-w-md">
                Her işlemi maliyet, başarı oranı ve hıza göre en uygun banka veya
                ödeme kuruluşuna otomatik olarak yönlendirin.
              </p>
            </div>
            <div className="mt-auto h-32 bg-surface-container/50 rounded-lg flex items-end justify-center overflow-hidden">
              <div className="flex gap-1 items-end w-full px-6 h-full pt-4">
                <div className="w-full bg-primary h-[40%] rounded-t-sm"></div>
                <div className="w-full bg-primary h-[60%] rounded-t-sm"></div>
                <div className="w-full bg-primary h-[85%] rounded-t-sm"></div>
                <div className="w-full bg-primary h-[50%] rounded-t-sm"></div>
                <div className="w-full bg-primary h-[70%] rounded-t-sm"></div>
                <div className="w-full bg-primary h-[95%] rounded-t-sm"></div>
              </div>
            </div>
          </div>
          {/* Feature 2 */}
          <div className="bg-surface-container-high p-10 rounded-xl hover:bg-surface-container-highest transition-colors">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed/40 flex items-center justify-center mb-8">
              <RefreshCw className="text-primary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-headline font-bold mb-4 text-on-surface">Retry & Fallback</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Hata alan işlemleri saniyeler içinde alternatif kanallardan tekrar
              deneyerek ciro kaybını %0'a indirin.
            </p>
          </div>
          {/* Feature 3 */}
          <div className="bg-surface-container-low p-10 rounded-xl">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed/40 flex items-center justify-center mb-8">
              <BarChart className="text-primary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-headline font-bold mb-4 text-on-surface">Gelişmiş Raporlama</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Tüm banka hareketlerinizi ve ödeme verilerinizi tek bir editoryal
              panelde konsolide edin.
            </p>
          </div>
          {/* Feature 4 */}
          <div className="md:col-span-2 bg-surface-container-lowest p-10 rounded-xl flex flex-col md:flex-row gap-10 items-center overflow-hidden">
            <div className="flex-1">
              <div className="w-14 h-14 rounded-full bg-secondary-fixed/40 flex items-center justify-center mb-8">
                <Link className="text-primary w-7 h-7" />
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4 text-on-surface">Link ile Ödeme</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                Herhangi bir entegrasyon gerektirmeden, saniyeler içinde
                oluşturacağınız güvenli linkler ile hızlıca B2B ödemeler alın.
              </p>
              <button className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Hemen İncele <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 w-full bg-surface-container-low rounded-xl p-6 shadow-inner">
              <div className="h-6 w-3/4 bg-white rounded mb-4"></div>
              <div className="h-6 w-full bg-white rounded mb-4"></div>
              <div className="h-10 w-1/3 bg-primary/20 rounded"></div>
            </div>
          </div>
          {/* Feature 5 & 6 */}
          <div className="bg-surface-container-low p-10 rounded-xl">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed/40 flex items-center justify-center mb-8">
              <Repeat className="text-primary w-7 h-7" />
            </div>
            <h3 className="text-xl font-headline font-bold mb-3 text-on-surface">Abonelik Yönetimi</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Tekrarlayan ödemeleri ve üyelik planlarını zahmetsizce yönetin,
              churn oranını düşürün.
            </p>
          </div>
          <div className="bg-surface-container-low p-10 rounded-xl">
            <div className="w-14 h-14 rounded-full bg-secondary-fixed/40 flex items-center justify-center mb-8">
              <ShieldCheck className="text-primary w-7 h-7" />
            </div>
            <h3 className="text-xl font-headline font-bold mb-3 text-on-surface">Güvenli Altyapı</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              En yüksek güvenlik standartlarında, tamamen izole ve şifrelenmiş
              bir ödeme ekosistemi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
