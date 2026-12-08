import { ArrowUpLeft, Sparkles, Compass } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO } from '../data/profileData';

interface HeroSectionProps {
  onSelectRegister: (type: 'interested' | 'initiative_owner') => void;
}

export function HeroSection({ onSelectRegister }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] bg-[#380915] text-[#FCF8F2] overflow-hidden flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Subtle geometric rosette pattern & warm atmospheric gradients */}
      <div className="absolute inset-0 pattern-rosette-dark pointer-events-none" />
      <div
        className="absolute -top-32 right-0 w-[620px] h-[620px] rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #872640 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1C6B63 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FCF8F2]/20 bg-[#FCF8F2]/6 px-4 py-1.5 text-xs sm:text-sm text-[#E8DCC8] mb-7">
              <span className="w-2 h-2 rounded-full bg-[#5E8B82]" />
              <span>مؤسسة ثقافية مستقلة · شراكة رسمية مع وزارة الثقافة</span>
            </div>

            <div className="flex items-center gap-4 mb-5">
              <BrandMark variant="cream" className="w-14 h-14 sm:w-16 sm:h-16 shrink-0" />
              <div>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] text-[#FCF8F2]">
                  {SITE_INFO.nameAr}
                </h1>
                <p
                  dir="ltr"
                  className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D7B478] mt-1 font-sans text-right"
                >
                  {SITE_INFO.nameEn}
                </p>
              </div>
            </div>

            <p className="font-editorial text-2xl sm:text-3xl text-[#F2E5CF] leading-relaxed mt-2 mb-6">
              {SITE_INFO.tagline}
            </p>

            <p className="text-base sm:text-lg text-[#FCF8F2]/80 leading-8 max-w-2xl mb-9 font-light">
              ننطلق من إيمانٍ راسخ بدور الثقافة في تشكيل الوعي وتعزيز الهوية وبناء جسور التواصل
              الحضاري؛ نحتضن المبادرات الإبداعية السورية ونحولها إلى مشاريع مستدامة تعزّز حضور
              الثقافة السورية محلياً ودولياً.
            </p>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onSelectRegister('initiative_owner')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FCF8F2] text-[#380915] hover:bg-[#F3E7D3] px-7 py-3.5 text-sm sm:text-base font-semibold transition-all shadow-lg shadow-black/25 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#6D1B30]" />
                <span>قدّم مبادرتك الثقافية</span>
                <ArrowUpLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectRegister('interested')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 rounded-full border border-[#FCF8F2]/30 bg-[#FCF8F2]/8 hover:bg-[#FCF8F2]/16 text-[#FCF8F2] px-7 py-3.5 text-sm sm:text-base font-medium transition-all cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#7DA8A0]" />
                <span>سجّل كمهتم بالمبادرات</span>
              </button>
            </div>

            {/* Key institutional proof strip */}
            <div className="mt-11 pt-7 border-t border-[#FCF8F2]/12 grid grid-cols-3 gap-6 w-full max-w-xl">
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#FCF8F2]">
                  +20
                </div>
                <div className="text-xs sm:text-sm text-[#E8DCC8]/75 mt-1">
                  مبادرة لاحتضانها
                </div>
              </div>
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#FCF8F2]">
                  +10,000
                </div>
                <div className="text-xs sm:text-sm text-[#E8DCC8]/75 mt-1">
                  زائر ومشارك
                </div>
              </div>
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#FCF8F2]">
                  +200K
                </div>
                <div className="text-xs sm:text-sm text-[#E8DCC8]/75 mt-1">
                  وصول رقمي
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Umayyad Mosque Showcase Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer architectural brass hairline frame */}
              <div className="absolute -inset-3 rounded-[2rem] border border-[#D7B478]/25 pointer-events-none" />
              <div className="absolute -bottom-5 -right-5 w-28 h-28 rounded-3xl bg-[#1C6B63]/25 blur-2xl pointer-events-none" />

              <div className="relative rounded-[1.75rem] overflow-hidden shadow-2xl shadow-black/50 border border-[#FCF8F2]/15 bg-[#23050C]">
                <img
                  src="/images/umayyad-mosque.jpg"
                  alt="الجامع الأموي في دمشق — رمز الأصالة والعمارة السورية"
                  className="w-full h-[430px] sm:h-[520px] lg:h-[560px] object-cover object-center"
                />
                {/* Subtle bottom gradient solely for architectural caption readability */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#23050C]/90 via-[#23050C]/40 to-transparent" />
                <div className="absolute bottom-5 inset-x-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs tracking-wider text-[#D7B478] font-medium">
                      أصالة تمتد عبر التاريخ
                    </p>
                    <p className="font-editorial text-lg text-[#FCF8F2] mt-0.5">
                      الجامع الأموي · دمشق
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#FCF8F2]/12 backdrop-blur-md border border-[#FCF8F2]/20 flex items-center justify-center">
                    <BrandMark variant="cream" className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
