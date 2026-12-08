import { useState, useEffect, type FormEvent } from 'react';
import {
  Compass,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  RotateCcw,
} from 'lucide-react';
import {
  INTEREST_OPTIONS,
  INITIATIVE_TRACK_OPTIONS,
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
} from '../lib/types';

interface RegistrationSectionProps {
  selectedType: RegistrationType;
  onChangeType: (type: RegistrationType) => void;
}

export function RegistrationSection({
  selectedType,
  onChangeType,
}: RegistrationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cityCountry, setCityCountry] = useState('');

  // Interested fields
  const [interests, setInterests] = useState<string[]>([]);
  const [participationStyle, setParticipationStyle] =
    useState<ParticipationStyle>('events');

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
    setErrorMessage(null);
  }, [selectedType]);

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
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();
    const trimmedCity = cityCountry.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('يرجى إدخال الاسم الكامل بشكل صحيح.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    if (trimmedPhone.length < 6) {
      setErrorMessage('يرجى إدخال رقم هاتف أو واتساب صحيح.');
      return;
    }
    if (trimmedCity.length < 2) {
      setErrorMessage('يرجى إدخال المدينة والدولة.');
      return;
    }

    if (selectedType === 'initiative_owner') {
      if (initiativeName.trim().length < 2) {
        setErrorMessage('يرجى إدخال اسم المبادرة.');
        return;
      }
      if (initiativeSummary.trim().length < 10) {
        setErrorMessage('يرجى كتابة نبذة واضحة عن المبادرة (10 أحرف على الأقل).');
        return;
      }
    }

    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage(
        'خدمة التسجيل قيد الإعداد التقني حالياً. يرجى المحاولة بعد قليل أو التواصل عبر البريد info@cultural-sy.com.',
      );
      return;
    }

    const referenceCode = generateReferenceCode();
    const payload: RegistrationInsert = {
      reference_code: referenceCode,
      registration_type: selectedType,
      full_name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      city_country: trimmedCity,
      interests: selectedType === 'interested' ? interests : [],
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
      setErrorMessage(
        'تعذّر إرسال الطلب حالياً. يرجى التحقق من البيانات والمحاولة مرة أخرى.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="register"
      className="relative bg-[#2A040E] text-[#FCF8F2] py-22 sm:py-28 overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 pattern-rosette-dark pointer-events-none" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[340px] opacity-25 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #872640 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2.5 text-[#D7B478] text-sm font-semibold mb-3">
            <span className="section-diamond bg-[#D7B478]" />
            <span>انضم إلى منظومة البيت الثقافي السوري</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#FCF8F2]">
            سجّل معنا الآن
          </h2>
          <p className="text-base sm:text-lg text-[#E8DCC8]/80 mt-4 leading-8">
            سواء كنت مهتماً بالمشاركة في مبادرات وبرامج البيت الثقافي، أو صاحب مبادرة ثقافية تبحث
            عن الاحتضان والتطوير — يسعدنا تواصلك معنا.
          </p>
        </div>

        <div className="rounded-3xl bg-[#FCF8F2] text-[#231015] p-6 sm:p-10 shadow-2xl shadow-black/40 border border-[#E8DCC8]">
          {submittedRef ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#1C6B63]/12 text-[#1C6B63] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-editorial text-3xl font-bold text-[#380915]">
                تم استلام تسجيلك بنجاح
              </h3>
              <p className="text-base text-[#4E343B] max-w-lg mx-auto leading-8">
                شكراً لانضمامك إلى البيت الثقافي السوري. سيقوم فريقنا بمراجعة بياناتك والتواصل معك
                في أقرب وقت ممكن.
              </p>
              <div className="inline-flex flex-col items-center gap-1 rounded-2xl bg-[#FAF4EA] border border-[#E2D3BC] px-6 py-4">
                <span className="text-xs text-[#6D1B30] font-semibold">رقم المرجع</span>
                <span dir="ltr" className="font-mono text-xl font-bold text-[#231015] tracking-wider">
                  {submittedRef}
                </span>
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 rounded-full border border-[#6D1B30]/30 text-[#6D1B30] hover:bg-[#6D1B30]/6 px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>تسجيل طلب جديد</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Dual Option Selector: مهتم بالمبادرات / صاحب مبادرة */}
              <div>
                <label className="block text-sm font-bold text-[#380915] mb-3">
                  اختر صفة التسجيل <span className="text-[#6D1B30]">*</span>
                </label>
                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => onChangeType('interested')}
                    className={`text-right rounded-2xl p-5 border-2 transition-all cursor-pointer flex items-start gap-4 ${
                      selectedType === 'interested'
                        ? 'border-[#1C6B63] bg-[#F1F7F6] shadow-xs'
                        : 'border-[#E6D9C6] bg-white hover:border-[#1C6B63]/40'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        selectedType === 'interested'
                          ? 'bg-[#1C6B63] text-[#FCF8F2]'
                          : 'bg-[#F5EEE2] text-[#1C6B63]'
                      }`}
                    >
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-editorial text-xl font-bold text-[#231015]">
                        مهتم بالمبادرات
                      </div>
                      <p className="text-xs sm:text-sm text-[#5A3D45] mt-1 leading-6">
                        لحضور الفعاليات، التدريب في الأكاديمية، التطوع، أو الانضمام لأصدقاء البيت
                        الثقافي.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onChangeType('initiative_owner')}
                    className={`text-right rounded-2xl p-5 border-2 transition-all cursor-pointer flex items-start gap-4 ${
                      selectedType === 'initiative_owner'
                        ? 'border-[#6D1B30] bg-[#FDF5F7] shadow-xs'
                        : 'border-[#E6D9C6] bg-white hover:border-[#6D1B30]/40'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        selectedType === 'initiative_owner'
                          ? 'bg-[#6D1B30] text-[#FCF8F2]'
                          : 'bg-[#F5EEE2] text-[#6D1B30]'
                      }`}
                    >
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-editorial text-xl font-bold text-[#231015]">
                        صاحب مبادرة
                      </div>
                      <p className="text-xs sm:text-sm text-[#5A3D45] mt-1 leading-6">
                        لتقديم مبادرة أو مشروع ثقافي للاحتضان، التطوير، الاستشارات، أو الشراكة.
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Basic Information */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="full_name" className="block text-sm font-semibold text-[#380915] mb-2">
                    الاسم الكامل <span className="text-[#6D1B30]">*</span>
                  </label>
                  <input
                    id="full_name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="الاسم الثلاثي أو الكامل"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#380915] mb-2">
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
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] text-right placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#380915] mb-2">
                    رقم الهاتف / واتساب <span className="text-[#6D1B30]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+963 ... / +966 ..."
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] text-right placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="city_country" className="block text-sm font-semibold text-[#380915] mb-2">
                    المدينة / الدولة <span className="text-[#6D1B30]">*</span>
                  </label>
                  <input
                    id="city_country"
                    type="text"
                    required
                    value={cityCountry}
                    onChange={(e) => setCityCountry(e.target.value)}
                    placeholder="مثال: دمشق، سوريا / الرياض، السعودية"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
                  />
                </div>
              </div>

              {/* Conditional Fields: مهتم بالمبادرات */}
              {selectedType === 'interested' ? (
                <div className="space-y-6 pt-2 border-t border-[#EAE0D0]">
                  <div>
                    <label className="block text-sm font-semibold text-[#380915] mb-3">
                      مجالات الاهتمام (يمكن اختيار أكثر من مجال)
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {INTEREST_OPTIONS.map((option) => {
                        const active = interests.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleInterest(option)}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-[#1C6B63] text-[#FCF8F2] border-[#1C6B63]'
                                : 'bg-white text-[#380915] border-[#DFD1BC] hover:border-[#1C6B63]/50'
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
                      htmlFor="participation_style"
                      className="block text-sm font-semibold text-[#380915] mb-2"
                    >
                      أسلوب المشاركة المفضل
                    </label>
                    <select
                      id="participation_style"
                      value={participationStyle}
                      onChange={(e) =>
                        setParticipationStyle(e.target.value as ParticipationStyle)
                      }
                      className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] focus:outline-none focus:border-[#1C6B63] focus:ring-2 focus:ring-[#1C6B63]/15 transition-all"
                    >
                      {(Object.keys(PARTICIPATION_STYLE_LABELS) as ParticipationStyle[]).map(
                        (key) => (
                          <option key={key} value={key}>
                            {PARTICIPATION_STYLE_LABELS[key]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-sm font-semibold text-[#380915] mb-2">
                      رسالة أو اهتمام إضافي (اختياري)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="أخبرنا كيف تود المساهمة أو ما الذي يهمك في برامج البيت الثقافي السوري..."
                      className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] placeholder:text-[#9A858B] focus:outline-none focus:border-[#1C6B63] focus:ring-2 focus:ring-[#1C6B63]/15 transition-all"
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
                        className="block text-sm font-semibold text-[#380915] mb-2"
                      >
                        اسم المبادرة <span className="text-[#6D1B30]">*</span>
                      </label>
                      <input
                        id="initiative_name"
                        type="text"
                        required
                        value={initiativeName}
                        onChange={(e) => setInitiativeName(e.target.value)}
                        placeholder="الاسم المقترح أو الحالي للمبادرة"
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="initiative_track"
                        className="block text-sm font-semibold text-[#380915] mb-2"
                      >
                        مجال المبادرة <span className="text-[#6D1B30]">*</span>
                      </label>
                      <select
                        id="initiative_track"
                        value={initiativeTrack}
                        onChange={(e) => setInitiativeTrack(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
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
                        className="block text-sm font-semibold text-[#380915] mb-2"
                      >
                        المرحلة الحالية للمبادرة <span className="text-[#6D1B30]">*</span>
                      </label>
                      <select
                        id="initiative_stage"
                        value={initiativeStage}
                        onChange={(e) =>
                          setInitiativeStage(e.target.value as InitiativeStage)
                        }
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
                      >
                        {(Object.keys(INITIATIVE_STAGE_LABELS) as InitiativeStage[]).map(
                          (stage) => (
                            <option key={stage} value={stage}>
                              {INITIATIVE_STAGE_LABELS[stage]}
                            </option>
                          ),
                        )}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="initiative_link"
                        className="block text-sm font-semibold text-[#380915] mb-2"
                      >
                        رابط تعريفي أو ملف للمبادرة (اختياري)
                      </label>
                      <input
                        id="initiative_link"
                        type="url"
                        dir="ltr"
                        value={initiativeLink}
                        onChange={(e) => setInitiativeLink(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] text-right placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="initiative_summary"
                      className="block text-sm font-semibold text-[#380915] mb-2"
                    >
                      نبذة عن المبادرة وأثرها الثقافي المتوقع <span className="text-[#6D1B30]">*</span>
                    </label>
                    <textarea
                      id="initiative_summary"
                      rows={4}
                      required
                      value={initiativeSummary}
                      onChange={(e) => setInitiativeSummary(e.target.value)}
                      placeholder="اشرح فكرة المبادرة، الفئة المستهدفة، ونوع الدعم أو الاحتضان المطلوب..."
                      className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-[#231015] placeholder:text-[#9A858B] focus:outline-none focus:border-[#6D1B30] focus:ring-2 focus:ring-[#6D1B30]/15 transition-all"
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
                  تُحفظ بياناتك بسرية تامة وتُستخدم حصراً للتواصل ضمن برامج البيت الثقافي السوري.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold text-[#FCF8F2] shadow-md transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                    selectedType === 'initiative_owner'
                      ? 'bg-[#6D1B30] hover:bg-[#4A0D1C]'
                      : 'bg-[#1C6B63] hover:bg-[#15534D]'
                  }`}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جاري إرسال التسجيل...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>
                        {selectedType === 'initiative_owner'
                          ? 'إرسال طلب المبادرة'
                          : 'إرسال طلب التسجيل'}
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
