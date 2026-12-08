import { useState, useEffect, useMemo, useCallback, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Search,
  Users,
  Clock,
  X,
  Trash2,
  Save,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Plus,
  Pencil,
  Layers,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandMark';
import { formatProjectLabel } from '../data/profileData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  REGISTRATION_STATUS_META,
  PARTICIPATION_STYLE_LABELS,
  INITIATIVE_STAGE_LABELS,
  type Registration,
  type RegistrationStatus,
  type RegistrationType,
  type ProjectRecord,
  type ProjectCategory,
} from '../lib/types';

type AdminTab = 'registrations' | 'projects';

interface ProjectFormState {
  id: number | null;
  slug: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  description: string;
  impact: string;
  sort_order: number;
  is_active: boolean;
}

const EMPTY_PROJECT_FORM: ProjectFormState = {
  id: null,
  slug: '',
  category: 'active',
  title: '',
  subtitle: '',
  description: '',
  impact: '',
  sort_order: 13,
  is_active: true,
};

export function AdminDashboardPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  // Registration filters
  const [typeFilter, setTypeFilter] = useState<'all' | RegistrationType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | RegistrationStatus>('all');
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected registration drawer
  const [selectedItem, setSelectedItem] = useState<Registration | null>(null);
  const [editStatus, setEditStatus] = useState<RegistrationStatus>('new');
  const [editNotes, setEditNotes] = useState('');
  const [savingItem, setSavingItem] = useState(false);
  const [deletingItem, setDeletingItem] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Project editor drawer
  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [projectForm, setProjectForm] = useState<ProjectFormState>(EMPTY_PROJECT_FORM);
  const [savingProject, setSavingProject] = useState(false);
  const [projectFeedback, setProjectFeedback] = useState<string | null>(null);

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

  const isAdmin = session?.user?.app_metadata?.role === 'admin';

  const fetchAllData = useCallback(async () => {
    if (!supabase || !session) return;
    setLoadingData(true);
    setDataError(null);
    try {
      const [regRes, projRes] = await Promise.all([
        supabase
          .from('registrations')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('id', { ascending: true }),
      ]);

      if (regRes.error) throw regRes.error;
      if (projRes.error) throw projRes.error;

      setRegistrations((regRes.data || []) as Registration[]);
      setProjects((projRes.data || []) as ProjectRecord[]);
    } catch (err) {
      console.error('Admin fetch error:', err);
      setDataError('تعذّر تحميل البيانات من Supabase. تحقق من صلاحية المشرف.');
    } finally {
      setLoadingData(false);
    }
  }, [session]);

  useEffect(() => {
    if (session && isAdmin) {
      fetchAllData();
    }
  }, [session, isAdmin, fetchAllData]);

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
        setLoginError('بيانات الدخول غير صحيحة.');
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
    setProjects([]);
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
      setActionFeedback('حفظنا التعديلات.');
    } catch (err) {
      console.error('Update error:', err);
      setActionFeedback('تعذّر حفظ التعديلات.');
    } finally {
      setSavingItem(false);
    }
  };

  const handleDeleteRegistration = async (item: Registration) => {
    if (!supabase) return;
    const confirmed = window.confirm(
      `حذف طلب «${item.full_name}» (${item.reference_code})؟ لا يمكن التراجع عن هذا الإجراء.`,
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

  // Project CRUD handlers
  const openNewProject = () => {
    setProjectForm({
      ...EMPTY_PROJECT_FORM,
      sort_order: projects.length + 1,
    });
    setProjectFeedback(null);
    setProjectFormOpen(true);
  };

  const openEditProject = (p: ProjectRecord) => {
    setProjectForm({
      id: p.id,
      slug: p.slug,
      category: p.category,
      title: p.title,
      subtitle: p.subtitle || '',
      description: p.description,
      impact: p.impact || '',
      sort_order: p.sort_order,
      is_active: p.is_active,
    });
    setProjectFeedback(null);
    setProjectFormOpen(true);
  };

  const handleSaveProject = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!supabase) return;
    setSavingProject(true);
    setProjectFeedback(null);

    const slugVal =
      projectForm.slug.trim() ||
      `project-${Date.now().toString(36)}`;

    const payload = {
      slug: slugVal,
      category: projectForm.category,
      title: projectForm.title.trim(),
      subtitle: projectForm.subtitle.trim() || null,
      description: projectForm.description.trim(),
      impact: projectForm.impact.trim() || null,
      sort_order: Number(projectForm.sort_order) || 0,
      is_active: projectForm.is_active,
    };

    try {
      if (projectForm.id) {
        const { data, error } = await supabase
          .from('projects')
          .update(payload)
          .eq('id', projectForm.id)
          .select()
          .single();
        if (error) throw error;
        setProjects((prev) =>
          prev
            .map((p) => (p.id === projectForm.id ? (data as ProjectRecord) : p))
            .sort((a, b) => a.sort_order - b.sort_order),
        );
      } else {
        const { data, error } = await supabase
          .from('projects')
          .insert([payload])
          .select()
          .single();
        if (error) throw error;
        setProjects((prev) =>
          [...prev, data as ProjectRecord].sort(
            (a, b) => a.sort_order - b.sort_order,
          ),
        );
      }
      setProjectFormOpen(false);
    } catch (err) {
      console.error('Project save error:', err);
      setProjectFeedback('تعذّر حفظ المشروع. تحقق من الحقول والمعرّف.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (p: ProjectRecord) => {
    if (!supabase) return;
    if (!window.confirm(`حذف مشروع «${formatProjectLabel(p)}» نهائياً؟`)) return;
    const { error } = await supabase.from('projects').delete().eq('id', p.id);
    if (!error) {
      setProjects((prev) => prev.filter((item) => item.id !== p.id));
    }
  };

  const projectInterestCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of registrations) {
      if (r.interested_project) {
        counts.set(
          r.interested_project,
          (counts.get(r.interested_project) || 0) + 1,
        );
      }
    }
    return counts;
  }, [registrations]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((row) => {
      if (typeFilter !== 'all' && row.registration_type !== typeFilter) return false;
      if (statusFilter !== 'all' && row.status !== statusFilter) return false;
      if (projectFilter !== 'all' && row.interested_project !== projectFilter) return false;
      if (!q) return true;
      return (
        row.full_name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q) ||
        row.city_country.toLowerCase().includes(q) ||
        row.reference_code.toLowerCase().includes(q) ||
        (row.interested_project || '').toLowerCase().includes(q) ||
        (row.initiative_name || '').toLowerCase().includes(q)
      );
    });
  }, [registrations, typeFilter, statusFilter, projectFilter, searchQuery]);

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
      'المدينة والدولة',
      'المشروع المهتم به',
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

    const escapeCell = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filtered.map((r) => [
      r.reference_code,
      r.registration_type === 'initiative_owner' ? 'صاحب مبادرة' : 'مهتم بالمبادرات',
      REGISTRATION_STATUS_META[r.status].label,
      r.full_name,
      r.email,
      r.phone,
      r.city_country,
      r.interested_project || '',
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
      <div className="min-h-screen bg-[#26050E] text-[#FCF8F2] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#D7B478]" />
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-[#26050E] text-[#FCF8F2] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl bg-[#FCF8F2] text-[#211014] p-8 text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-[#6D1B30] mx-auto" />
          <h1 className="font-editorial text-2xl font-bold">إعداد Supabase غير مكتمل</h1>
          <p className="text-sm text-[#4F353C] leading-7">
            اضبط متغيرات البيئة <code>VITE_SUPABASE_URL</code> و
            <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> لتفعيل لوحة التحكم.
          </p>
        </div>
      </div>
    );
  }

  if (!session || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#26050E] pattern-rosette-dark flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl bg-[#FCF8F2] text-[#211014] p-8 sm:p-10 shadow-2xl border border-[#E5DAC8]">
          <div className="flex flex-col items-center text-center mb-8">
            <BrandLogo variant="dark" size="sm" />
            <h1 className="font-editorial text-3xl font-bold text-[#320713] mt-6">
              دخول الإدارة
            </h1>
          </div>

          {session && !isAdmin && (
            <div className="mb-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900 space-y-2">
              <p>هذا الحساب لا يملك صلاحية المشرف.</p>
              <button
                type="button"
                onClick={handleLogout}
                className="text-xs font-semibold underline cursor-pointer"
              >
                تبديل الحساب
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="admin_email"
                className="block text-sm font-semibold text-[#320713] mb-2"
              >
                البريد الإلكتروني
              </label>
              <input
                id="admin_email"
                type="email"
                dir="ltr"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="alfaresof@gmail.com"
                className="w-full rounded-xl border border-[#DFD1BC] bg-white px-4 py-3 text-sm text-right focus:outline-none focus:border-[#6D1B30]"
              />
            </div>

            <div>
              <label
                htmlFor="admin_password"
                className="block text-sm font-semibold text-[#320713] mb-2"
              >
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
              className="w-full rounded-full bg-[#320713] hover:bg-[#5A1224] text-[#FCF8F2] py-3.5 text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              <span>دخول</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#211014]">
      <header className="bg-[#320713] text-[#FCF8F2] border-b border-[#FCF8F2]/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo variant="light" size="sm" />
            <span className="hidden sm:inline-block h-6 w-px bg-[#FCF8F2]/20" />
            <span className="text-xs sm:text-sm font-medium text-[#D7B478]">
              لوحة التحكم
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fetchAllData}
              disabled={loadingData}
              className="inline-flex items-center gap-2 rounded-full bg-[#FCF8F2]/10 hover:bg-[#FCF8F2]/18 px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
              <span>تحديث</span>
            </button>

            {activeTab === 'registrations' && (
              <button
                type="button"
                onClick={exportCsv}
                disabled={filtered.length === 0}
                className="inline-flex items-center gap-2 rounded-full bg-[#1C6B63] hover:bg-[#15534D] px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>تصدير CSV</span>
              </button>
            )}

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
        {/* Main Section Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-full bg-[#EFE5D5] border border-[#E2D3BC]">
            <button
              type="button"
              onClick={() => setActiveTab('registrations')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'registrations'
                  ? 'bg-[#320713] text-[#FCF8F2]'
                  : 'text-[#4A1220]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>التسجيلات والمبادرات ({registrations.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-[#1C6B63] text-[#FCF8F2]'
                  : 'text-[#1C4D48]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>مشاريع البيت ({projects.length})</span>
            </button>
          </div>

          {activeTab === 'projects' && (
            <button
              type="button"
              onClick={openNewProject}
              className="inline-flex items-center gap-2 rounded-full bg-[#320713] hover:bg-[#5A1224] text-[#FCF8F2] px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة مشروع</span>
            </button>
          )}
        </div>

        {dataError && (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{dataError}</span>
          </div>
        )}

        {activeTab === 'registrations' ? (
          <>
            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white border border-[#E5DAC8] p-5">
                <div className="text-xs font-semibold text-[#5A3D45] mb-2">إجمالي المسجلين</div>
                <div className="font-editorial text-3xl font-bold text-[#211014]">
                  {stats.total}
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-[#E5DAC8] p-5">
                <div className="text-xs font-semibold text-[#5A3D45] mb-2">أصحاب المبادرات</div>
                <div className="font-editorial text-3xl font-bold text-[#6D1B30]">
                  {stats.owners}
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-[#E5DAC8] p-5">
                <div className="text-xs font-semibold text-[#5A3D45] mb-2">المهتمون بالمبادرات</div>
                <div className="font-editorial text-3xl font-bold text-[#1C6B63]">
                  {stats.interested}
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-[#E5DAC8] p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#5A3D45] mb-2">
                  <span>طلبات جديدة</span>
                  <Clock className="w-4 h-4 text-amber-600" />
                </div>
                <div className="font-editorial text-3xl font-bold text-amber-700">
                  {stats.fresh}
                </div>
              </div>
            </div>

            {/* Project Interest Breakdown Pills */}
            {projectInterestCounts.size > 0 && (
              <div className="rounded-2xl bg-white border border-[#E5DAC8] p-5">
                <div className="text-xs font-bold text-[#5A3D45] mb-3">
                  الاهتمام حسب المشروع
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setProjectFilter('all')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      projectFilter === 'all'
                        ? 'bg-[#320713] text-[#FCF8F2]'
                        : 'bg-[#F5EFE4] text-[#320713]'
                    }`}
                  >
                    كل المشاريع
                  </button>
                  {Array.from(projectInterestCounts.entries()).map(([proj, count]) => (
                    <button
                      key={proj}
                      type="button"
                      onClick={() =>
                        setProjectFilter((prev) => (prev === proj ? 'all' : proj))
                      }
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        projectFilter === proj
                          ? 'bg-[#1C6B63] text-[#FCF8F2]'
                          : 'bg-[#F1F7F6] text-[#15534D] border border-[#1C6B63]/20'
                      }`}
                    >
                      {proj} ({count})
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="rounded-2xl bg-white border border-[#E5DAC8] p-4 sm:p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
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
                        ? 'bg-[#320713] text-[#FCF8F2]'
                        : 'bg-[#F5EFE4] text-[#4A1220] hover:bg-[#EADBC6]'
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
                  className="rounded-xl border border-[#DFD1BC] bg-[#FCF8F2] px-3.5 py-2 text-sm text-[#211014] focus:outline-none focus:border-[#6D1B30]"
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
                    placeholder="بحث بالاسم، البريد، المشروع..."
                    className="w-full rounded-xl border border-[#DFD1BC] bg-[#FCF8F2] pr-10 pl-4 py-2 text-sm focus:outline-none focus:border-[#6D1B30]"
                  />
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-2xl bg-white border border-[#E5DAC8] overflow-hidden">
              {loadingData && registrations.length === 0 ? (
                <div className="py-16 text-center text-[#5A3D45]">
                  <Loader2 className="w-7 h-7 animate-spin mx-auto mb-3 text-[#6D1B30]" />
                  <p className="text-sm">جاري التحميل...</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="py-16 text-center text-[#5A3D45]">
                  <p className="font-editorial text-2xl text-[#320713] mb-1">
                    لا توجد طلبات مطابقة
                  </p>
                  <p className="text-sm">جرّب تعديل خيارات البحث أو التصفية.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-[#FAF4EA] border-b border-[#E5DAC8] text-xs font-bold text-[#5A3D45]">
                        <th className="py-3.5 px-4">المرجع</th>
                        <th className="py-3.5 px-4">الاسم والمدينة</th>
                        <th className="py-3.5 px-4">التصنيف</th>
                        <th className="py-3.5 px-4">المشروع أو المبادرة</th>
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
                              <div className="font-semibold text-[#211014]">{item.full_name}</div>
                              <div className="text-xs text-[#6B4E56] mt-0.5">
                                {item.city_country}
                              </div>
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap">
                              <span
                                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                  isOwner
                                    ? 'bg-[#6D1B30]/10 text-[#6D1B30]'
                                    : 'bg-[#1C6B63]/12 text-[#1C6B63]'
                                }`}
                              >
                                {isOwner ? 'صاحب مبادرة' : 'مهتم بالمبادرات'}
                              </span>
                            </td>
                            <td className="py-4 px-4 max-w-xs">
                              {isOwner ? (
                                <div className="truncate font-medium text-[#320713]">
                                  {item.initiative_name || 'غير محدد'}
                                </div>
                              ) : (
                                <div className="truncate text-[#15534D] font-medium">
                                  {item.interested_project ||
                                    (item.interests?.length
                                      ? item.interests.join('، ')
                                      : 'اهتمام عام')}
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
          </>
        ) : (
          /* Tab 2: Projects Management */
          <div className="rounded-2xl bg-white border border-[#E5DAC8] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-[#FAF4EA] border-b border-[#E5DAC8] text-xs font-bold text-[#5A3D45]">
                    <th className="py-3.5 px-4">الترتيب</th>
                    <th className="py-3.5 px-4">المشروع</th>
                    <th className="py-3.5 px-4">التصنيف</th>
                    <th className="py-3.5 px-4">المهتمون المسجلون</th>
                    <th className="py-3.5 px-4">الحالة</th>
                    <th className="py-3.5 px-4">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E6D7] text-sm">
                  {projects.map((p) => {
                    const label = formatProjectLabel(p);
                    const interestCount = projectInterestCounts.get(label) || 0;
                    return (
                      <tr key={p.id} className="hover:bg-[#FCF8F2]">
                        <td className="py-4 px-4 font-mono text-xs text-[#6B4E56]">
                          {p.sort_order}
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-semibold text-[#211014]">{label}</div>
                          <div className="text-xs text-[#6B4E56] line-clamp-1 max-w-md mt-0.5">
                            {p.description}
                          </div>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              p.category === 'active'
                                ? 'bg-[#6D1B30]/10 text-[#6D1B30]'
                                : 'bg-[#1C6B63]/12 text-[#1C6B63]'
                            }`}
                          >
                            {p.category === 'active' ? 'مشروع قائم' : 'نمو وتوسع'}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <button
                            type="button"
                            onClick={() => {
                              setProjectFilter(label);
                              setActiveTab('registrations');
                            }}
                            className="font-semibold text-[#1C6B63] hover:underline cursor-pointer"
                          >
                            {interestCount} مسجّل
                          </button>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              p.is_active
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            {p.is_active ? 'ظاهر' : 'مخفي'}
                          </span>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditProject(p)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#DFD1BC] px-3 py-1.5 text-xs font-semibold text-[#320713] hover:bg-[#F5EFE4] cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>تعديل</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProject(p)}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>حذف</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Registration Details Slide-Over */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-xl bg-[#FCF8F2] h-full overflow-y-auto p-6 sm:p-8 shadow-2xl border-r border-[#E5DAC8] space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DAC8] pb-5">
              <div>
                <span className="font-mono text-xs font-bold text-[#6D1B30]">
                  {selectedItem.reference_code}
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#211014] mt-1">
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

            <div className="grid sm:grid-cols-2 gap-4 bg-white rounded-2xl border border-[#E5DAC8] p-5 text-sm">
              <div>
                <div className="text-xs text-[#6B4E56]">البريد الإلكتروني</div>
                <a
                  href={`mailto:${selectedItem.email}`}
                  dir="ltr"
                  className="font-medium text-[#320713] hover:underline block text-right mt-0.5 break-all"
                >
                  {selectedItem.email}
                </a>
              </div>
              <div>
                <div className="text-xs text-[#6B4E56]">الهاتف</div>
                <a
                  href={`tel:${selectedItem.phone}`}
                  dir="ltr"
                  className="font-medium text-[#320713] hover:underline block text-right mt-0.5"
                >
                  {selectedItem.phone}
                </a>
              </div>
              <div>
                <div className="text-xs text-[#6B4E56]">المدينة والدولة</div>
                <div className="font-medium text-[#211014] mt-0.5">
                  {selectedItem.city_country}
                </div>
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

            {selectedItem.registration_type === 'initiative_owner' ? (
              <div className="bg-white rounded-2xl border border-[#6D1B30]/20 p-5 space-y-4 text-sm">
                <h3 className="font-editorial text-xl font-bold text-[#6D1B30]">
                  تفاصيل المبادرة
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-[#6B4E56]">اسم المبادرة</div>
                    <div className="font-semibold text-[#211014] mt-0.5">
                      {selectedItem.initiative_name || 'غير محدد'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#6B4E56]">المجال</div>
                    <div className="font-medium text-[#211014] mt-0.5">
                      {selectedItem.initiative_track || 'غير محدد'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#6B4E56]">المرحلة</div>
                    <div className="font-medium text-[#211014] mt-0.5">
                      {selectedItem.initiative_stage
                        ? INITIATIVE_STAGE_LABELS[selectedItem.initiative_stage]
                        : 'غير محدد'}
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
                  <p className="text-[#211014] leading-7 whitespace-pre-wrap bg-[#FAF6EF] rounded-xl p-3.5">
                    {selectedItem.initiative_summary || 'غير محدد'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#1C6B63]/20 p-5 space-y-4 text-sm">
                <h3 className="font-editorial text-xl font-bold text-[#1C6B63]">
                  تفاصيل الاهتمام
                </h3>
                {selectedItem.interested_project && (
                  <div className="rounded-xl bg-[#F1F7F6] border border-[#1C6B63]/25 p-3.5">
                    <div className="text-xs text-[#1C6B63] font-semibold">المشروع المختار</div>
                    <div className="font-bold text-[#15534D] mt-0.5">
                      {selectedItem.interested_project}
                    </div>
                  </div>
                )}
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
                    <span className="text-[#6B4E56]">لم يحدد مجالات إضافية</span>
                  )}
                </div>
                <div>
                  <div className="text-xs text-[#6B4E56]">أسلوب المشاركة</div>
                  <div className="font-medium text-[#211014] mt-0.5">
                    {selectedItem.participation_style
                      ? PARTICIPATION_STYLE_LABELS[selectedItem.participation_style]
                      : 'غير محدد'}
                  </div>
                </div>
                {selectedItem.notes && (
                  <div>
                    <div className="text-xs text-[#6B4E56] mb-1">ملاحظة المسجل</div>
                    <p className="text-[#211014] leading-7 whitespace-pre-wrap bg-[#FAF6EF] rounded-xl p-3.5">
                      {selectedItem.notes}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="bg-white rounded-2xl border border-[#E5DAC8] p-5 space-y-4">
              <h3 className="font-editorial text-xl font-bold text-[#320713]">
                المتابعة الإدارية
              </h3>

              <div>
                <label
                  htmlFor="edit_status"
                  className="block text-xs font-semibold text-[#5A3D45] mb-1.5"
                >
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
                <label
                  htmlFor="edit_notes"
                  className="block text-xs font-semibold text-[#5A3D45] mb-1.5"
                >
                  ملاحظات داخلية
                </label>
                <textarea
                  id="edit_notes"
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="أضف ملاحظات المتابعة..."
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
                  onClick={() => handleDeleteRegistration(selectedItem)}
                  disabled={deletingItem}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 text-red-700 hover:bg-red-50 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>حذف</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveDetails}
                  disabled={savingItem}
                  className="inline-flex items-center gap-2 rounded-full bg-[#320713] hover:bg-[#5A1224] text-[#FCF8F2] px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                  {savingItem ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>حفظ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Editor Slide-Over */}
      {projectFormOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setProjectFormOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-[#FCF8F2] h-full overflow-y-auto p-6 sm:p-8 shadow-2xl border-r border-[#E5DAC8] space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5DAC8] pb-4">
              <h2 className="font-editorial text-2xl font-bold text-[#320713]">
                {projectForm.id ? 'تعديل مشروع' : 'إضافة مشروع جديد'}
              </h2>
              <button
                type="button"
                onClick={() => setProjectFormOpen(false)}
                aria-label="إغلاق"
                className="w-9 h-9 rounded-full bg-[#EFE5D5] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#320713] mb-1.5">
                    اسم المشروع *
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) =>
                      setProjectForm((p) => ({ ...p, title: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#320713] mb-1.5">
                    اللقب المختصر (اختياري)
                  </label>
                  <input
                    type="text"
                    value={projectForm.subtitle}
                    onChange={(e) =>
                      setProjectForm((p) => ({ ...p, subtitle: e.target.value }))
                    }
                    placeholder="مثال: «أفق»"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#320713] mb-1.5">
                    التصنيف
                  </label>
                  <select
                    value={projectForm.category}
                    onChange={(e) =>
                      setProjectForm((p) => ({
                        ...p,
                        category: e.target.value as ProjectCategory,
                      }))
                    }
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="active">مشروع قائم</option>
                    <option value="growth">نمو وتوسع</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#320713] mb-1.5">
                    الترتيب
                  </label>
                  <input
                    type="number"
                    value={projectForm.sort_order}
                    onChange={(e) =>
                      setProjectForm((p) => ({
                        ...p,
                        sort_order: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-3 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#320713] mb-1.5">
                    المعرّف (Slug)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={projectForm.slug}
                    onChange={(e) =>
                      setProjectForm((p) => ({ ...p, slug: e.target.value }))
                    }
                    placeholder="auto-generated"
                    className="w-full rounded-xl border border-[#DFD1BC] bg-white px-3 py-2.5 text-sm text-right"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#320713] mb-1.5">
                  الوصف *
                </label>
                <textarea
                  rows={4}
                  required
                  value={projectForm.description}
                  onChange={(e) =>
                    setProjectForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#DFD1BC] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#320713] mb-1.5">
                  الأثر (للمشاريع القائمة)
                </label>
                <textarea
                  rows={3}
                  value={projectForm.impact}
                  onChange={(e) =>
                    setProjectForm((p) => ({ ...p, impact: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#DFD1BC] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#320713] cursor-pointer">
                <input
                  type="checkbox"
                  checked={projectForm.is_active}
                  onChange={(e) =>
                    setProjectForm((p) => ({ ...p, is_active: e.target.checked }))
                  }
                  className="rounded border-[#DFD1BC]"
                />
                <span>إظهار المشروع في الموقع العام</span>
              </label>

              {projectFeedback && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800">
                  {projectFeedback}
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={savingProject}
                  className="inline-flex items-center gap-2 rounded-full bg-[#320713] hover:bg-[#5A1224] text-[#FCF8F2] px-6 py-2.5 text-sm font-semibold cursor-pointer disabled:opacity-50"
                >
                  {savingProject ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>حفظ المشروع</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
