import { useState, useEffect, useCallback } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_INFO } from '../data/profileData';

const HERO_GALLERY = [
  { src: '/images/gallery/01-umayyad-dome.jpg', alt: 'الجامع الأموي في دمشق' },
  { src: '/images/gallery/02-umayyad-skyline.jpg', alt: 'أفق دمشق والجامع الأموي' },
  { src: '/images/gallery/03-damascene-hall.jpg', alt: 'قاعة دمشقية تراثية' },
  { src: '/images/gallery/04-ablaq-minaret.jpg', alt: 'مئذنة دمشقية بحجر الأبلق' },
  { src: '/images/gallery/05-damascus-citadel.jpg', alt: 'أسوار قلعة دمشق' },
  { src: '/images/gallery/06-stone-vault.jpg', alt: 'أقبية حجرية تاريخية في سوريا' },
];

interface HeroSectionProps {
  onSelectRegister: (type: 'interested' | 'initiative_owner') => void;
}

export function HeroSection({ onSelectRegister }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const advance = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_GALLERY.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(advance, 3500);
    return () => window.clearInterval(timer);
  }, [paused, advance]);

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

          {/* Stacked Auto-Cycling Photo Card Deck (Zero text on cards) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div
              className="relative w-full max-w-[460px] sm:max-w-[500px] h-[490px] sm:h-[580px] lg:h-[630px] select-none"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {HERO_GALLERY.map((photo, index) => {
                const count = HERO_GALLERY.length;
                const pos = (index - activeIndex + count) % count;

                let style: React.CSSProperties;
                let interactive = false;

                if (pos === 0) {
                  interactive = true;
                  style = {
                    transform: 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1)',
                    opacity: 1,
                    zIndex: 40,
                    filter: 'brightness(1)',
                  };
                } else if (pos === 1) {
                  style = {
                    transform: 'translate3d(-26px, 14px, 0px) rotate(-4deg) scale(0.95)',
                    opacity: 0.92,
                    zIndex: 30,
                    filter: 'brightness(0.84)',
                  };
                } else if (pos === 2) {
                  style = {
                    transform: 'translate3d(24px, 24px, 0px) rotate(3.5deg) scale(0.9)',
                    opacity: 0.78,
                    zIndex: 20,
                    filter: 'brightness(0.68)',
                  };
                } else if (pos === count - 1) {
                  style = {
                    transform: 'translate3d(36px, -18px, 0px) rotate(6deg) scale(0.92)',
                    opacity: 0,
                    zIndex: 10,
                    filter: 'brightness(0.75)',
                  };
                } else {
                  style = {
                    transform: 'translate3d(0px, 32px, 0px) rotate(0deg) scale(0.84)',
                    opacity: 0,
                    zIndex: 5,
                    filter: 'brightness(0.6)',
                  };
                }

                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={interactive ? advance : undefined}
                    tabIndex={interactive ? 0 : -1}
                    aria-label={photo.alt}
                    style={{
                      ...style,
                      transition:
                        'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease, filter 600ms ease',
                    }}
                    className={`absolute inset-0 w-full h-full rounded-[1.85rem] overflow-hidden border border-[#FCF8F2]/16 shadow-2xl shadow-black/55 bg-[#1F040A] p-0 ${
                      interactive ? 'cursor-pointer' : 'pointer-events-none'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading={pos <= 2 ? 'eager' : 'lazy'}
                      draggable={false}
                      className="w-full h-full object-cover object-center"
                    />
                  </button>
                );
              })}
            </div>

            {/* Minimal geometric progress indicators (no text) */}
            <div className="flex items-center gap-2 mt-7" role="tablist" aria-label="معرض الصور">
              {HERO_GALLERY.map((photo, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={photo.alt}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-8 bg-[#FCF8F2]'
                        : 'w-2 bg-[#FCF8F2]/30 hover:bg-[#FCF8F2]/55'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
