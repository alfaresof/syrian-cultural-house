import { ISHRAQA_TEXT, ABOUT_TEXT, VISION_TEXT, MISSION_TEXT, VALUES } from '../data/profileData';

const ARABIC_NUMERALS = ['١', '٢', '٣', '٤', '٥'];

export function IdentitySection() {
  return (
    <>
      {/* Editorial Print Spread: إشراقة أولى & من نحن */}
      <section
        id="ishraqa"
        className="relative bg-[#FCF8F2] text-[#211014] py-24 sm:py-32 overflow-hidden"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-44 pattern-rosette-light pointer-events-none"
          style={{ maskImage: 'linear-gradient(to top, black 15%, transparent 100%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#211014] leading-tight">
                إشراقة أولى
              </h2>
              <div className="w-16 h-px bg-[#6D1B30] mt-5" />
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg sm:text-xl leading-10 text-[#3F1420] max-w-[65ch]">
                {ISHRAQA_TEXT}
              </p>
            </div>
          </div>

          <div className="h-px bg-[#E5DAC8]" />

          <div id="about" className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-28">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#211014] leading-tight">
                من نحن؟
              </h2>
              <div className="w-16 h-px bg-[#1C6B63] mt-5" />
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg sm:text-xl leading-10 text-[#341A21] max-w-[65ch]">
                {ABOUT_TEXT}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Spread: رؤيتنا ورسالتنا with Enlarged Cleaned Cultural Still-Life (No Oud) */}
      <section className="relative bg-[#2B040D] text-[#FCF8F2] py-24 sm:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Enlarged Artwork Plate */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden bg-[#2B040D] border border-[#FCF8F2]/10 p-4 sm:p-6">
                <img
                  src="/images/heritage-circle.jpg"
                  alt="مفردات الثقافة السورية: المخطوطات والخط العربي والنحاس والسينما والتطريز"
                  className="w-full h-auto max-h-[520px] object-contain mx-auto"
                />
              </div>
            </div>

            {/* Typographic Vision & Mission Blocks */}
            <div className="lg:col-span-6 space-y-12">
              <div className="pb-10 border-b border-[#FCF8F2]/14">
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#FCF8F2] mb-5">
                  رؤيتنا
                </h2>
                <p className="text-lg sm:text-xl leading-10 text-[#F2E5CF]/90 font-light max-w-[54ch]">
                  {VISION_TEXT}
                </p>
              </div>

              <div>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#FCF8F2] mb-5">
                  رسالتنا
                </h2>
                <p className="text-lg sm:text-xl leading-10 text-[#F2E5CF]/90 font-light max-w-[54ch]">
                  {MISSION_TEXT}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monumental Ministry-Style Typographic Index: قيمنا (No woman image) */}
      <section
        id="values"
        className="relative bg-[#F5EFE4] text-[#211014] py-24 sm:py-32 border-y border-[#E5DAC8] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#211014]">
                قيمنا
              </h2>
              <div className="w-16 h-px bg-[#6D1B30] mt-5 mb-6" />
              <p className="text-base text-[#4F353C] leading-8 max-w-sm">
                خمس قيم أصيلة توجّه برامج البيت الثقافي السوري وتضبط معايير عمله وشراكاته.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DFD2BE] border-t border-b border-[#DFD2BE]">
              {VALUES.map((value, idx) => (
                <div
                  key={value.title}
                  className="py-7 sm:py-8 grid sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-4">
                    <span className="font-editorial text-xl text-[#6D1B30]/70">
                      {ARABIC_NUMERALS[idx]}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#320713]">
                      {value.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-base sm:text-lg text-[#45242D] leading-8">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
