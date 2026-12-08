import { useState, useEffect, type FormEvent } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  DEFAULT_PROJECTS,
  INTEREST_OPTIONS,
  INITIATIVE_TRACK_OPTIONS,
  formatProjectLabel,
} from '../data/profileData';
import {
  supabase,
  isSupabaseConfigured,
  generateReferenceCode,
} from '../lib/supabase';
import {
  PARTICIPATION_STYLE_LABELS,
  INITIATIVE_STAGE_LABELS,
  type RegistrationType,
  type ParticipationStyle,
  type InitiativeStage,
  type RegistrationInsert,
  type ProjectRecord,
} from '../lib/types';

interface RegistrationSectionProps {
  selectedType: RegistrationType;
  selectedProject: string | null;
  selectedParticipationStyle: ParticipationStyle;
  onChangeType: (type: RegistrationType) => void;
  onClearSelectedProject: () => void;
}

export function RegistrationSection({
  selectedType,
  selectedProject,
  selectedParticipationStyle,
  onChangeType,
  onClearSelectedProject,
}: RegistrationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cityCountry, setCityCountry] = useState('');

  // Interested fields
  const [interestedProject, setInterestedProject] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [participationStyle, setParticipationStyle] =
    useState<ParticipationStyle>(selectedParticipationStyle);
  const [projectOptions, setProjectOptions] = useState<string[]>(
    DEFAULT_PROJECTS.map(formatProjectLabel),
  );

  // Initiative owner fields
  const [initiativeName, setInitiativeName] = useState('');
  const [initiativeTrack, setInitiativeTrack] = useState(
    INITIATIVE_TRACK_OPTIONS[0],
  );
  const [initiativeStage, setInitiativeStage] =
    useState<InitiativeStage>('idea');
  const [initiativeSummary, setInitiativeSummary] = useState('');
  const [initiativeLink, setInitiativeLink] = useState('');

  // Shared notes
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase
      .from('projects')
      .select('title, subtitle')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (data && data.length > 0) {
          setProjectOptions(
            (data as Pick<ProjectRecord, 'title' | 'subtitle'>[]).map(
              formatProjectLabel,
            ),
          );
        }
      });
  }, []);

  useEffect(() => {
    setErrorMessage(null);
  }, [selectedType]);

  useEffect(() => {
    if (selectedProject) {
      setInterestedProject(selectedProject);
      setSubmittedRef(null);
    }
  }, [selectedProject]);

  useEffect(() => {
    setParticipationStyle(selectedParticipationStyle);
  }, [selectedParticipationStyle]);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setCityCountry('');
    setInterestedProject('');
    setInterests([]);
    setParticipationStyle('events');
    setInitiativeName('');
    setInitiativeTrack(INITIATIVE_TRACK_OPTIONS[0]);
    setInitiativeStage('idea');
    setInitiativeSummary('');
    setInitiativeLink('');
    setNotes('');
    setErrorMessage(null);
    setSubmittedRef(null);
    onClearSelectedProject();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();
    const trimmedCity = cityCountry.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('اكتب الاسم الكامل.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('أدخل بريداً إلكترونياً صحيحاً.');
      return;
    }
    if (trimmedPhone.length < 6) {
      setErrorMessage('أدخل رقم هاتف أو واتساب صحيحاً.');
      return;
    }
    if (trimmedCity.length < 2) {
      setErrorMessage('اكتب المدينة والدولة.');
      return;
    }

    if (selectedType === 'initiative_owner') {
      if (initiativeName.trim().length < 2) {
        setErrorMessage('اكتب اسم المبادرة.');
        return;
      }
      if (initiativeSummary.trim().length < 10) {
        setErrorMessage('اكتب نبذة واضحة عن المبادرة لا تقل عن ١٠ أحرف.');
        return;
      }
    }

    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage(
        'خدمة التسجيل متوقفة مؤقتاً. تواصل معنا عبر info@cultural-sy.com.',
      );
      return;
    }

    const referenceCode = generateReferenceCode();
    const mergedInterests =
      selectedType === 'interested'
        ? Array.from(
            new Set([
              ...interests,
              ...(interestedProject ? [interestedProject] : []),
            ]),
          )
        : [];

    const payload: RegistrationInsert = {
      reference_code: referenceCode,
      registration_type: selectedType,
      full_name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      city_country: trimmedCity,
      interested_project:
        selectedType === 'interested' && interestedProject.trim()
          ? interestedProject.trim()
          : null,
      interests: mergedInterests,
      participation_style:
        selectedType === 'interested' ? participationStyle : null,
      initiative_name:
        selectedType === 'initiative_owner' ? initiativeName.trim() : null,
      initiative_track:
        selectedType === 'initiative_owner' ? initiativeTrack : null,
      initiative_stage:
        selectedType === 'initiative_owner' ? initiativeStage : null,
      initiative_summary:
        selectedType === 'initiative_owner' ? initiativeSummary.trim() : null,
      initiative_link:
        selectedType === 'initiative_owner' && initiativeLink.trim()
          ? initiativeLink.trim()
          : null,
      notes: notes.trim() ? notes.trim() : null,
    };

    setSubmitting(true);
    try {
      const { error } = await supabase.from('registrations').insert([payload]);
      if (error) {
        throw error;
      }
      setSubmittedRef(referenceCode);
    } catch (err) {
      console.error('Registration insert error:', err);
      setErrorMessage('تعذّر حفظ الطلب. تحقق من البيانات وحاول مجدداً.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="register"
      className="relative bg-[#320713] text-[#FCF8F2] py-24 sm:py-32 overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 pattern-rosette-dark pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#FCF8F2]">
            سجّل معنا
          </h2>
          <p className="text-base sm:text-lg text-[#E8DCC8]/82 mt-4 leading-8">
            اختر صفتك للتسجيل في برامج ومبادرات البيت الثقافي السوري، أو لتقديم مبادرتك للاحتضان
            والتطوير.
          </p>
        </div>

        <div className="rounded-3xl bg-[#FCF8F2] text-[#211014] p-6 sm:p-10 shadow-2xl shadow-black/35 border border-[#E5DAC8]">
          {submittedRef ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#1C6B63]/12 text-[#1C6B63] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-editorial text-3xl font-bold text-[#320713]">
                استلمنا طلبك
              </h3>
              <p className="text-base text-[#4F353C] max-w-md mx-auto leading-8">
                نراجع بياناتك في فريق البيت الثقافي السوري ونتواصل معك قريباً.
              </p>
              <div className="inline-flex flex-col items-center gap-1 rounded-2xl bg-[#F5EFE4] border border-[#E2D3BC] px-6 py-4">
                <span className="text-xs text-[#6D1B30] font-semibold">رقم المرجع</span>
                <span
                  dir="ltr"
                  className="font-mono text-xl font-bold text-[#211014] tracking-wider"
                >
                  {submittedRef}
                </span>
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 rounded-full border border-[#6D1B30]/30 text-[#6D1B30] hover:bg-[#6D1B30]/6 px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>طلب جديد</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Dual Option Selector */}
              <div>
                <span className="block text-sm font-bold text-[#320713] mb-3">
                  صفة التسجيل <span className="text-[#6D1B30]">*</span>
                </span>
                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => onChangeType('interested')}
                    className={`text-right rounded-2xl p-5 border-2 transition-colors cursor-pointer ${
                      selectedType === 'interested'
                        ? 'border-[#1C6B63] bg-[#F1F7F6]'
                        : 'border-[#E5DAC8] bg-white hover:border-[#1C6B63]/45'
                    }`}
                  >
                    <div className="font-editorial text-2xl font-bold text-[#211014]">
                      مهتم بالمبادرات
                    </div>
                    <p className="text-sm text-[#5A3D45] mt-1.5 leading-7">
                      لحضور الفعاليات، التدريب في الأكاديمية، التطوع، أو متابعة مشروع محدد.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onChangeType('initiative_owner')}
                    className={`text-right rounded-2xl p-5 border-2 transition-colors cursor-pointer ${
                      selectedType === 'initiative_owner'
                        ? 'border-[#6D1B30] bg-[#FDF5F7]'
                        : 'border-[#E5DAC8] bg-white hover:border-[#6D1B30]/45'
                    }`}
                  >
                    <div className="font-editorial text-2xl font-bold text-[#211014]">
                      صاحب مبادرة
                    </div>
                    <p className="text-sm text-[#5A3D45] mt-1.5 leading-7">
                      لتقديم مشروع أو مبادرة ثقافية للاحتضان والتطوير والشراكة.
                    </p>
                  </button>
                </div>
              </div>

              {/* Selected Project Pill when redirected from a project card */}
              {selectedType === 'interested' && interestedProject && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#1C6B63]/10 border border-[#1C6B63]/30 px-4 py-3 text-sm text-[#15534D]">
                  <div>
                    <span className="text-xs font-semibold block text-[#1C6B63]">
                      المشروع المختار
                    </span>
                    <span className="font-bold">{interestedProject}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setInterestedProject('');
                      onClearSelectedProject();
                    }}
                    aria-label="إلغاء المشروع المختار"
                    className="w-7 h-7 rounded-full hover:bg-[#1C6B63]/15 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Basic Info */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="full_name"
                    className="block text-sm font-semibold text-[#320713] mb-2"
                  >
                    الاسم الكامل <span className="text-[#6D1B30]">*</span>
                  </label>
                  <input
                    id="full_name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="الاسم الكامل"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#320713] mb-2"
                  >
                    البريد الإلكتروني <span className="text-[#6D1B30]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] text-right placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#320713] mb-2"
                  >
                    رقم الهاتف أو واتساب <span className="text-[#6D1B30]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+963 / +966"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] text-right placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="city_country"
                    className="block text-sm font-semibold text-[#320713] mb-2"
                  >
                    المدينة والدولة <span className="text-[#6D1B30]">*</span>
                  </label>
                  <input
                    id="city_country"
                    type="text"
                    required
                    value={cityCountry}
                    onChange={(e) => setCityCountry(e.target.value)}
                    placeholder="دمشق، سوريا"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30]"
                  />
                </div>
              </div>

              {/* Conditional Fields: مهتم بالمبادرات */}
              {selectedType === 'interested' ? (
                <div className="space-y-6 pt-2 border-t border-[#EAE0D0]">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="interested_project"
                        className="block text-sm font-semibold text-[#320713] mb-2"
                      >
                        مشروع محدد يهمك (اختياري)
                      </label>
                      <select
                        id="interested_project"
                        value={interestedProject}
                        onChange={(e) => setInterestedProject(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] focus:outline-none focus:border-[#1C6B63]"
                      >
                        <option value="">اهتمام عام ببرامج البيت</option>
                        {projectOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                        {interestedProject &&
                          !projectOptions.includes(interestedProject) && (
                            <option value={interestedProject}>
                              {interestedProject}
                            </option>
                          )}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="participation_style"
                        className="block text-sm font-semibold text-[#320713] mb-2"
                      >
                        أسلوب المشاركة
                      </label>
                      <select
                        id="participation_style"
                        value={participationStyle}
                        onChange={(e) =>
                          setParticipationStyle(e.target.value as ParticipationStyle)
                        }
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] focus:outline-none focus:border-[#1C6B63]"
                      >
                        {(
                          Object.keys(
                            PARTICIPATION_STYLE_LABELS,
                          ) as ParticipationStyle[]
                        ).map((key) => (
                          <option key={key} value={key}>
                            {PARTICIPATION_STYLE_LABELS[key]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#320713] mb-3">
                      مجالات الاهتمام
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {INTEREST_OPTIONS.map((option) => {
                        const active = interests.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleInterest(option)}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1C6B63] text-[#FCF8F2] border-[#1C6B63]'
                                : 'bg-white text-[#320713] border-[#DFD1BC] hover:border-[#1C6B63]/50'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-sm font-semibold text-[#320713] mb-2"
                    >
                      ملاحظة إضافية (اختياري)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="اكتب كيف تود المشاركة أو استفسارك..."
                      className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] placeholder:text-[#9A858B] focus:outline-none focus:border-[#1C6B63]"
                    />
                  </div>
                </div>
              ) : (
                /* Conditional Fields: صاحب مبادرة */
                <div className="space-y-5 pt-2 border-t border-[#EAE0D0]">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="initiative_name"
                        className="block text-sm font-semibold text-[#320713] mb-2"
                      >
                        اسم المبادرة <span className="text-[#6D1B30]">*</span>
                      </label>
                      <input
                        id="initiative_name"
                        type="text"
                        required
                        value={initiativeName}
                        onChange={(e) => setInitiativeName(e.target.value)}
                        placeholder="اسم المبادرة أو المشروع"
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="initiative_track"
                        className="block text-sm font-semibold text-[#320713] mb-2"
                      >
                        مجال المبادرة <span className="text-[#6D1B30]">*</span>
                      </label>
                      <select
                        id="initiative_track"
                        value={initiativeTrack}
                        onChange={(e) => setInitiativeTrack(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] focus:outline-none focus:border-[#6D1B30]"
                      >
                        {INITIATIVE_TRACK_OPTIONS.map((track) => (
                          <option key={track} value={track}>
                            {track}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="initiative_stage"
                        className="block text-sm font-semibold text-[#320713] mb-2"
                      >
                        مرحلة المبادرة <span className="text-[#6D1B30]">*</span>
                      </label>
                      <select
                        id="initiative_stage"
                        value={initiativeStage}
                        onChange={(e) =>
                          setInitiativeStage(e.target.value as InitiativeStage)
                        }
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] focus:outline-none focus:border-[#6D1B30]"
                      >
                        {(
                          Object.keys(
                            INITIATIVE_STAGE_LABELS,
                          ) as InitiativeStage[]
                        ).map((stage) => (
                          <option key={stage} value={stage}>
                            {INITIATIVE_STAGE_LABELS[stage]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="initiative_link"
                        className="block text-sm font-semibold text-[#320713] mb-2"
                      >
                        رابط تعريفي (اختياري)
                      </label>
                      <input
                        id="initiative_link"
                        type="url"
                        dir="ltr"
                        value={initiativeLink}
                        onChange={(e) => setInitiativeLink(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] text-right placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="initiative_summary"
                      className="block text-sm font-semibold text-[#320713] mb-2"
                    >
                      نبذة عن المبادرة <span className="text-[#6D1B30]">*</span>
                    </label>
                    <textarea
                      id="initiative_summary"
                      rows={4}
                      required
                      value={initiativeSummary}
                      onChange={(e) => setInitiativeSummary(e.target.value)}
                      placeholder="اشرح فكرة المبادرة، الفئة المستهدفة، والدعم المطلوب..."
                      className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#211014] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30]"
                    />
                  </div>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3.5 text-sm text-red-800"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#6B4E56]">
                  نحفظ بياناتك بسرية ونستخدمها حصراً للتواصل ضمن برامج البيت الثقافي.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold text-[#FCF8F2] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                    selectedType === 'initiative_owner'
                      ? 'bg-[#6D1B30] hover:bg-[#4A0D1C]'
                      : 'bg-[#1C6B63] hover:bg-[#15534D]'
                  }`}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جاري الإرسال...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>
                        {selectedType === 'initiative_owner'
                          ? 'إرسال المبادرة'
                          : 'إرسال التسجيل'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
