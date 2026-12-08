import { useState, useEffect } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { DEFAULT_PROJECTS, formatProjectLabel } from '../data/profileData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { ProjectRecord } from '../lib/types';

interface ProjectsSectionProps {
  onRegisterProjectInterest: (projectLabel: string) => void;
}

export function ProjectsSection({ onRegisterProjectInterest }: ProjectsSectionProps) {
  const [projects, setProjects] = useState<ProjectRecord[]>(DEFAULT_PROJECTS);
  const [activeTab, setActiveTab] = useState<'active' | 'growth'>('active');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let cancelled = false;

    supabase
      .from('projects')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })
      .then(({ data, error }) => {
        if (!cancelled && !error && data && data.length > 0) {
          setProjects(data as ProjectRecord[]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const activeProjects = projects.filter((p) => p.category === 'active');
  const growthProjects = projects.filter((p) => p.category === 'growth');

  return (
    <section
      id="projects"
      className="bg-[#FCF8F2] text-[#211014] py-24 sm:py-32 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-[#E5DAC8]">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#211014]">
              مشاريع البيت الثقافي
            </h2>
            <p className="text-base sm:text-lg text-[#4F353C] mt-4 leading-8">
              برامج قائمة تُحدث أثراً مباشراً اليوم، ومشاريع توسّع تبني بنية الثقافة السورية
              المستقبلية. اختر أي مشروع لتسجيل اهتمامك به.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصنيف المشاريع"
            className="inline-flex p-1 rounded-full bg-[#EFE5D5] border border-[#E2D3BC] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'active'}
              onClick={() => setActiveTab('active')}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'active'
                  ? 'bg-[#320713] text-[#FCF8F2]'
                  : 'text-[#4A1220] hover:text-[#211014]'
              }`}
            >
              المشاريع القائمة ({activeProjects.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'growth'}
              onClick={() => setActiveTab('growth')}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'growth'
                  ? 'bg-[#1C6B63] text-[#FCF8F2]'
                  : 'text-[#1C4D48] hover:text-[#153B37]'
              }`}
            >
              مشاريع النمو والتوسع ({growthProjects.length})
            </button>
          </div>
        </div>

        {activeTab === 'active' ? (
          <div className="grid lg:grid-cols-3 gap-8">
            {activeProjects.map((project) => {
              const label = formatProjectLabel(project);
              return (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-2xl bg-white border border-[#E5DAC8] p-8 transition-colors hover:border-[#6D1B30]/40"
                >
                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#320713] mb-6">
                      {project.title}{' '}
                      {project.subtitle && (
                        <span className="text-[#1C6B63]">{project.subtitle}</span>
                      )}
                    </h3>

                    <div className="space-y-5">
                      <div>
                        <div className="text-xs font-bold text-[#1C6B63] mb-2">الوصف</div>
                        <p className="text-sm sm:text-base text-[#3A1C24] leading-8">
                          {project.description}
                        </p>
                      </div>

                      {project.impact && (
                        <div className="pt-5 border-t border-[#F0E6D7]">
                          <div className="text-xs font-bold text-[#6D1B30] mb-2">الأثر</div>
                          <p className="text-sm sm:text-base text-[#4E3139] leading-8">
                            {project.impact}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-7 mt-7 border-t border-[#EFE5D5]">
                    <button
                      type="button"
                      onClick={() => onRegisterProjectInterest(label)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#320713] hover:bg-[#5A1224] text-[#FCF8F2] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>سجّل اهتمامك</span>
                      <ArrowUpLeft className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {growthProjects.map((project) => {
              const label = formatProjectLabel(project);
              return (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-2xl bg-white border border-[#E5DAC8] p-7 transition-colors hover:border-[#1C6B63]/45"
                >
                  <div>
                    <h3 className="font-editorial text-2xl font-bold text-[#211014] leading-snug pb-4 mb-4 border-b border-[#EFE5D5]">
                      {project.title}{' '}
                      {project.subtitle && (
                        <span className="text-[#1C6B63]">{project.subtitle}</span>
                      )}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A2530] leading-8">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#F3EBDD]">
                    <button
                      type="button"
                      onClick={() => onRegisterProjectInterest(label)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C6B63] hover:text-[#15534D] transition-colors cursor-pointer"
                    >
                      <span>سجّل اهتمامك</span>
                      <ArrowUpLeft className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
