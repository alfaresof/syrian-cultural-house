import { useState } from 'react';
import { Layers, Sprout, Sparkles } from 'lucide-react';
import { ACTIVE_PROJECTS, GROWTH_PROJECTS } from '../data/profileData';

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<'active' | 'growth'>('active');

  return (
    <section
      id="projects"
      className="relative bg-[#FCF8F2] text-[#231015] py-20 sm:py-28 border-t border-[#E8DCC8] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[#6D1B30] text-sm font-semibold mb-3">
              <span className="section-diamond bg-[#6D1B30]" />
              <span>المحفظة الثقافية</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#231015]">
              مشاريع البيت الثقافي السوري
            </h2>
            <p className="text-base sm:text-lg text-[#4E343B] mt-4 leading-8">
              منظومة متكاملة من المشاريع القائمة التي تُحدث أثراً مباشراً اليوم، ومشاريع النمو
              والتوسع التي ترسم مستقبل العمل الثقافي السوري.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="تصنيف المشاريع"
            className="inline-flex p-1.5 rounded-full bg-[#EFE5D5] border border-[#E2D3BC] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'active'}
              onClick={() => setActiveTab('active')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'active'
                  ? 'bg-[#4A0D1C] text-[#FCF8F2] shadow-sm'
                  : 'text-[#4A1220] hover:text-[#231015]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>مشاريعنا القائمة ({ACTIVE_PROJECTS.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'growth'}
              onClick={() => setActiveTab('growth')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'growth'
                  ? 'bg-[#1C6B63] text-[#FCF8F2] shadow-sm'
                  : 'text-[#1C4D48] hover:text-[#153B37]'
              }`}
            >
              <Sprout className="w-4 h-4" />
              <span>مشاريع النمو والتوسع ({GROWTH_PROJECTS.length})</span>
            </button>
          </div>
        </div>

        {activeTab === 'active' ? (
          <div className="grid lg:grid-cols-3 gap-7">
            {ACTIVE_PROJECTS.map((project) => (
              <article
                key={project.number}
                className="flex flex-col rounded-3xl bg-white border border-[#E6D9C6] p-7 sm:p-8 shadow-xs hover:shadow-lg hover:border-[#6D1B30]/35 transition-all"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D1B30]/10 text-[#6D1B30] text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{project.badge}</span>
                  </span>
                  <span className="font-mono text-sm font-bold text-[#1C6B63]">
                    {project.number}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#380915] mb-6">
                  {project.title}
                </h3>

                <div className="space-y-5 flex-1">
                  <div>
                    <div className="inline-block px-3 py-1 rounded-md bg-gradient-to-l from-[#1C6B63]/20 to-transparent border-r-2 border-[#1C6B63] text-xs font-bold text-[#1C6B63] mb-2.5">
                      الوصف
                    </div>
                    <p className="text-sm sm:text-base text-[#3D1C24] leading-8">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F0E6D7]">
                    <div className="inline-block px-3 py-1 rounded-md bg-gradient-to-l from-[#6D1B30]/16 to-transparent border-r-2 border-[#6D1B30] text-xs font-bold text-[#6D1B30] mb-2.5">
                      أثره
                    </div>
                    <p className="text-sm sm:text-base text-[#4A2B33] leading-8">
                      {project.impact}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GROWTH_PROJECTS.map((project) => (
              <article
                key={project.number}
                className="rounded-2xl bg-white border border-[#E6D9C6] p-7 hover:border-[#1C6B63]/45 hover:shadow-md transition-all flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#6D1B30]/20">
                  <h3 className="font-editorial text-xl font-bold text-[#231015] leading-snug">
                    {project.title}{' '}
                    {project.subtitle && (
                      <span className="text-[#1C6B63]">{project.subtitle}</span>
                    )}
                  </h3>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[#1C6B63]/10 text-[#1C6B63] font-mono text-xs font-bold flex items-center justify-center">
                    {project.number}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#4A2530] leading-8 flex-1">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
