-- Syrian Cultural House (البيت الثقافي السوري)
-- Full Supabase Schema: projects + registrations with strict RLS & indexes

-- 1. Projects table (publicly readable when active; admin-managed via hidden dashboard)
create table if not exists public.projects (
  id bigint generated always as identity primary key,
  slug text not null unique,
  category text not null check (category in ('active', 'growth')),
  title text not null check (char_length(trim(title)) >= 2 and char_length(title) <= 180),
  subtitle text check (subtitle is null or char_length(subtitle) <= 120),
  description text not null check (char_length(trim(description)) >= 10 and char_length(description) <= 2000),
  impact text check (impact is null or char_length(impact) <= 1500),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_category_sort_idx
  on public.projects (category, sort_order asc, id asc)
  where is_active = true;

-- 2. Registrations table (interested visitors, project interest leads, partnership inquiries, initiative owners)
create table if not exists public.registrations (
  id bigint generated always as identity primary key,
  reference_code text not null unique default ('SCH-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  registration_type text not null check (registration_type in ('interested', 'initiative_owner')),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 160),
  email text not null check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$' and char_length(email) <= 254),
  phone text not null check (char_length(trim(phone)) >= 6 and char_length(phone) <= 40),
  city_country text not null check (char_length(trim(city_country)) >= 2 and char_length(city_country) <= 120),

  -- Fields for 'interested' (مهتم بالمبادرات)
  interested_project text check (interested_project is null or char_length(interested_project) <= 200),
  interests text[] not null default '{}',
  participation_style text check (
    participation_style is null
    or participation_style in ('events', 'volunteering', 'training', 'partnership', 'general')
  ),

  -- Fields for 'initiative_owner' (صاحب مبادرة)
  initiative_name text check (initiative_name is null or char_length(initiative_name) <= 200),
  initiative_track text check (initiative_track is null or char_length(initiative_track) <= 120),
  initiative_stage text check (
    initiative_stage is null
    or initiative_stage in ('idea', 'in_development', 'active_scaling')
  ),
  initiative_summary text check (initiative_summary is null or char_length(initiative_summary) <= 2500),
  initiative_link text check (initiative_link is null or char_length(initiative_link) <= 500),

  -- Submitter notes
  notes text check (notes is null or char_length(notes) <= 1500),

  -- Admin workflow
  status text not null default 'new' check (status in ('new', 'under_review', 'contacted', 'accepted', 'archived')),
  admin_notes text check (admin_notes is null or char_length(admin_notes) <= 2000),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint registrations_initiative_fields_required check (
    registration_type <> 'initiative_owner'
    or (
      initiative_name is not null
      and char_length(trim(initiative_name)) >= 2
      and initiative_summary is not null
      and char_length(trim(initiative_summary)) >= 10
    )
  )
);

-- Upgrade path if registrations already existed without interested_project
alter table public.registrations
  add column if not exists interested_project text check (interested_project is null or char_length(interested_project) <= 200);

create index if not exists registrations_created_at_idx
  on public.registrations (created_at desc);

create index if not exists registrations_type_created_at_idx
  on public.registrations (registration_type, created_at desc);

create index if not exists registrations_status_created_at_idx
  on public.registrations (status, created_at desc);

create index if not exists registrations_interested_project_idx
  on public.registrations (interested_project)
  where interested_project is not null;

-- Automatic updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row
  execute function public.set_updated_at();

drop trigger if exists trg_registrations_updated_at on public.registrations;
create trigger trg_registrations_updated_at
  before update on public.registrations
  for each row
  execute function public.set_updated_at();

-- Explicit Data API privileges
grant usage on schema public to anon, authenticated;

revoke all on table public.projects from anon, authenticated;
grant select on table public.projects to anon, authenticated;
grant insert, update, delete on table public.projects to authenticated;
grant usage, select on sequence public.projects_id_seq to authenticated;

revoke all on table public.registrations from anon, authenticated;
grant insert on table public.registrations to anon, authenticated;
grant select, update, delete on table public.registrations to authenticated;
grant usage, select on sequence public.registrations_id_seq to anon, authenticated;

-- Enable Row Level Security on all public tables
alter table public.projects enable row level security;
alter table public.registrations enable row level security;

-- Projects RLS policies
drop policy if exists "public_select_active_projects" on public.projects;
create policy "public_select_active_projects"
  on public.projects
  for select
  to anon, authenticated
  using (
    is_active = true
    or (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

drop policy if exists "admins_insert_projects" on public.projects;
create policy "admins_insert_projects"
  on public.projects
  for insert
  to authenticated
  with check (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

drop policy if exists "admins_update_projects" on public.projects;
create policy "admins_update_projects"
  on public.projects
  for update
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  )
  with check (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

drop policy if exists "admins_delete_projects" on public.projects;
create policy "admins_delete_projects"
  on public.projects
  for delete
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

-- Registrations RLS policies
drop policy if exists "public_insert_registrations" on public.registrations;
create policy "public_insert_registrations"
  on public.registrations
  for insert
  to anon, authenticated
  with check (
    status = 'new'
    and admin_notes is null
  );

drop policy if exists "admins_select_registrations" on public.registrations;
create policy "admins_select_registrations"
  on public.registrations
  for select
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

drop policy if exists "admins_update_registrations" on public.registrations;
create policy "admins_update_registrations"
  on public.registrations
  for update
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  )
  with check (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

drop policy if exists "admins_delete_registrations" on public.registrations;
create policy "admins_delete_registrations"
  on public.registrations
  for delete
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

-- Seed all 12 official cultural house projects (idempotent upsert)
insert into public.projects (slug, category, title, subtitle, description, impact, sort_order, is_active)
values
  (
    'al-murshid-al-lughawi',
    'active',
    'المرشد اللغوي',
    null,
    'منصة تدريب وتأهيل تعدّ رواد الثقافة ومديري المشاريع عبر برامج متخصصة في الإدارة والريادة الثقافية والاقتصاد الإبداعي.',
    'يوحّد المعايير اللغوية في المحتوى السوري، ويدعم الهوية اللغوية المتنوعة، ويقدّم خدمة أساسية للأفراد والمؤسسات لجودة التواصل.',
    1,
    true
  ),
  (
    'al-sharik-al-thaqafi',
    'active',
    'الشريك الثقافي',
    null,
    'مبادرة تنقل الفنون والآداب إلى المقاهي والأماكن العامة عبر أمسيات شعرية وندوات فكرية وورش إبداعية تجمع المبدعين بالجمهور.',
    'يقرب الفن من الحياة اليومية، ويعزّز التفاعل المجتمعي، ويفتح للمبدعين منصات حوار مباشرة خارج القوالب التقليدية.',
    2,
    true
  ),
  (
    'ofoq-academy',
    'active',
    'الأكاديمية الثقافية',
    '«أفق»',
    'منصة تدريب متخصصة في الفكر والثقافة والإبداع وريادة الأعمال الثقافية، تمكّن المشاركين من بناء مشاريع ثقافية مبتكرة.',
    'تسدّ فجوة التدريب المتخصص وتعدّ جيلاً جديداً يحوّل الأفكار الإبداعية إلى مشاريع ذات جدوى اقتصادية وأثر اجتماعي.',
    3,
    true
  ),
  (
    'athar-marketing',
    'growth',
    'مشروع التسويق والانتشار الثقافي',
    '«أثر»',
    'مشروع يبني العلامة الثقافية السورية عبر استراتيجيات تسويق تعزّز حضورها وتربطها بالسياحة الثقافية والاقتصاد الإبداعي.',
    null,
    4,
    true
  ),
  (
    'ishraq-incubator',
    'growth',
    'حاضنة الإبداع الثقافي',
    '«إشراق»',
    'ذراع البيت لاحتضان المشاريع الثقافية الناشئة في سوريا عبر مسرّعة أعمال ودعم مالي لإنتاج محتوى رقمي مبتكر.',
    null,
    5,
    true
  ),
  (
    'strategic-observatory',
    'growth',
    'المرصد الاستراتيجي للثقافة السورية',
    null,
    'مشروع بحثي يرصد حضور الثقافة السورية خارج البلاد، ويصدر دراسات وتوصيات تدعم التخطيط وصناعة القرار الثقافي الدولي.',
    null,
    6,
    true
  ),
  (
    'nassaj-writers',
    'growth',
    'حاضنة الكتّاب الناشئين',
    '«نسّاج»',
    'برنامج يعدّ الكتّاب الناشئين ويدرّبهم ويرافقهم من مرحلة الكتابة الإبداعية حتى النشر والاحتضان.',
    null,
    7,
    true
  ),
  (
    'jawl-tourism',
    'growth',
    'مشروع السياحة الثقافية',
    '«جول»',
    'رحلات ثقافية وتاريخية داخل مناطق سوريا، وبرامج زيارات مخصصة للوفود الدبلوماسية وطلاب المدارس.',
    null,
    8,
    true
  ),
  (
    'nawl-costumes',
    'growth',
    'مشروع توثيق الأزياء السورية',
    '«نول»',
    'مشروع يوثّق الأزياء السورية التراثية ويحيي ما اندثر منها عبر البحث الميداني وورش العمل والمعارض.',
    null,
    9,
    true
  ),
  (
    'digital-library',
    'growth',
    'الأتمتة الرقمية للمكتبة السورية',
    null,
    'مشروع يؤرشف المكتبة الثقافية السورية رقمياً ويتيحها للجمهور عبر منصات منظمة تضمن حفظها وسهولة الوصول إليها.',
    null,
    10,
    true
  ),
  (
    'cultural-diplomacy',
    'growth',
    'الدبلوماسية الثقافية السورية',
    null,
    'مشروع يعزّز حضور الثقافة السورية في المحافل الدولية ويدمجها ركيزةً في العمل الدبلوماسي.',
    null,
    11,
    true
  ),
  (
    'syrian-house-dialogue',
    'growth',
    'البيت السوري للحوار',
    null,
    'مساحة تُبرز الكفاءات الثقافية والإبداعية السورية في الخارج وتفتح جسور التقاء حضاري مع الثقافات الأخرى.',
    null,
    12,
    true
  )
on conflict (slug) do update set
  category = excluded.category,
  title = excluded.title,
  subtitle = excluded.subtitle,
  description = excluded.description,
  impact = excluded.impact,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;
