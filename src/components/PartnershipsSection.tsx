import { ArrowUpLeft } from 'lucide-react';
import { PARTNERSHIPS } from '../data/profileData';

interface PartnershipsSectionProps {
  onSelectPartnership: (partnershipType: string) => void;
}

export function PartnershipsSection({ onSelectPartnership }: PartnershipsSectionProps) {
  return (
    <section
      id="partnerships"
      className="bg-[#F5EFE4] text-[#211014] py-24 sm:py-32 border-t border-[#E5DAC8] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#211014]">
              فرص الشراكة
            </h2>
            <p className="text-base sm:text-lg text-[#4F353C] mt-4 leading-8">
              ندعو الشركاء والمستثمرين إلى بناء مستقبل ثقافي مستدام عبر خمسة مسارات شراكة واضحة
              الأثر.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectPartnership('الشراكة الاستراتيجية')}
            className="inline-flex items-center gap-2 rounded-full bg-[#320713] hover:bg-[#5A1224] text-[#FCF8F2] px-6 py-3 text-sm font-semibold transition-colors self-start lg:self-auto cursor-pointer"
          >
            <span>تواصل للشراكة</span>
            <ArrowUpLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Desktop Ministry-Style Matrix */}
        <div className="hidden md:block rounded-2xl overflow-hidden border border-[#DFD2BE] bg-white">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-[#1C6B63] text-[#FCF8F2]">
                <th className="py-5 px-6 font-editorial text-xl font-bold w-1/5">نوع الشراكة</th>
                <th className="py-5 px-6 font-editorial text-xl font-bold w-[36%]">الوصف</th>
                <th className="py-5 px-6 font-editorial text-xl font-bold w-[34%]">
                  القيمة المضافة للشريك
                </th>
                <th className="py-5 px-4 w-[10%]" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBE0CE]">
              {PARTNERSHIPS.map((item) => (
                <tr key={item.type} className="hover:bg-[#FCF8F2] transition-colors">
                  <td className="py-6 px-6 align-top">
                    <span className="font-editorial text-xl font-bold text-[#320713]">
                      {item.type}
                    </span>
                  </td>
                  <td className="py-6 px-6 align-top text-sm sm:text-base text-[#3D1C24] leading-8">
                    {item.description}
                  </td>
                  <td className="py-6 px-6 align-top text-sm sm:text-base text-[#234B46] leading-8">
                    {item.addedValue}
                  </td>
                  <td className="py-6 px-4 align-top text-left">
                    <button
                      type="button"
                      onClick={() => onSelectPartnership(item.type)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D1B30] hover:text-[#320713] whitespace-nowrap cursor-pointer"
                    >
                      <span>تواصل</span>
                      <ArrowUpLeft className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-5">
          {PARTNERSHIPS.map((item) => (
            <div
              key={item.type}
              className="rounded-2xl bg-white border border-[#DFD2BE] p-6 space-y-4"
            >
              <h3 className="font-editorial text-2xl font-bold text-[#320713] border-b border-[#EFE5D5] pb-3">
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
              <button
                type="button"
                onClick={() => onSelectPartnership(item.type)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D1B30] pt-2 cursor-pointer"
              >
                <span>تواصل للشراكة</span>
                <ArrowUpLeft className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
