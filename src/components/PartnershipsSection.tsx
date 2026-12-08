import { Handshake, Check, ArrowUpLeft } from 'lucide-react';
import { PARTNERSHIPS, EXPECTED_IMPACT } from '../data/profileData';

interface PartnershipsSectionProps {
  onSelectRegister: (type: 'interested' | 'initiative_owner') => void;
}

export function PartnershipsSection({ onSelectRegister }: PartnershipsSectionProps) {
  return (
    <>
      {/* Page 15: فرص الشراكة */}
      <section
        id="partnerships"
        className="relative bg-[#FAF4EA] text-[#231015] py-20 sm:py-28 border-t border-[#E8DCC8] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 text-[#6D1B30] text-sm font-semibold mb-3">
                <span className="section-diamond bg-[#6D1B30]" />
                <span>التعاون والاستثمار الثقافي</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#231015]">
                فرص الشراكة
              </h2>
              <p className="text-base sm:text-lg text-[#4E343B] mt-4 leading-8">
                نؤمن بأن بناء مستقبل ثقافي مستدام يتطلب تضافر الجهود. يدعو البيت الثقافي السوري
                الشركاء والمستثمرين للانضمام إلينا في رحلتنا الطموحة عبر أنواع مختلفة من الشراكات:
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectRegister('interested')}
              className="inline-flex items-center gap-2 rounded-full bg-[#4A0D1C] hover:bg-[#6D1B30] text-[#FCF8F2] px-6 py-3 text-sm font-semibold transition-colors self-start lg:self-auto cursor-pointer"
            >
              <Handshake className="w-4 h-4" />
              <span>استفسر عن الشراكات</span>
              <ArrowUpLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop structured table */}
          <div className="hidden md:block rounded-3xl overflow-hidden border border-[#1C6B63]/25 bg-white shadow-sm">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-[#1C6B63] text-[#FCF8F2]">
                  <th className="py-5 px-6 font-editorial text-xl font-bold w-1/5">نوع الشراكة</th>
                  <th className="py-5 px-6 font-editorial text-xl font-bold w-2/5">الوصف</th>
                  <th className="py-5 px-6 font-editorial text-xl font-bold w-2/5">
                    القيمة المضافة للشريك
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DCC8]">
                {PARTNERSHIPS.map((item) => (
                  <tr key={item.type} className="hover:bg-[#FCF8F2]/80 transition-colors">
                    <td className="py-6 px-6 align-top">
                      <span className="font-editorial text-xl font-bold text-[#380915]">
                        {item.type}
                      </span>
                    </td>
                    <td className="py-6 px-6 align-top text-base text-[#3D1C24] leading-8">
                      {item.description}
                    </td>
                    <td className="py-6 px-6 align-top text-base text-[#234B46] leading-8">
                      {item.addedValue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-5">
            {PARTNERSHIPS.map((item) => (
              <div
                key={item.type}
                className="rounded-2xl bg-white border border-[#1C6B63]/25 p-6 shadow-xs space-y-4"
              >
                <h3 className="font-editorial text-2xl font-bold text-[#380915] border-b border-[#E8DCC8] pb-3">
                  {item.type}
                </h3>
                <div>
                  <span className="text-xs font-bold text-[#6D1B30] block mb-1">الوصف</span>
                  <p className="text-sm text-[#3D1C24] leading-7">{item.description}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1C6B63] block mb-1">
                    القيمة المضافة للشريك
                  </span>
                  <p className="text-sm text-[#234B46] leading-7">{item.addedValue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 16: الأثر المتوقع */}
      <section className="relative bg-[#FCF8F2] text-[#231015] py-20 sm:py-24 overflow-hidden">
        <div
          className="absolute inset-x-0 bottom-0 h-44 pattern-rosette-light pointer-events-none"
          style={{ maskImage: 'linear-gradient(to top, black 25%, transparent 100%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2.5 text-[#6D1B30] text-sm font-semibold mb-3">
              <span className="section-diamond bg-[#6D1B30]" />
              <span>نحو أثر مستدام</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#231015]">
              الأثر المتوقع
            </h2>
            <p className="text-base sm:text-lg text-[#4E343B] mt-3">
              من خلال شراكاتنا وبرامجنا، نسعى إلى:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXPECTED_IMPACT.map((impact) => (
              <div
                key={impact}
                className="flex items-start gap-3.5 rounded-2xl bg-white/90 border border-[#E6D9C6] p-6 shadow-xs"
              >
                <span className="w-7 h-7 rounded-full bg-[#1C6B63]/12 text-[#1C6B63] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </span>
                <p className="text-base font-medium text-[#380915] leading-8">{impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
