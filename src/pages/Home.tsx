import { motion } from 'motion/react';
import { ArrowRight, Link as LinkIcon, RefreshCw, BarChart, ShieldCheck, Repeat, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import dashboardImg from '../assets/images/dashboard_ui_1779110689856.png';
import { Logo } from '../components/ui/Logo';

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="page-container"
    >
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden px-8 bg-[#fafbfc] border-b border-gray-100">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#635bff]/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="font-display text-5xl lg:text-[4.5rem] leading-[1.05] font-extrabold text-[#0a2540] tracking-tight mb-8">
                İhtiyacın Kadar <br/>
                Kullan, <span className="text-[#635bff]">Kullandığın Kadar Öde.</span>
              </h1>
              <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-lg">
                İşlem komisyonu, yıllık lisans ücretleri ve sınırlamalar olmadan B2B, bayi ve alt bayi tahsilatlarınızı tek panelden yönetin. 
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Link to="/demo" className="bg-[#635bff] hover:bg-[#5851eb] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-[#635bff]/20 transition-all flex items-center justify-center">
                  Hemen Başlayın
                </Link>
                <Link to="/urunler" className="text-[#0a2540] font-semibold text-lg flex items-center gap-2 hover:text-[#635bff] transition-colors">
                  Tüm Özellikler <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative z-10 w-full"
            >
              {/* Hide Original Logo */}
              <div 
                className="absolute z-20"
                style={{ top: "23.5%", left: "25.5%", width: "11%", height: "6%", backgroundColor: "#0b1325" }}
              ></div>
              
              <img 
                src="https://webapi.tahsildar.com.tr/media/2024/11/145/anasayfa-form.png" 
                alt="Tahsilora Dashboard" 
                className="w-full h-auto drop-shadow-2xl rounded-[2rem] ring-1 ring-gray-900/5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] bg-white object-cover object-left-top relative z-10" 
              />
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#635bff]/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-20 bg-white overflow-hidden border-b border-gray-50 relative">
        <div className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-8 mb-12">
          <p className="text-center font-bold text-sm text-[#0a2540] uppercase tracking-[0.2em] animate-pulse">
            ANLAŞMALI BANKALAR VE ÖDEME KURULUŞLARI
          </p>
        </div>
        
        <div className="flex w-max gap-12 pr-12 animate-marquee items-center mb-8">
          {[
            'https://webapi.tahsildar.com.tr/media/2025/2/483/akbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/484/aktifbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/485/albaraka.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/486/alternatif-bank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/487/anadolubank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/489/denizbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/490/fibabanka.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/492/garanti.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/493/halkbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/494/hsbc.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/495/icbc.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/496/ing.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/497/kuveyt.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/498/odeobank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/499/qnb.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/500/sekerbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/501/teb.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/502/turkiyefinans.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/503/turkiyeisbankasi.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/504/vakifkatilim.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/505/vakifbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/506/yapikredi.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/507/ziraatbankasi.png'
          ].map((logo, i) => (
             <div key={i} className="flex items-center justify-center bg-white px-6 py-4 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow h-20 min-w-[160px]">
               <img src={logo} alt="Banka Logosu" className="max-h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
             </div>
          ))}
          {/* Duplicate for seamless infinite marquee */}
          {[
            'https://webapi.tahsildar.com.tr/media/2025/2/483/akbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/484/aktifbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/485/albaraka.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/486/alternatif-bank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/487/anadolubank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/489/denizbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/490/fibabanka.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/492/garanti.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/493/halkbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/494/hsbc.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/495/icbc.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/496/ing.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/497/kuveyt.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/498/odeobank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/499/qnb.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/500/sekerbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/501/teb.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/502/turkiyefinans.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/503/turkiyeisbankasi.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/504/vakifkatilim.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/505/vakifbank.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/506/yapikredi.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/507/ziraatbankasi.png'
          ].map((logo, i) => (
             <div key={`dup-${i}`} className="flex items-center justify-center bg-white px-6 py-4 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow h-20 min-w-[160px]">
               <img src={logo} alt="Banka Logosu" className="max-h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
             </div>
          ))}
        </div>

        <div className="flex w-max gap-12 pr-12 animate-marquee items-center" style={{ animationDirection: 'reverse' }}>
          {[
            'https://webapi.tahsildar.com.tr/media/2025/2/525/tami.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/510/iyzigo.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/511/lidio.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/512/moka.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/514/odero.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/516/param.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/517/paratika.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/518/pay-tr.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/521/paycell.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/522/paynet.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/526/tosla.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/523/qnbpay.png'
          ].map((logo, i) => (
             <div key={i} className="flex items-center justify-center bg-white px-6 py-4 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow h-20 min-w-[160px]">
               <img src={logo} alt="Ödeme Kuruluşu Logosu" className="max-h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
             </div>
          ))}
          {/* Duplicate for seamless infinite marquee */}
          {[
            'https://webapi.tahsildar.com.tr/media/2025/2/525/tami.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/510/iyzigo.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/511/lidio.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/512/moka.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/514/odero.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/516/param.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/517/paratika.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/518/pay-tr.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/521/paycell.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/522/paynet.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/526/tosla.png',
            'https://webapi.tahsildar.com.tr/media/2025/2/523/qnbpay.png'
          ].map((logo, i) => (
             <div key={`dup-${i}`} className="flex items-center justify-center bg-white px-6 py-4 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow h-20 min-w-[160px]">
               <img src={logo} alt="Ödeme Kuruluşu Logosu" className="max-h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
             </div>
          ))}
        </div>
      </section>

      {/* Local Open Banking Section */}
      <section className="py-32 bg-white border-b border-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="z-10">
            <div className="w-12 h-12 bg-indigo-50 text-[#635bff] rounded-xl flex items-center justify-center mb-8">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h2 className="font-display text-4xl lg:text-6xl font-extrabold text-[#0a2540] tracking-tight mb-6 leading-[1.1]">
              Tüm banka hesaplarınız <br/>
              <span className="text-[#635bff]">tek ekranda.</span>
            </h2>
            <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-lg">
              Farklı bankalardaki tüm kurumsal hesaplarınızı anlık olarak izleyin. Banka hareketlerini ERP ve ön muhasebe sisteminize saniyeler içinde sorunsuz bir şekilde otomatik aktarın.
            </p>
            <ul className="space-y-5">
              {['Tüm bankalar ile anlık entegrasyon', 'Sınırsız kullanıcı ekleme ve yetkilendirme', 'ERP & Ön Muhasebe senkronizasyonu', 'Gelişmiş B2B tahsilat raporları'].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-[#0a2540] font-medium text-lg">
                  <div className="w-6 h-6 rounded-full border border-emerald-500/30 bg-emerald-50 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex justify-center lg:justify-end z-10 mt-10 lg:mt-0">
            <div className="relative">
               <img 
                 src="https://webapi.tahsildar.com.tr/media/2024/11/122/conversions/tek-ekran-pos-op.png" 
                 alt="Banka hesap hareketleri" 
                 className="w-[650px] max-w-full h-auto drop-shadow-2xl rounded-[2.5rem]"
               />
               <div className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 shadow-2xl shadow-gray-200/50 border border-gray-100 backdrop-blur-sm bg-white/95">
                 <div className="text-[10px] font-bold text-[#425466] uppercase tracking-widest mb-1.5">GÜNLÜK İŞLEM</div>
                 <div className="text-3xl font-black text-[#0a2540] whitespace-nowrap">14.2K+ <span className="text-sm font-bold text-emerald-500 tracking-wide">aktarım</span></div>
               </div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#635bff]/5 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tahsilora Nedir Section */}
      <section className="py-24 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-display text-4xl font-extrabold text-[#0a2540] tracking-tight mb-6">
              Tahsilora Nedir?
            </h2>
            <p className="text-xl text-[#425466] leading-relaxed">
              Tahsilora, B2B firmalarının tahsilat süreçlerini kolaylaştırmak için geliştirilmiş bir yerel finansal teknoloji çözümüdür. Kredi kartı, banka hesap hareketleri (Açık Bankacılık), EFT ve havale gibi farklı ödeme yöntemlerini tek bir panel üzerinden yönetmeye olanak tanır. Sınırsız bayi ve alt bayi oluşturma imkanı sunar, sanal POS entegrasyonu ve 3D Secure uyumlu güvenli altyapı ile hızlı ödeme işlemleri sağlar. Aynı zamanda ERP sistemlerine (SAP, DİA, Logo vb.) entegre olabilen Tahsilora, kullanıcı dostu arayüzü ve özelleştirilebilir yapısıyla tahsilat süreçlerini merkezi olarak kontrol etmenize yardımcı olur.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid Section - Arpay Clone */}
      <section className="py-32 bg-[#fafbfc] border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#0a2540] tracking-tight mb-6">
              Öne Çıkan Özelliklerimiz
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Kredi Kartıyla B2B Tahsilat",
                desc: "Tüm banka ve ödeme kuruluşlarıyla uyumlu Sanal POS üzerinden tek çekim veya taksitli tahsilat seçenekleri.",
                icon: <svg className="w-8 h-8 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
              },
              {
                title: "Banka Hesap Hareketleri",
                desc: "Farklı bankalardaki tüm kurumsal hesaplarınızı tek ekrandan anlık takip edin. Havale/EFT hareketlerini otomatik eşleştirin.",
                icon: <RefreshCw className="w-8 h-8 text-[#635bff]" />,
              },
              {
                title: "Sınırsız Bayi / Alt Bayi",
                desc: "Bayi ve kullanıcı sınırı yoktur. Bayi ağınızı ve tahsilat sistemlerinizi sınırlara takılmadan yönetebilirsiniz.",
                icon: <svg className="w-8 h-8 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
              },
              {
                title: "Otomatik Bildirimler",
                desc: "Ödemeleriniz ve onaylanan tahsilatlarınız hakkında anlık entegre E-posta veya SMS bildirimleri gönderir.",
                icon: <svg className="w-8 h-8 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
              },
              {
                title: "Merkezi Kontrol ve B2B Raporlama",
                desc: "Tüm tahsilatlar, ERP entegrasyonları ve bayi hesap ekstresi işlemleri merkezi bir sistem üzerinden yönetilir.",
                icon: <BarChart className="w-8 h-8 text-[#635bff]" />,
              },
              {
                title: "Güvenli İşlem Altyapısı",
                desc: "Tahsilatlar %100 veri koruma prensibiyle, PCI DSS ve 3D Secure güvenlik sertifikalarına sahip ödeme altyapısıyla gerçekleşir.",
                icon: <ShieldCheck className="w-8 h-8 text-[#635bff]" />,
              }
            ].map((prod, i) => (
              <div key={i} className="bg-white rounded-[1.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col items-start h-full">
                <div className="mb-6 p-4 bg-indigo-50/50 rounded-xl">{prod.icon}</div>
                <h3 className="text-xl font-bold text-[#0a2540] mb-3">{prod.title}</h3>
                <p className="text-[#425466] leading-relaxed text-base flex-1">{prod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* e-Tahsilat ile Ödeme Akışınızı Hızlandırın Section */}
      <section className="py-32 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-20 text-center">
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#0a2540] tracking-tight mb-6">
              e-Tahsilat ile <span className="text-[#635bff]">Ödeme Akışınızı Hızlandırın</span>
            </h2>
            <p className="text-xl text-[#425466] leading-relaxed max-w-3xl mx-auto">
              Tahsilora ile e-tahsilat çok kolay! Tüm bayi ve alt bayi ödemelerinizi kolayca online tahsil edin, manuel süreçlerden kurtulun.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[
              {
                title: "Çoklu Online Tahsilat",
                desc: "Bayi ve alt bayi tahsilatlarınızı birden fazla ödeme yöntemiyle online tahsil edebilirsiniz.",
                icon: <svg className="w-7 h-7 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>,
              },
              {
                title: "Bayilerden Tahsilat",
                desc: "Bayi tahsilatlarınızı yönetmek hiç bu kadar kolay olmamıştı. Tahsilora ile bayi ve alt bayi tahsilatlarınızı zahmetsizce yönetin.",
                icon: <svg className="w-7 h-7 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
              },
              {
                title: "7/24 Online Tahsilat!",
                desc: "Müşterilerinizden en uygun komisyon oranlarıyla kesintisiz, 7 gün 24 saat ödeme alın!",
                icon: <svg className="w-7 h-7 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
              },
              {
                title: "Bayi/Alt Bayi Siparişleri",
                desc: "Tahsilora sipariş modülü ile bayilerinizin stok ve sipariş süreçlerini uçtan uca kolayca yönetin.",
                icon: <svg className="w-7 h-7 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>,
              },
              {
                title: "Kolay Sipariş Takibi",
                desc: "Bayilerinizin siparişlerini anlık olarak takip edin, analiz edin ve verimli bir şekilde yönetin.",
                icon: <svg className="w-7 h-7 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2v1M12 12h.01M12 16h.01M12 20h.01M8 12h.01M8 16h.01M8 20h.01" /></svg>,
              },
              {
                title: "Gerçek Zamanlı Analiz",
                desc: "Gerçek zamanlı verilere dayalı olarak kampanyalarınızı takip edin ve ödeme alışkanlıklarını yönetin.",
                icon: <BarChart className="w-7 h-7 text-[#635bff]" />,
              },
              {
                title: "Kural Bazlı Ödeme Geçidi",
                desc: "Tüm bankalardan 12 taksite kadar en düşük komisyon ile çalışan ve belirlediğiniz kurallara göre kurgulanan akıllı ödeme geçidi.",
                icon: <svg className="w-7 h-7 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>,
              }
            ].map((prod, i) => (
              <div key={i} className="bg-[#fafbfc] rounded-[1.5rem] p-6 border border-gray-100 hover:border-[#635bff]/30 hover:shadow-lg transition-all duration-300 flex flex-col items-start h-full group">
                <div className="mb-5 p-3.5 bg-white rounded-xl shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">{prod.icon}</div>
                <h3 className="text-lg font-bold text-[#0a2540] mb-2">{prod.title}</h3>
                <p className="text-[#425466] leading-relaxed text-sm flex-1">{prod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-20 text-center">
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#0a2540] tracking-tight mb-4">
              Peki Neden Tahsilora'yı Tercih Etmelisiniz?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                id: "01.",
                title: "Esnek Ödeme Seçenekleri",
                desc: "İşletmenizin hacmine göre ölçeklenebilen model sunar. Sabit maliyet yok, yalnızca kullanım kadar ödeme."
              },
              {
                id: "02.",
                title: "Güvenli B2B Tahsilat Altyapısı",
                desc: "PCI DSS uyumu, 3D Secure garantisiyle güvenli ödeme alın, dolandırıcılık teşebbüslerini anında engelleyin."
              },
              {
                id: "03.",
                title: "Mevcut Sistemlerinizle Uyum",
                desc: "ERP (SAP, DİA, Mikro, Logo vb.) ve ön muhasebe yazılımlarınızla %100 uyumlu API ve anlık entegrasyon desteği."
              },
              {
                id: "04.",
                title: "Merkezi Bayi ve Cari Yönetimi",
                desc: "Tüm bayilerinizi, alt bayilerinizi kontrol altında tutun. Cari takibi ve bakiye raporlamalarını gerçek zamanlı yapın."
              }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-4">
                <span className="text-[#635bff] font-black text-2xl font-display">{item.id}</span>
                <h3 className="text-xl font-bold text-[#0a2540]">{item.title}</h3>
                <p className="text-[#425466] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Steps Fast Start Section */}
      <section className="py-24 bg-[#0a2540] text-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight mb-20">
            3 Adımda Güvenle Test Edin
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-[2px] bg-white/10 z-0"></div>
            {[
              {
                step: "1",
                title: "Demo Talebi Oluşturun",
                desc: "Hemen demo formunu doldurun ve sistemi şirketinizin yapısına uygun olarak ücretsiz test etmeye başlayın."
              },
              {
                step: "2",
                title: "ERP & Banka Entegrasyonu",
                desc: "Muhasebe programınızı ve çalıştığınız bankaların sanal POS ve açık bankacılık erişimlerini hızlıca senkronize edin."
              },
              {
                step: "3",
                title: "Anında Tahsilata Başlayın",
                desc: "Müşterilerinize ve bayilerinize link & SMS gönderin, bakiye görüntüleyip tahsilat almaya dakikalar içinde başlayın."
              }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center relative z-10">
                <div className="w-20 h-20 bg-[#635bff] text-white rounded-full flex items-center justify-center text-3xl font-black mb-8 shadow-[0_0_40px_rgba(99,91,255,0.4)]">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed text-center px-4">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developers Section */}
      <section className="py-32 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl lg:text-6xl font-extrabold text-[#0a2540] tracking-tight mb-6 leading-[1.1]">
              Geliştiriciler tarafından, <br/>
              <span className="text-[#635bff]">geliştiriciler için.</span>
            </h2>
            <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-lg">
              Tahsilora'nın API'ı, finansal sistemlerin karmaşıklığını modern bir arayüzle gizler. Dakikalar içinde entegre olun, saatler içinde canlıya geçin.
            </p>
            <Link to="/gelistiriciler" className="text-[#0a2540] font-semibold text-lg flex items-center gap-2 hover:text-[#635bff] transition-colors">
              Dokümantasyona Git <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="bg-[#0a2540] rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-[#1B1B3A] px-4 py-3 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <div className="p-6 overflow-x-auto text-sm leading-relaxed">
<pre className="text-gray-300 font-mono">
<span className="text-[#ff7b72]">const</span> tahsilora = <span className="text-[#d2a8ff]">require</span>(<span className="text-[#a5d6ff]">'@tahsilora/sdk'</span>);

<span className="text-[#ff7b72]">await</span> tahsilora.<span className="text-[#79c0ff]">payments</span>.<span className="text-[#d2a8ff]">create</span>({`{`}
  <span className="text-[#79c0ff]">amount</span>: <span className="text-[#a5d6ff]">2000</span>,
  <span className="text-[#79c0ff]">currency</span>: <span className="text-[#a5d6ff]">'try'</span>,
  <span className="text-[#79c0ff]">payment_method</span>: <span className="text-[#a5d6ff]">'card'</span>,
  <span className="text-[#79c0ff]">confirm</span>: <span className="text-[#79c0ff]">true</span>
{`}`});
</pre>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#fafbfc]">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="font-display text-4xl lg:text-6xl font-extrabold text-[#0a2540] tracking-tight mb-6">
            Birlikte büyüyelim.
          </h2>
          <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-2xl mx-auto">
            Ödeme süreçlerinizdeki verimsizlikleri uzman ekibimizle birlikte çözmeye hazır mısınız?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/demo" className="bg-[#635bff] hover:bg-[#5851eb] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-[#635bff]/20 transition-all flex items-center justify-center">
              Hemen Başla
            </Link>
            <Link to="/iletisim" className="bg-white hover:bg-gray-50 text-[#0a2540] px-8 py-4 rounded-full font-semibold text-lg shadow-sm border border-gray-200 transition-all flex items-center justify-center">
              Satışla Görüşün
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function CheckIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
