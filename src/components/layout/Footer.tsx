import { Globe, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-surface-container-high w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 px-8 py-20 max-w-7xl mx-auto">
        <div className="md:col-span-1">
          <div className="font-headline font-bold text-xl text-primary mb-6">
            Tahsilora
          </div>
          <p className="font-body text-[0.875rem] leading-relaxed text-on-surface-variant">
            © 2024 Tahsilora. Orchestrating the future of B2B payments through
            architectural precision.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-on-surface mb-2 font-headline">Çözümler</h4>
          <ul className="space-y-3">
            <li>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors font-body text-[0.875rem]"
                href="#"
              >
                Infrastructure
              </a>
            </li>
            <li>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors font-body text-[0.875rem]"
                href="#"
              >
                Developer Portal
              </a>
            </li>
            <li>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors font-body text-[0.875rem]"
                href="#"
              >
                Compliance
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-on-surface mb-2 font-headline">Kurumsal</h4>
          <ul className="space-y-3">
            <li>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors font-body text-[0.875rem]"
                href="#"
              >
                Security
              </a>
            </li>
            <li>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors font-body text-[0.875rem]"
                href="#"
              >
                Global Network
              </a>
            </li>
            <li>
              <a
                className="text-on-surface-variant hover:text-primary transition-colors font-body text-[0.875rem]"
                href="#"
              >
                Case Studies
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-on-surface mb-2 font-headline">İletişim</h4>
          <p className="text-on-surface-variant font-body text-[0.875rem]">
            support@tahsilora.com
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer group">
              <Globe className="text-on-surface-variant group-hover:text-primary w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer group">
              <Mail className="text-on-surface-variant group-hover:text-primary w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
