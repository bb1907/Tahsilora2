import { motion } from 'motion/react';
import { Terminal, Code, Cpu, Book, Zap, Shield, Key, Webhook, Box, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Developers() {
  const [activeTab, setActiveTab] = useState('node');

  const codeSnippets = {
    node: `const tahsilora = require('tahsilora')('sk_test_...');

// Ödeme oluştur
const payment = await tahsilora.payments.create({
  amount: 25000,
  currency: 'TRY',
  payment_method: 'pm_card_visa',
  confirm: true,
  metadata: {
    order_id: 'ORD-8924'
  }
});

console.log(payment.status);
// 'succeeded'`,
    python: `import tahsilora
tahsilora.api_key = 'sk_test_...'

# Ödeme oluştur
payment = tahsilora.Payment.create(
    amount=25000,
    currency="try",
    payment_method="pm_card_visa",
    confirm=True,
    metadata={
        "order_id": "ORD-8924"
    }
)

print(payment.status)
# 'succeeded'`,
    ruby: `require 'tahsilora'
Tahsilora.api_key = 'sk_test_...'

# Ödeme oluştur
payment = Tahsilora::Payment.create({
  amount: 25000,
  currency: 'try',
  payment_method: 'pm_card_visa',
  confirm: true,
  metadata: {
    order_id: 'ORD-8924'
  }
})

puts payment.status
# 'succeeded'`
  };

  return (
    <div className="bg-[#0a2540] min-h-screen pt-20 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#635bff] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00d4ff] rounded-full blur-[150px] opacity-10 pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

        {/* Hero Section */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row gap-16 items-center lg:items-start pt-16 mb-32"
        >
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#635bff]/20 text-[#8e85ff] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <Code className="w-4 h-4" />
              API referansı
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-white mb-8 tracking-tight leading-[1.1]">
              Geliştiriciler <br className="hidden lg:block"/>
              için <span className="text-[#00d4ff]">tasarlandı.</span>
            </h1>
            <p className="text-xl text-indigo-100/70 mb-10 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Tahsilora'nın güçlü ve dökümante API'leri ile günler süren entegrasyon süreçlerini saatlere indirin. Temiz kod yapısı ve tahmin edilebilir endpoint'ler ile işinizi kolaylaştırın.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/dokumantasyon" className="bg-[#635bff] hover:bg-[#5851eb] text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#635bff]/20">
                Dokümantasyonu Oku <ArrowRight className="w-5 h-5"/>
              </Link>
              <a href="#api-keys" className="bg-[#1a1f36] hover:bg-[#2d334d] text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors border border-gray-700 flex items-center justify-center">
                API Anahtarları Al
              </a>
            </div>
          </div>

          <div className="w-full lg:w-[500px] xl:w-[600px] shrink-0 relative z-10">
             <div className="bg-[#1a1f36]/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl">
               <div className="bg-[#0a2540] px-4 py-3 border-b border-gray-800 flex justify-between items-center">
                 <div className="flex gap-2">
                    {Object.keys(codeSnippets).map(tab => (
                      <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-xs font-mono px-3 py-1.5 rounded-md transition-colors ${activeTab === tab ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white'}`}
                      >
                        {tab === 'node' ? 'Node.js' : tab === 'python' ? 'Python' : 'Ruby'}
                      </button>
                    ))}
                 </div>
                 <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-gray-700"></span>
                    <span className="w-3 h-3 rounded-full bg-gray-700"></span>
                    <span className="w-3 h-3 rounded-full bg-gray-700"></span>
                 </div>
               </div>
               <div className="p-6 overflow-x-auto">
                 <pre className="text-sm font-mono text-gray-300 leading-relaxed">
                   <code dangerouslySetInnerHTML={{
                      __html: codeSnippets[activeTab as keyof typeof codeSnippets]
                        .replace(/require/g, '<span class="text-[#ff7b72]">require</span>')
                        .replace(/import/g, '<span class="text-[#ff7b72]">import</span>')
                        .replace(/const/g, '<span class="text-[#ff7b72]">const</span>')
                        .replace(/await/g, '<span class="text-[#ff7b72]">await</span>')
                        .replace(/true/g, '<span class="text-[#79c0ff]">true</span>')
                        .replace(/True/g, '<span class="text-[#79c0ff]">True</span>')
                        .replace(/'(.*?)'/g, '<span class="text-[#a5d6ff]">\'$1\'</span>')
                        .replace(/"(.*?)"/g, '<span class="text-[#a5d6ff]">\"$1\"</span>')
                        .replace(/\/\/ (.*)/g, '<span class="text-[#8b949e]">// $1</span>')
                        .replace(/# (.*)/g, '<span class="text-[#8b949e]"># $1</span>')
                   }} />
                 </pre>
               </div>
             </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {[
            {
              icon: <Zap className="w-6 h-6" />,
              title: "Gerçek Zamanlı Webhooks",
              desc: "Ödeme durumlarındaki değişiklikleri anında sisteminize bildirin. Event-driven mimari ile güvenilirlik."
            },
            {
              icon: <Shield className="w-6 h-6" />,
              title: "Idempotency",
              desc: "Ağ hataları onarıldığında aynı isteğin iki kez işlenmesini önleyin. Saf mükemmellik için idempotency-key desteği."
            },
            {
              icon: <Box className="w-6 h-6" />,
              title: "Güçlü SDK'lar",
              desc: "10'dan fazla dil ve framework için resmi ve aktif olarak sürdürülen istemci kütüphaneleri."
            },
            {
              icon: <Key className="w-6 h-6" />,
              title: "Ayrılmış Ortamlar",
              desc: "Test ve Canlı ortam API anahtarları arasında anında geçiş yapın. Güvenle geliştirin."
            },
            {
              icon: <Terminal className="w-6 h-6" />,
              title: "Gelişmiş CLI",
              desc: "Uygulamanızı yerel bilgisayarınızda test etmek için Webhook tünellerini kullanın."
            },
            {
              icon: <Book className="w-6 h-6" />,
              title: "Kapsamlı Loglar",
              desc: "Dashboard üzerinden tüm API istek ve yanıtlarınızı inceleyin, hataları saniyeler içinde çözün."
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#1a1f36] border border-gray-800 rounded-2xl p-8 hover:bg-[#202640] transition-colors"
            >
              <div className="w-12 h-12 bg-[#00d4ff]/10 text-[#00d4ff] rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Global Network Section */}
        <div className="bg-gradient-to-r from-[#1a1f36] to-[#0a2540] border border-gray-800 rounded-3xl p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight">Kendi ödeme formunuzu mu yaratmak istiyorsunuz?</h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
                Tahsilora.js ile PCI-DSS uyumluluğunu dert etmeden formları tasarlayın. Hassas kart bilgileri sunucunuza hiç değmeden doğrudan kasamıza tokenized olarak kaydedilir.
              </p>
              <ul className="text-gray-300 space-y-3 mt-6">
                 <li className="flex items-center justify-center lg:justify-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-[#00d4ff]/20 flex items-center justify-center"><div className="w-2 h-2 bg-[#00d4ff] rounded-full"></div></div>
                   Özelleştirilebilir UI bileşenleri
                 </li>
                 <li className="flex items-center justify-center lg:justify-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-[#00d4ff]/20 flex items-center justify-center"><div className="w-2 h-2 bg-[#00d4ff] rounded-full"></div></div>
                   Sıfır PCI yükümlülüğü
                 </li>
                 <li className="flex items-center justify-center lg:justify-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-[#00d4ff]/20 flex items-center justify-center"><div className="w-2 h-2 bg-[#00d4ff] rounded-full"></div></div>
                   Gelişmiş fraud tespiti
                 </li>
              </ul>
           </div>
           <div className="w-full lg:w-auto">
              <div className="bg-white rounded-2xl p-6 shadow-xl w-full lg:w-[400px]">
                 <div className="space-y-4">
                    <div>
                       <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Kart Numarası</label>
                       <div className="w-full h-10 border border-gray-300 rounded-md flex items-center px-3 bg-gray-50/50">
                          <span className="text-gray-400 font-mono text-sm tracking-widest">4242 4242 4242 4242</span>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                         <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">SKT</label>
                         <div className="w-full h-10 border border-gray-300 rounded-md flex items-center px-3 bg-gray-50/50">
                            <span className="text-gray-400 font-mono text-sm tracking-widest">12/26</span>
                         </div>
                       </div>
                       <div>
                         <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">CVC</label>
                         <div className="w-full h-10 border border-gray-300 rounded-md flex items-center px-3 bg-gray-50/50">
                            <span className="text-gray-400 font-mono text-sm tracking-widest">123</span>
                         </div>
                       </div>
                    </div>
                    <button className="w-full bg-[#635bff] text-white rounded-md py-3 font-semibold mt-2 shadow-sm">250.00 TL Öde</button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

