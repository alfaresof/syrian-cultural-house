import { Mail, Phone, Globe, Share2 } from 'lucide-react';
import { BrandLogo } from './BrandMark';
import { SITE_INFO } from '../data/profileData';

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-[#26050E] text-[#FCF8F2] pt-20 pb-12 overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 pattern-rosette-dark pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Institutional Co-Branding Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-14 border-b border-[#FCF8F2]/12">
          <div className="flex flex-col items-center md:items-start text-center md:text-right">
            <BrandLogo variant="light" size="md" />
            <p className="font-editorial text-lg text-[#E8DCC8]/85 mt-3">{SITE_INFO.tagline}</p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <img
              src="/images/moc-logo-footer.svg"
              alt="شعار وزارة الثقافة السورية"
              className="h-12 w-auto object-contain opacity-95"
            />
            <span className="text-xs text-[#E8DCC8]/70">شراكة رسمية مع وزارة الثقافة السورية</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 py-12">
          <a
            href={`mailto:${SITE_INFO.email}`}
            className="flex items-center gap-4 rounded-xl bg-[#FCF8F2]/4 hover:bg-[#FCF8F2]/8 border border-[#FCF8F2]/10 p-5 transition-colors"
          >
            <Mail className="w-5 h-5 text-[#D7B478] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#E8DCC8]/65 mb-0.5">البريد الإلكتروني</div>
              <div dir="ltr" className="text-sm font-medium text-[#FCF8F2] truncate text-right">
                {SITE_INFO.email}
              </div>
            </div>
          </a>

          <a
            href={`tel:${SITE_INFO.phone}`}
            className="flex items-center gap-4 rounded-xl bg-[#FCF8F2]/4 hover:bg-[#FCF8F2]/8 border border-[#FCF8F2]/10 p-5 transition-colors"
          >
            <Phone className="w-5 h-5 text-[#D7B478] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#E8DCC8]/65 mb-0.5">الهاتف</div>
              <div dir="ltr" className="text-sm font-medium text-[#FCF8F2] text-right">
                {SITE_INFO.phone}
              </div>
            </div>
          </a>

          <a
            href="https://culture-sy.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-xl bg-[#FCF8F2]/4 hover:bg-[#FCF8F2]/8 border border-[#FCF8F2]/10 p-5 transition-colors"
          >
            <Globe className="w-5 h-5 text-[#7DA8A0] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#E8DCC8]/65 mb-0.5">الموقع الإلكتروني</div>
              <div dir="ltr" className="text-sm font-medium text-[#FCF8F2] text-right">
                {SITE_INFO.websiteLabel}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-4 rounded-xl bg-[#FCF8F2]/4 border border-[#FCF8F2]/10 p-5">
            <Share2 className="w-5 h-5 text-[#7DA8A0] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#E8DCC8]/65 mb-1">منصات التواصل</div>
              <div dir="ltr" className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                {SITE_INFO.socials.map((s, i) => (
                  <span key={s.label} className="inline-flex items-center gap-2">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#FCF8F2] hover:text-[#D7B478] transition-colors"
                    >
                      {s.label}
                    </a>
                    {i < SITE_INFO.socials.length - 1 && (
                      <span className="text-[#FCF8F2]/30">|</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#FCF8F2]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#E8DCC8]/60">
          <p>© {new Date().getFullYear()} البيت الثقافي السوري. جميع الحقوق محفوظة.</p>
          <p>مؤسسة ثقافية مستقلة</p>
        </div>
      </div>
    </footer>
  );
}
