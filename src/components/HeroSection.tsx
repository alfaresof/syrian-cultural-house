import { ArrowUpLeft } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO } from '../data/profileData';

interface HeroSectionProps {
  onSelectRegister: (type: 'interested' | 'initiative_owner') => void;
}

export function HeroSection({ onSelectRegister }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[94dvh] bg-[#320713] text-[#FCF8F2] overflow-hidden flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="absolute inset-0 pattern-rosette-dark pointer-events-none" />
      <div
        className="absolute -top-40 right-0 w-[640px] h-[640px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7E223A 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Institutional Partnership Lockup with Official Syrian Ministry of Culture Logo */}
            <div className="flex flex-wrap items-center gap-4 pb-6 mb-8 border-b border-[#FCF8F2]/14 w-full max-w-lg">
              <img
                src="/images/moc-logo-footer.svg"
                alt="شعار وزارة الثقافة السورية"
                className="h-10 sm:h-11 w-auto object-contain opacity-95"
              />
              <span className="h-7 w-px bg-[#FCF8F2]/20 hidden sm:inline-block" />
              <span className="text-xs sm:text-sm text-[#E8DCC8]/90 font-medium leading-6">
                بشراكة رسمية مع وزارة الثقافة السورية
              </span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <BrandMark variant="cream" className="w-13 h-13 sm:w-15 sm:h-15 shrink-0" />
              <div>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.12] text-[#FCF8F2]">
                  {SITE_INFO.nameAr}
                </h1>
                <p
                  dir="ltr"
                  className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#D7B478] mt-1 font-sans text-right"
                >
                  {SITE_INFO.nameEn}
                </p>
              </div>
            </div>

            <p className="font-editorial text-2xl sm:text-3xl text-[#F2E5CF] leading-snug mt-3 mb-5">
              {SITE_INFO.tagline}
            </p>

            <p className="text-base sm:text-lg text-[#FCF8F2]/80 leading-8 max-w-xl mb-9 font-light">
              مؤسسة ثقافية مستقلة تحتضن المبادرات الإبداعية السورية وتطوّرها إلى مشاريع مستدامة
              تعزّز الهوية وتدعم الاقتصاد الإبداعي داخل سوريا وخارجها.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onSelectRegister('initiative_owner')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#FCF8F2] text-[#320713] hover:bg-[#F1E6D2] px-7 py-3.5 text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <span>قدّم مبادرتك</span>
                <ArrowUpLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectRegister('interested')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full border border-[#FCF8F2]/30 hover:bg-[#FCF8F2]/10 text-[#FCF8F2] px-7 py-3.5 text-sm sm:text-base font-medium transition-colors cursor-pointer"
              >
                <span>سجّل اهتمامك</span>
              </button>
            </div>

            <div className="mt-12 pt-7 border-t border-[#FCF8F2]/12 grid grid-cols-3 gap-6 w-full max-w-lg">
              <div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold text-[#FCF8F2]">
                  +٢٠
                </div>
                <div className="text-xs sm:text-sm text-[#E8DCC8]/75 mt-1">مبادرة للاحتضان</div>
              </div>
              <div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold text-[#FCF8F2]">
                  +١٠٬٠٠٠
                </div>
                <div className="text-xs sm:text-sm text-[#E8DCC8]/75 mt-1">زائر ومشارك</div>
              </div>
              <div>
                <div className="font-editorial text-3xl sm:text-4xl font-bold text-[#FCF8F2]">
                  +٢٠٠ ألف
                </div>
                <div className="text-xs sm:text-sm text-[#E8DCC8]/75 mt-1">وصول رقمي</div>
              </div>
            </div>
          </div>

          {/* Enlarged Architectural Umayyad Mosque Showcase Plate */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] border border-[#D7B478]/20 pointer-events-none" />
              <figure className="relative rounded-[1.75rem] overflow-hidden shadow-2xl shadow-black/50 border border-[#FCF8F2]/14 bg-[#1F040A]">
                <img
                  src="/images/umayyad-mosque.jpg"
                  alt="قبة الجامع الأموي في دمشق"
                  className="w-full h-[480px] sm:h-[580px] lg:h-[650px] object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1F040A]/90 via-[#1F040A]/35 to-transparent" />
                <figcaption className="absolute bottom-6 inset-x-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-editorial text-xl sm:text-2xl text-[#FCF8F2]">
                      الجامع الأموي، دمشق
                    </p>
                    <p className="text-xs sm:text-sm text-[#E8DCC8]/80 mt-0.5">
                      أصالة معمارية تمتد عبر التاريخ
                    </p>
                  </div>
                  <BrandMark variant="cream" className="w-6 h-6 opacity-85 shrink-0" />
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
