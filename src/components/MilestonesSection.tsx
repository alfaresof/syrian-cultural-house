import { CheckCircle2, Award } from 'lucide-react';
import { ACHIEVEMENT_METRICS, INITIAL_INDICATORS, WORK_FRAMEWORKS } from '../data/profileData';

export function MilestonesSection() {
  return (
    <>
      {/* Page 6: المحطات الرئيسة والإنجازات (Obsidian Dark + Damascene Brass Artwork) */}
      <section
        id="milestones"
        className="relative bg-[#0B0204] text-[#FCF8F2] py-24 sm:py-32 overflow-hidden scroll-mt-20"
      >
        {/* Damascene brass vessels artwork anchored bottom-left (RTL end) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/damascene-brass.jpg"
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-full max-w-2xl h-auto opacity-85 object-contain object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0B0204] via-[#0B0204]/75 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2.5 text-[#D7B478] text-sm font-semibold mb-4">
              <span className="section-diamond bg-[#872640]" />
              <span>المحطات الرئيسة والإنجازات</span>
            </div>

            <div className="inline-flex items-center gap-3 rounded-2xl border border-[#D7B478]/30 bg-[#4A0D1C]/50 px-5 py-3.5 mb-6">
              <Award className="w-6 h-6 text-[#D7B478] shrink-0" />
              <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#FCF8F2]">
                شراكة رسمية مع وزارة الثقافة
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#E8DCC8]/75 leading-8">
              انطلاقة مؤسسية راسخة تُترجم بالأرقام والتفاعل المجتمعي والثقافي داخل سوريا وخارجها.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl">
            {ACHIEVEMENT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl p-6 sm:p-7 bg-gradient-to-l from-[#5A1224]/75 to-[#1E050B]/90 border border-[#FCF8F2]/12 backdrop-blur-sm hover:border-[#D7B478]/40 transition-all"
              >
                <div
                  dir="ltr"
                  className="font-editorial text-4xl sm:text-5xl font-bold text-[#FCF8F2] text-right tracking-tight"
                >
                  {metric.value}
                </div>
                <p className="text-sm sm:text-base text-[#E8DCC8]/90 mt-3 leading-7">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 7: المؤشرات الأولية (Parchment Cream) */}
      <section className="relative bg-[#FCF8F2] text-[#231015] py-20 sm:py-24 border-b border-[#E8DCC8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2.5 text-[#6D1B30] text-sm font-semibold mb-3">
                <span className="section-diamond bg-[#6D1B30]" />
                <span>المحطات الرئيسة والإنجازات</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#231015]">
                المؤشرات الأولية
              </h2>
              <div className="w-20 h-[2px] bg-[#6D1B30] mt-4" />
              <p className="text-sm sm:text-base text-[#5C3A42] leading-8 mt-5">
                نتائج ملموسة تحققت منذ الانطلاقة الأولى، وتؤسس لمرحلة أوسع من التوسع والاحتضان
                والشراكات الإقليمية والدولية.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="space-y-4">
                {INITIAL_INDICATORS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 rounded-2xl bg-white/80 border border-[#E8DCC8] p-5 shadow-xs hover:border-[#6D1B30]/35 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#1C6B63] shrink-0 mt-1" />
                    <span className="text-base sm:text-lg text-[#380915] leading-8">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Page 8: إطارات العمل الستة */}
      <section
        id="frameworks"
        className="relative bg-[#FAF4EA] text-[#231015] py-20 sm:py-28 overflow-hidden scroll-mt-20"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-48 pattern-rosette-light pointer-events-none"
          style={{ maskImage: 'linear-gradient(to top, black 20%, transparent 100%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2.5 text-[#1C6B63] text-sm font-semibold mb-3">
              <span className="section-diamond bg-[#1C6B63]" />
              <span>المنهجية المؤسسية</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#231015]">
              إطارات العمل
            </h2>
            <p className="text-base sm:text-lg text-[#4E343B] mt-4 leading-8">
              يعمل البيت الثقافي السوري ضمن ستة أطر رئيسة لتحقيق أهدافه الاستراتيجية:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORK_FRAMEWORKS.map((framework) => (
              <div
                key={framework.number}
                className="group rounded-2xl bg-white/90 border border-[#E5D7C3] p-7 shadow-xs hover:shadow-md hover:border-[#1C6B63]/45 transition-all"
              >
                <div className="inline-flex items-center justify-between w-full mb-5">
                  <div className="px-3.5 py-1.5 rounded-lg bg-gradient-to-l from-[#1C6B63]/18 to-[#5E8B82]/5 border-r-2 border-[#1C6B63]">
                    <h3 className="font-editorial text-xl font-bold text-[#380915]">
                      {framework.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#5E8B82]">
                    {framework.number}
                  </span>
                </div>
                <p className="text-base text-[#4A2530] leading-8">{framework.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
