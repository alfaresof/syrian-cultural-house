import { Check } from 'lucide-react';
import { ACHIEVEMENT_METRICS, INITIAL_INDICATORS } from '../data/profileData';

export function MilestonesSection() {
  return (
    <>
      {/* Official Partnership & Milestones Monograph */}
      <section
        id="milestones"
        className="relative bg-[#0D0306] text-[#FCF8F2] py-24 sm:py-32 overflow-hidden scroll-mt-20"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="/images/damascene-brass.jpg"
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-full max-w-2xl h-auto opacity-80 object-contain object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0D0306] via-[#0D0306]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          {/* Official Ministry of Culture Partnership Lockup */}
          <div className="max-w-3xl mb-16 space-y-6">
            <img
              src="/images/moc-logo-footer.svg"
              alt="شعار وزارة الثقافة السورية"
              className="h-14 sm:h-16 w-auto object-contain"
            />
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#FCF8F2] leading-tight">
              شراكة رسمية مع وزارة الثقافة
            </h2>
            <p className="text-base sm:text-lg text-[#E8DCC8]/78 leading-8 max-w-2xl">
              محطات العام الأول بالأرقام والتفاعل المؤسسي والمجتمعي داخل سوريا وخارجها.
            </p>
          </div>

          {/* Architectural Hairline Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 border-t border-r border-[#FCF8F2]/14 max-w-5xl bg-[#0D0306]/55 backdrop-blur-xs">
            {ACHIEVEMENT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-6 sm:p-9 border-b border-l border-[#FCF8F2]/14"
              >
                <div className="font-editorial text-4xl sm:text-5xl font-bold text-[#FCF8F2] tracking-tight">
                  {metric.value}
                </div>
                <p className="text-sm sm:text-base text-[#E8DCC8]/85 mt-3 leading-7">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initial Indicators Editorial Ledger */}
      <section className="bg-[#FCF8F2] text-[#211014] py-20 sm:py-24 border-b border-[#E5DAC8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#211014]">
                المؤشرات الأولية
              </h2>
              <div className="w-16 h-px bg-[#6D1B30] mt-5 mb-5" />
              <p className="text-base text-[#52373E] leading-8">
                نتائج ملموسة تحققت منذ الإطلاق الرسمي، وتؤسس لمرحلة التوسع والشراكات الدولية.
              </p>
            </div>

            <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-6">
              {INITIAL_INDICATORS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 pb-5 border-b border-[#E8DCC8]"
                >
                  <Check className="w-4 h-4 text-[#1C6B63] shrink-0 mt-2" />
                  <span className="text-base text-[#320713] leading-8">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
