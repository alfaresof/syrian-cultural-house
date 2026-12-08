import { ISHRAQA_TEXT, ABOUT_TEXT, VISION_TEXT, MISSION_TEXT, VALUES } from '../data/profileData';

export function IdentitySection() {
  return (
    <>
      {/* Pages 2 & 3: إشراقة أولى & من نحن؟ (Warm Parchment Cream + Rosette Band) */}
      <section
        id="ishraqa"
        className="relative bg-[#FCF8F2] text-[#231015] py-20 sm:py-28 overflow-hidden"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-56 pattern-rosette-light pointer-events-none"
          style={{ maskImage: 'linear-gradient(to top, black 25%, transparent 100%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          {/* إشراقة أولى */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2.5 text-[#6D1B30] font-semibold text-sm mb-3">
                <span className="section-diamond bg-[#6D1B30]" />
                <span>إشراقة أولى</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#231015] leading-snug">
                إشراقة نحو استدامة ثقافية فاعلة
              </h2>
              <div className="w-20 h-[2px] bg-[#6D1B30] mt-5" />
            </div>

            <div className="lg:col-span-8">
              <p className="text-lg sm:text-xl leading-10 text-[#4A1220] font-normal">
                {ISHRAQA_TEXT}
              </p>
            </div>
          </div>

          <div className="h-px bg-gradient-to-l from-[#6D1B30]/20 via-[#5E8B82]/30 to-transparent" />

          {/* من نحن؟ */}
          <div id="about" className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-24">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2.5 text-[#1C6B63] font-semibold text-sm mb-3">
                <span className="section-diamond bg-[#1C6B63]" />
                <span>الهوية المؤسسية</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#231015] leading-snug">
                من نحن؟
              </h2>
              <div className="w-20 h-[2px] bg-[#1C6B63] mt-5" />
            </div>

            <div className="lg:col-span-8">
              <p className="text-lg sm:text-xl leading-10 text-[#3B1822] font-normal">
                {ABOUT_TEXT}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 4: رؤيتنا ورسالتنا (Velvet Maroon + Official Heritage Circle Artwork) */}
      <section className="relative bg-[#2A040E] text-[#FCF8F2] py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="relative w-full max-w-md mx-auto mb-8">
              <img
                src="/images/heritage-circle.jpg"
                alt="رموز الثقافة والفنون السورية — المخطوطات والعود والخط والنحاس والتطريز"
                className="w-full h-64 sm:h-72 object-cover object-top rounded-3xl mix-blend-lighten"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* رؤيتنا */}
            <div className="relative rounded-2xl p-8 sm:p-10 bg-gradient-to-b from-[#6D1B30]/55 to-[#380915]/40 border border-[#FCF8F2]/12 shadow-xl">
              <div className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-[#D7B478] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#D7B478]" />
                <span>الأفق الاستراتيجي</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FCF8F2] mb-5">
                رؤيتنا
              </h2>
              <p className="text-lg sm:text-xl leading-9 text-[#FCF8F2]/90 font-light">
                {VISION_TEXT}
              </p>
            </div>

            {/* رسالتنا */}
            <div className="relative rounded-2xl p-8 sm:p-10 bg-gradient-to-b from-[#6D1B30]/55 to-[#380915]/40 border border-[#FCF8F2]/12 shadow-xl">
              <div className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-[#7DA8A0] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#7DA8A0]" />
                <span>جوهر العمل</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FCF8F2] mb-5">
                رسالتنا
              </h2>
              <p className="text-lg sm:text-xl leading-9 text-[#FCF8F2]/90 font-light">
                {MISSION_TEXT}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 5: قيمنا (Deep Maroon + Official Weaver Loom Artwork) */}
      <section className="relative bg-[#2E050E] text-[#FCF8F2] pt-6 pb-24 sm:pb-32 border-t border-[#FCF8F2]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col items-center text-center mb-12">
            <img
              src="/images/weaving-values.jpg"
              alt="قيمنا — النسيج السوري التقليدي"
              className="w-full max-w-md h-64 sm:h-72 object-cover object-top rounded-3xl mix-blend-lighten mb-2"
            />
            <span className="sr-only">قيمنا</span>
            <p className="text-sm text-[#E8DCC8]/75 max-w-xl">
              خمس قيم أصيلة تنسج هوية البيت الثقافي السوري وتوجّه جميع برامجه ومبادراته
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {VALUES.map((value, idx) => (
              <div
                key={value.title}
                className={`rounded-2xl p-7 bg-gradient-to-l from-[#6D1B30]/45 to-[#3A0A17]/60 border border-[#FCF8F2]/12 hover:border-[#D7B478]/40 transition-all ${
                  idx >= 3 ? 'lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-editorial text-2xl font-bold text-[#FCF8F2]">
                    {value.title}
                  </h3>
                  <span className="text-xs font-mono text-[#D7B478]/80">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-base leading-8 text-[#FCF8F2]/82 font-light">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
