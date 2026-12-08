export type RegistrationType = 'interested' | 'initiative_owner';

export type RegistrationStatus =
  | 'new'
  | 'under_review'
  | 'contacted'
  | 'accepted'
  | 'archived';

export type ParticipationStyle =
  | 'events'
  | 'volunteering'
  | 'training'
  | 'partnership'
  | 'general';

export type InitiativeStage = 'idea' | 'in_development' | 'active_scaling';

export type ProjectCategory = 'active' | 'growth';

export interface ProjectRecord {
  id: number;
  slug: string;
  category: ProjectCategory;
  title: string;
  subtitle: string | null;
  description: string;
  impact: string | null;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Registration {
  id: number;
  reference_code: string;
  registration_type: RegistrationType;
  full_name: string;
  email: string;
  phone: string;
  city_country: string;
  interested_project: string | null;
  interests: string[];
  participation_style: ParticipationStyle | null;
  initiative_name: string | null;
  initiative_track: string | null;
  initiative_stage: InitiativeStage | null;
  initiative_summary: string | null;
  initiative_link: string | null;
  notes: string | null;
  status: RegistrationStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface RegistrationInsert {
  reference_code: string;
  registration_type: RegistrationType;
  full_name: string;
  email: string;
  phone: string;
  city_country: string;
  interested_project?: string | null;
  interests?: string[];
  participation_style?: ParticipationStyle | null;
  initiative_name?: string | null;
  initiative_track?: string | null;
  initiative_stage?: InitiativeStage | null;
  initiative_summary?: string | null;
  initiative_link?: string | null;
  notes?: string | null;
}

export const REGISTRATION_STATUS_META: Record<
  RegistrationStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'جديد',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  under_review: {
    label: 'قيد المراجعة',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  contacted: {
    label: 'تم التواصل',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  accepted: {
    label: 'مقبول',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  archived: {
    label: 'مؤرشف',
    badgeClass: 'bg-stone-100 text-stone-600 border-stone-200',
  },
};

export const PARTICIPATION_STYLE_LABELS: Record<ParticipationStyle, string> = {
  events: 'حضور الفعاليات والندوات',
  volunteering: 'التطوع والمشاركة المجتمعية',
  training: 'التدريب والتأهيل الثقافي',
  partnership: 'الدعم والشراكات المؤسسية',
  general: 'متابعة مبادرات البيت الثقافي',
};

export const INITIATIVE_STAGE_LABELS: Record<InitiativeStage, string> = {
  idea: 'فكرة أولية',
  in_development: 'قيد التطوير والتجربة',
  active_scaling: 'مبادرة قائمة تبحث عن توسّع',
};
