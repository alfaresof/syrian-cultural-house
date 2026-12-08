import { useState, useEffect, useMemo, useCallback, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Search,
  Sparkles,
  Compass,
  Users,
  Clock,
  X,
  Trash2,
  Save,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandMark';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  REGISTRATION_STATUS_META,
  PARTICIPATION_STYLE_LABELS,
  INITIATIVE_STAGE_LABELS,
  type Registration,
  type RegistrationStatus,
  type RegistrationType,
} from '../lib/types';

export function AdminDashboardPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [typeFilter, setTypeFilter] = useState<'all' | RegistrationType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | RegistrationStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedItem, setSelectedItem] = useState<Registration | null>(null);
  const [editStatus, setEditStatus] = useState<RegistrationStatus>('new');
  const [editNotes, setEditNotes] = useState('');
  const [savingItem, setSavingItem] = useState(false);
  const [deletingItem, setDeletingItem] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Prevent search engine indexing of hidden admin portal
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'لوحة التحكم | البيت الثقافي السوري';
    let meta = document.querySelector('meta[name="robots"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    const prevContent = meta.getAttribute('content');
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (created && meta) {
        meta.remove();
      } else if (meta && prevContent) {
        meta.setAttribute('content', prevContent);
      }
    };
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  const isAdmin =
    session?.user?.app_metadata?.role === 'admin';

  const fetchRegistrations = useCallback(async () => {
    if (!supabase || !session) return;
    setLoadingData(true);
    setDataError(null);
    try {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRegistrations((data || []) as Registration[]);
    } catch (err) {
      console.error('Admin fetch error:', err);
      setDataError(
        'تعذّر تحميل الطلبات. تأكد من صلاحيات المشرف (app_metadata.role = admin) ومن اتصال قاعدة البيانات.',
      );
    } finally {
      setLoadingData(false);
    }
  }, [session]);

  useEffect(() => {
    if (session && isAdmin) {
      fetchRegistrations();
    }
  }, [session, isAdmin, fetchRegistrations]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!supabase) return;
    setLoginError(null);
    setLoggingIn(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      if (error) {
        setLoginError('بيانات الدخول غير صحيحة. يرجى التحقق من البريد وكلمة المرور.');
      }
    } catch {
      setLoginError('حدث خطأ أثناء تسجيل الدخول.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setRegistrations([]);
    setSelectedItem(null);
  };

  const openDetails = (item: Registration) => {
    setSelectedItem(item);
    setEditStatus(item.status);
    setEditNotes(item.admin_notes || '');
    setActionFeedback(null);
  };

  const handleSaveDetails = async () => {
    if (!supabase || !selectedItem) return;
    setSavingItem(true);
    setActionFeedback(null);
    try {
      const { data, error } = await supabase
        .from('registrations')
        .update({
          status: editStatus,
          admin_notes: editNotes.trim() || null,
        })
        .eq('id', selectedItem.id)
        .select()
        .single();

      if (error) throw error;
      const updated = data as Registration;
      setRegistrations((prev) =>
        prev.map((row) => (row.id === updated.id ? updated : row)),
      );
      setSelectedItem(updated);
      setActionFeedback('تم حفظ التعديلات بنجاح.');
    } catch (err) {
      console.error('Update error:', err);
      setActionFeedback('تعذّر حفظ التعديلات.');
    } finally {
      setSavingItem(false);
    }
  };

  const handleDelete = async (item: Registration) => {
    if (!supabase) return;
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف طلب "${item.full_name}" (${item.reference_code})؟ لا يمكن التراجع عن هذا الإجراء.`,
    );
    if (!confirmed) return;

    setDeletingItem(true);
    try {
      const { error } = await supabase
        .from('registrations')
        .delete()
        .eq('id', item.id);
      if (error) throw error;
      setRegistrations((prev) => prev.filter((row) => row.id !== item.id));
      setSelectedItem(null);
    } catch (err) {
      console.error('Delete error:', err);
      setActionFeedback('تعذّر حذف الطلب.');
    } finally {
      setDeletingItem(false);
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((row) => {
      if (typeFilter !== 'all' && row.registration_type !== typeFilter) return false;
      if (statusFilter !== 'all' && row.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.full_name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q) ||
        row.city_country.toLowerCase().includes(q) ||
        row.reference_code.toLowerCase().includes(q) ||
        (row.initiative_name || '').toLowerCase().includes(q)
      );
    });
  }, [registrations, typeFilter, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = registrations.length;
    const owners = registrations.filter((r) => r.registration_type === 'initiative_owner').length;
    const interested = registrations.filter((r) => r.registration_type === 'interested').length;
    const fresh = registrations.filter((r) => r.status === 'new').length;
    return { total, owners, interested, fresh };
  }, [registrations]);

  const exportCsv = () => {
    const headers = [
      'المرجع',
      'التصنيف',
      'الحالة',
      'الاسم الكامل',
      'البريد الإلكتروني',
      'الهاتف',
      'المدينة / الدولة',
      'مجالات الاهتمام',
      'أسلوب المشاركة',
      'اسم المبادرة',
      'مجال المبادرة',
      'مرحلة المبادرة',
      'نبذة المبادرة',
      'رابط المبادرة',
      'ملاحظات المسجل',
      'ملاحظات الإدارة',
      'تاريخ التسجيل',
    ];

    const escapeCell = (val: unknown) => {
      const str = String(val ?? '').replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows = filtered.map((r) => [
      r.reference_code,
      r.registration_type === 'initiative_owner' ? 'صاحب مبادرة' : 'مهتم بالمبادرات',
      REGISTRATION_STATUS_META[r.status].label,
      r.full_name,
      r.email,
      r.phone,
      r.city_country,
      (r.interests || []).join(' | '),
      r.participation_style ? PARTICIPATION_STYLE_LABELS[r.participation_style] : '',
      r.initiative_name || '',
      r.initiative_track || '',
      r.initiative_stage ? INITIATIVE_STAGE_LABELS[r.initiative_stage] : '',
      r.initiative_summary || '',
      r.initiative_link || '',
      r.notes || '',
      r.admin_notes || '',
      new Date(r.created_at).toLocaleString('ar-EG'),
    ]);

    const csv =
      '\uFEFF' +
      [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join(
        '\n',
      );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sch-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#23050C] text-[#FCF8F2] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#D7B478]" />
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-[#23050C] text-[#FCF8F2] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl bg-[#FCF8F2] text-[#231015] p-8 text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-[#6D1B30] mx-auto" />
          <h1 className="font-editorial text-2xl font-bold">إعداد Supabase غير مكتمل</h1>
          <p className="text-sm text-[#4E343B] leading-7">
            يرجى ضبط متغيرات البيئة <code>VITE_SUPABASE_URL</code> و
            <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> لتفعيل لوحة التحكم.
          </p>
        </div>
      </div>
    );
  }

  // Auth Gate
  if (!session || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#23050C] pattern-rosette-dark flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl bg-[#FCF8F2] text-[#231015] p-8 sm:p-10 shadow-2xl border border-[#E8DCC8]">
          <div className="flex flex-col items-center text-center mb-8">
            <BrandLogo variant="dark" size="sm" />
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6D1B30]/10 text-[#6D1B30] px-3.5 py-1 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>بوابة الإدارة المخفية</span>
            </div>
            <h1 className="font-editorial text-3xl font-bold text-[#380915] mt-3">
              تسجيل دخول المشرف
            </h1>
          </div>

          {session && !isAdmin && (
            <div className="mb-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900 space-y-2">
              <p>هذا الحساب لا يملك صلاحية المشرف المطلوبة للوصول إلى لوحة التحكم.</p>
              <button
                type="button"
                onClick={handleLogout}
                className="text-xs font-semibold underline cursor-pointer"
              >
                تسجيل الخروج وتبديل الحساب
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="admin_email" className="block text-sm font-semibold text-[#380915] mb-2">
                البريد الإلكتروني
              </label>
              <input
                id="admin_email"
                type="email"
                dir="ltr"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@cultural-sy.com"
                className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-right focus:outline-none focus:border-[#6D1B30]"
              />
            </div>

            <div>
              <label htmlFor="admin_password" className="block text-sm font-semibold text-[#380915] mb-2">
                كلمة المرور
              </label>
              <input
                id="admin_password"
                type="password"
                dir="ltr"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-right focus:outline-none focus:border-[#6D1B30]"
              />
            </div>

            {loginError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-[#4A0D1C] hover:bg-[#6D1B30] text-[#FCF8F2] py-3.5 text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              <span>دخول إلى لوحة التحكم</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#231015]">
      {/* Top Admin Header */}
      <header className="bg-[#380915] text-[#FCF8F2] border-b border-[#FCF8F2]/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo variant="light" size="sm" />
            <span className="hidden sm:inline-block h-6 w-px bg-[#FCF8F2]/20" />
            <span className="text-xs sm:text-sm font-medium text-[#D7B478]">
              لوحة إدارة التسجيل والمبادرات
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fetchRegistrations}
              disabled={loadingData}
              className="inline-flex items-center gap-2 rounded-full bg-[#FCF8F2]/10 hover:bg-[#FCF8F2]/20 px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
              <span>تحديث</span>
            </button>

            <button
              type="button"
              onClick={exportCsv}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C6B63] hover:bg-[#15534D] px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>تصدير CSV</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FCF8F2]/25 hover:bg-[#FCF8F2]/10 px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-[#E6D9C6] p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#5A3D45] text-xs font-semibold mb-2">
              <span>إجمالي المسجلين</span>
              <Users className="w-4 h-4 text-[#6D1B30]" />
            </div>
            <div className="font-editorial text-3xl font-bold text-[#231015]">{stats.total}</div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6D9C6] p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#5A3D45] text-xs font-semibold mb-2">
              <span>أصحاب المبادرات</span>
              <Sparkles className="w-4 h-4 text-[#6D1B30]" />
            </div>
            <div className="font-editorial text-3xl font-bold text-[#6D1B30]">{stats.owners}</div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6D9C6] p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#5A3D45] text-xs font-semibold mb-2">
              <span>المهتمون بالمبادرات</span>
              <Compass className="w-4 h-4 text-[#1C6B63]" />
            </div>
            <div className="font-editorial text-3xl font-bold text-[#1C6B63]">
              {stats.interested}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6D9C6] p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#5A3D45] text-xs font-semibold mb-2">
              <span>طلبات جديدة</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="font-editorial text-3xl font-bold text-amber-700">{stats.fresh}</div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="rounded-2xl bg-white border border-[#E6D9C6] p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `الكل (${stats.total})`],
                ['initiative_owner', `أصحاب المبادرات (${stats.owners})`],
                ['interested', `المهتمون (${stats.interested})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTypeFilter(key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  typeFilter === key
                    ? 'bg-[#4A0D1C] text-[#FCF8F2]'
                    : 'bg-[#F5EEE2] text-[#4A1220] hover:bg-[#EADBC6]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | RegistrationStatus)
              }
              aria-label="تصفية حسب الحالة"
              className="rounded-xl border border-[#DFD1BC] bg-[#FCF8F2] px-3.5 py-2 text-sm text-[#231015] focus:outline-none focus:border-[#6D1B30]"
            >
              <option value="all">جميع الحالات</option>
              {(Object.keys(REGISTRATION_STATUS_META) as RegistrationStatus[]).map((st) => (
                <option key={st} value={st}>
                  {REGISTRATION_STATUS_META[st].label}
                </option>
              ))}
            </select>

            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-[#8C7077] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث بالاسم، البريد، المبادرة، أو المرجع..."
                className="w-full rounded-xl border border-[#DFD1BC] bg-[#FCF8F2] pr-10 pl-4 py-2 text-sm focus:outline-none focus:border-[#6D1B30]"
              />
            </div>
          </div>
        </div>

        {dataError && (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{dataError}</span>
          </div>
        )}

        {/* Registrations Table */}
        <div className="rounded-2xl bg-white border border-[#E6D9C6] overflow-hidden shadow-xs">
          {loadingData && registrations.length === 0 ? (
            <div className="py-16 text-center text-[#5A3D45]">
              <Loader2 className="w-7 h-7 animate-spin mx-auto mb-3 text-[#6D1B30]" />
              <p className="text-sm">جاري تحميل الطلبات...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center text-[#5A3D45]">
              <p className="font-editorial text-2xl text-[#380915] mb-1">لا توجد طلبات مطابقة</p>
              <p className="text-sm">جرّب تغيير معايير البحث أو التصفية.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-[#FAF4EA] border-b border-[#E6D9C6] text-xs font-bold text-[#5A3D45]">
                    <th className="py-3.5 px-4">المرجع</th>
                    <th className="py-3.5 px-4">الاسم والمدينة</th>
                    <th className="py-3.5 px-4">التصنيف</th>
                    <th className="py-3.5 px-4">المبادرة / الاهتمامات</th>
                    <th className="py-3.5 px-4">الحالة</th>
                    <th className="py-3.5 px-4">التاريخ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E6D7] text-sm">
                  {filtered.map((item) => {
                    const statusMeta = REGISTRATION_STATUS_META[item.status];
                    const isOwner = item.registration_type === 'initiative_owner';
                    return (
                      <tr
                        key={item.id}
                        onClick={() => openDetails(item)}
                        className="hover:bg-[#FCF8F2] transition-colors cursor-pointer"
                      >
                        <td className="py-4 px-4 font-mono text-xs font-semibold text-[#6D1B30] whitespace-nowrap">
                          {item.reference_code}
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-semibold text-[#231015]">{item.full_name}</div>
                          <div className="text-xs text-[#6B4E56] mt-0.5">{item.city_country}</div>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                              isOwner
                                ? 'bg-[#6D1B30]/10 text-[#6D1B30]'
                                : 'bg-[#1C6B63]/12 text-[#1C6B63]'
                            }`}
                          >
                            {isOwner ? (
                              <>
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>صاحب مبادرة</span>
                              </>
                            ) : (
                              <>
                                <Compass className="w-3.5 h-3.5" />
                                <span>مهتم بالمبادرات</span>
                              </>
                            )}
                          </span>
                        </td>
                        <td className="py-4 px-4 max-w-xs">
                          {isOwner ? (
                            <div className="truncate font-medium text-[#380915]">
                              {item.initiative_name || '—'}
                            </div>
                          ) : (
                            <div className="truncate text-[#4E343B]">
                              {item.interests?.length
                                ? item.interests.join('، ')
                                : item.participation_style
                                  ? PARTICIPATION_STYLE_LABELS[item.participation_style]
                                  : '—'}
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${statusMeta.badgeClass}`}
                          >
                            {statusMeta.label}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-xs text-[#6B4E56] whitespace-nowrap">
                          {new Date(item.created_at).toLocaleDateString('ar-EG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Details Slide-Over Drawer */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-xl bg-[#FCF8F2] h-full overflow-y-auto p-6 sm:p-8 shadow-2xl border-r border-[#E6D9C6] space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E6D9C6] pb-5">
              <div>
                <span className="font-mono text-xs font-bold text-[#6D1B30]">
                  {selectedItem.reference_code}
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#231015] mt-1">
                  {selectedItem.full_name}
                </h2>
                <p className="text-xs text-[#6B4E56] mt-1">
                  {new Date(selectedItem.created_at).toLocaleString('ar-EG')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="إغلاق"
                className="w-9 h-9 rounded-full bg-[#EFE5D5] hover:bg-[#E2D3BC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Contact Info */}
            <div className="grid sm:grid-cols-2 gap-4 bg-white rounded-2xl border border-[#E6D9C6] p-5 text-sm">
              <div>
                <div className="text-xs text-[#6B4E56]">البريد الإلكتروني</div>
                <a
                  href={`mailto:${selectedItem.email}`}
                  dir="ltr"
                  className="font-medium text-[#380915] hover:underline block text-right mt-0.5 break-all"
                >
                  {selectedItem.email}
                </a>
              </div>
              <div>
                <div className="text-xs text-[#6B4E56]">الهاتف / واتساب</div>
                <a
                  href={`tel:${selectedItem.phone}`}
                  dir="ltr"
                  className="font-medium text-[#380915] hover:underline block text-right mt-0.5"
                >
                  {selectedItem.phone}
                </a>
              </div>
              <div>
                <div className="text-xs text-[#6B4E56]">المدينة / الدولة</div>
                <div className="font-medium text-[#231015] mt-0.5">{selectedItem.city_country}</div>
              </div>
              <div>
                <div className="text-xs text-[#6B4E56]">صفة التسجيل</div>
                <div className="font-semibold text-[#6D1B30] mt-0.5">
                  {selectedItem.registration_type === 'initiative_owner'
                    ? 'صاحب مبادرة'
                    : 'مهتم بالمبادرات'}
                </div>
              </div>
            </div>

            {/* Specific Registration Payload */}
            {selectedItem.registration_type === 'initiative_owner' ? (
              <div className="bg-white rounded-2xl border border-[#6D1B30]/20 p-5 space-y-4 text-sm">
                <h3 className="font-editorial text-xl font-bold text-[#6D1B30]">تفاصيل المبادرة</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-[#6B4E56]">اسم المبادرة</div>
                    <div className="font-semibold text-[#231015] mt-0.5">
                      {selectedItem.initiative_name || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#6B4E56]">المجال</div>
                    <div className="font-medium text-[#231015] mt-0.5">
                      {selectedItem.initiative_track || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#6B4E56]">المرحلة</div>
                    <div className="font-medium text-[#231015] mt-0.5">
                      {selectedItem.initiative_stage
                        ? INITIATIVE_STAGE_LABELS[selectedItem.initiative_stage]
                        : '—'}
                    </div>
                  </div>
                  {selectedItem.initiative_link && (
                    <div>
                      <div className="text-xs text-[#6B4E56]">الرابط التعريفي</div>
                      <a
                        href={selectedItem.initiative_link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#1C6B63] hover:underline font-medium mt-0.5"
                      >
                        <span>فتح الرابط</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-xs text-[#6B4E56] mb-1">نبذة المبادرة</div>
                  <p className="text-[#231015] leading-7 whitespace-pre-wrap bg-[#FAF6EF] rounded-xl p-3.5">
                    {selectedItem.initiative_summary || '—'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#1C6B63]/20 p-5 space-y-4 text-sm">
                <h3 className="font-editorial text-xl font-bold text-[#1C6B63]">تفاصيل الاهتمام</h3>
                <div>
                  <div className="text-xs text-[#6B4E56] mb-2">مجالات الاهتمام</div>
                  {selectedItem.interests?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.interests.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#1C6B63]/10 text-[#1C6B63] text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[#6B4E56]">لم يتم تحديد مجالات</span>
                  )}
                </div>
                <div>
                  <div className="text-xs text-[#6B4E56]">أسلوب المشاركة</div>
                  <div className="font-medium text-[#231015] mt-0.5">
                    {selectedItem.participation_style
                      ? PARTICIPATION_STYLE_LABELS[selectedItem.participation_style]
                      : '—'}
                  </div>
                </div>
                {selectedItem.notes && (
                  <div>
                    <div className="text-xs text-[#6B4E56] mb-1">ملاحظة المسجل</div>
                    <p className="text-[#231015] leading-7 whitespace-pre-wrap bg-[#FAF6EF] rounded-xl p-3.5">
                      {selectedItem.notes}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Admin Workflow Controls */}
            <div className="bg-white rounded-2xl border border-[#E6D9C6] p-5 space-y-4">
              <h3 className="font-editorial text-xl font-bold text-[#380915]">المتابعة الإدارية</h3>

              <div>
                <label htmlFor="edit_status" className="block text-xs font-semibold text-[#5A3D45] mb-1.5">
                  حالة الطلب
                </label>
                <select
                  id="edit_status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as RegistrationStatus)}
                  className="w-full rounded-xl border border-[#DFD1BC] bg-[#FCF8F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6D1B30]"
                >
                  {(Object.keys(REGISTRATION_STATUS_META) as RegistrationStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {REGISTRATION_STATUS_META[st].label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="edit_notes" className="block text-xs font-semibold text-[#5A3D45] mb-1.5">
                  ملاحظات داخلية لفريق الإدارة
                </label>
                <textarea
                  id="edit_notes"
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="أضف ملاحظات المتابعة أو نتائج التواصل..."
                  className="w-full rounded-xl border border-[#DFD1BC] bg-[#FCF8F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#6D1B30]"
                />
              </div>

              {actionFeedback && (
                <div className="flex items-center gap-2 text-xs font-medium text-[#1C6B63]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{actionFeedback}</span>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleDelete(selectedItem)}
                  disabled={deletingItem}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 text-red-700 hover:bg-red-50 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>حذف الطلب</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveDetails}
                  disabled={savingItem}
                  className="inline-flex items-center gap-2 rounded-full bg-[#4A0D1C] hover:bg-[#6D1B30] text-[#FCF8F2] px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                  {savingItem ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>حفظ التغييرات</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
