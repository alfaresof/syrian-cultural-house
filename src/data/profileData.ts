import type { ProjectRecord } from '../lib/types';

export interface ValueItem {
  title: string;
  description: string;
}

export interface AchievementMetric {
  value: string;
  label: string;
}

export interface PartnershipType {
  type: string;
  description: string;
  addedValue: string;
}

export const SITE_INFO = {
  nameAr: 'البيت الثقافي السوري',
  nameEn: 'Syrian Cultural House',
  tagline: 'رؤية للابتكار والاستثمار الثقافي',
  email: 'info@cultural-sy.com',
  phone: '+9665567275',
  websiteLabel: 'cultural.sy',
  socials: [
    { label: '@cultural.sy', href: 'https://instagram.com/cultural.sy' },
    { label: '@sy_cultural', href: 'https://x.com/sy_cultural' },
  ],
};

// Rewritten with ux-araby clarity while preserving every institutional fact
export const ISHRAQA_TEXT =
  'ننطلق من إيمانٍ بدور الثقافة في تشكيل الوعي وتعزيز الهوية وبناء جسور التواصل الحضاري. نطوّر المشهد الثقافي السوري ونرسّخ حضوره محلياً ودولياً، عبر مبادرات وبرامج مستدامة تدعم الاقتصاد الإبداعي.';

export const ABOUT_TEXT =
  'البيت الثقافي السوري مؤسسة ثقافية مستقلة تمكّن الإبداع السوري وتقدّم الثقافة السورية قوةً ناعمة فاعلة دولياً. نحتضن المشاريع الثقافية ونطوّرها ضمن فهم معاصر يواكب التحولات، ويعكس خصوصية الثقافة السورية داخل سوريا وخارجها.';

export const VISION_TEXT =
  'أن يكون البيت الثقافي السوري مرجعاً فاعلاً يعيد تشكيل الوعي الثقافي، ويعزّز حضور الثقافة السورية إقليمياً ودولياً.';

export const MISSION_TEXT =
  'نُمكّن الإبداع السوري ونطوّره ضمن منظومة ثقافية متكاملة تعزّز الهوية، وتفعّل الشراكات، وتدعم الاقتصاد الإبداعي.';

export const VALUES: ValueItem[] = [
  {
    title: 'الأصالة والانتماء',
    description: 'نحفظ الجذور الثقافية السورية العريقة ونعيد تقديم الهوية الوطنية بوعي معاصر.',
  },
  {
    title: 'الإبداع',
    description: 'ندعم الأفكار الثقافية المبتكرة ونفعّل الرموز الثقافية السورية.',
  },
  {
    title: 'التمكين',
    description: 'ندرّب المبدعين ونرافقهم لتطوير مهاراتهم وتحويل أفكارهم إلى مشاريع.',
  },
  {
    title: 'الانفتاح',
    description: 'نبني جسور التبادل المعرفي والثقافي مع الحضارات الأخرى.',
  },
  {
    title: 'الاحترافية',
    description: 'نلتزم أعلى معايير الجودة في العمل الثقافي والإداري.',
  },
];

export const ACHIEVEMENT_METRICS: AchievementMetric[] = [
  { value: '+٢٠', label: 'طلب احتضان مبادرات ثقافية' },
  { value: '٥', label: 'شراكات مؤسسية قيد التطوير' },
  { value: '+١٠٬٠٠٠', label: 'زائر ومشارك' },
  { value: '+١٠٠', label: 'عضو مؤسس' },
  { value: '١', label: 'عام من العمل الثقافي' },
  { value: '+٢٠٠ ألف', label: 'وصول رقمي' },
];

export const INITIAL_INDICATORS: string[] = [
  'إطلاق رسمي برعاية وزارة الثقافة وتوقيع اتفاقية شراكة استراتيجية.',
  'حضور جماهيري واسع في أول مشاركة ضمن معرض دمشق الدولي للكتاب.',
  'استقبال أكثر من ٢٠ مبادرة ثقافية جاهزة للاحتضان والتطوير.',
  'تفاعل مؤسسي من وفود ثقافية ورسمية من مختلف المحافظات السورية.',
  'تأسيس نواة مجتمعية تضم أكثر من ٣٠٠ شخصية فاعلة ضمن «أصدقاء البيت الثقافي».',
  'إطلاق الهوية الرقمية ومنصات التواصل لتوسيع الحضور الثقافي.',
  'تطوير ٤ شراكات مؤسسية مع جهات ثقافية سورية وعربية.',
];

// Fallback seed matching public.projects in Supabase
export const DEFAULT_PROJECTS: ProjectRecord[] = [
  {
    id: 1,
    slug: 'al-murshid-al-lughawi',
    category: 'active',
    title: 'المرشد اللغوي',
    subtitle: null,
    description:
      'منصة تدريب وتأهيل تعدّ رواد الثقافة ومديري المشاريع عبر برامج متخصصة في الإدارة والريادة الثقافية والاقتصاد الإبداعي.',
    impact:
      'يوحّد المعايير اللغوية في المحتوى السوري، ويدعم الهوية اللغوية المتنوعة، ويقدّم خدمة أساسية للأفراد والمؤسسات لجودة التواصل.',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 2,
    slug: 'al-sharik-al-thaqafi',
    category: 'active',
    title: 'الشريك الثقافي',
    subtitle: null,
    description:
      'مبادرة تنقل الفنون والآداب إلى المقاهي والأماكن العامة عبر أمسيات شعرية وندوات فكرية وورش إبداعية تجمع المبدعين بالجمهور.',
    impact:
      'يقرّب الفن من الحياة اليومية، ويعزّز التفاعل المجتمعي، ويفتح للمبدعين منصات حوار مباشرة خارج القوالب التقليدية.',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 3,
    slug: 'ofoq-academy',
    category: 'active',
    title: 'الأكاديمية الثقافية',
    subtitle: '«أفق»',
    description:
      'منصة تدريب متخصصة في الفكر والثقافة والإبداع وريادة الأعمال الثقافية، تمكّن المشاركين من بناء مشاريع ثقافية مبتكرة.',
    impact:
      'تسدّ فجوة التدريب المتخصص وتعدّ جيلاً جديداً يحوّل الأفكار الإبداعية إلى مشاريع ذات جدوى اقتصادية وأثر اجتماعي.',
    sort_order: 3,
    is_active: true,
  },
  {
    id: 4,
    slug: 'athar-marketing',
    category: 'growth',
    title: 'مشروع التسويق والانتشار الثقافي',
    subtitle: '«أثر»',
    description:
      'مشروع يبني العلامة الثقافية السورية عبر استراتيجيات تسويق تعزّز حضورها وتربطها بالسياحة الثقافية والاقتصاد الإبداعي.',
    impact: null,
    sort_order: 4,
    is_active: true,
  },
  {
    id: 5,
    slug: 'ishraq-incubator',
    category: 'growth',
    title: 'حاضنة الإبداع الثقافي',
    subtitle: '«إشراق»',
    description:
      'ذراع البيت لاحتضان المشاريع الثقافية الناشئة في سوريا عبر مسرّعة أعمال ودعم مالي لإنتاج محتوى رقمي مبتكر.',
    impact: null,
    sort_order: 5,
    is_active: true,
  },
  {
    id: 6,
    slug: 'strategic-observatory',
    category: 'growth',
    title: 'المرصد الاستراتيجي للثقافة السورية',
    subtitle: null,
    description:
      'مشروع بحثي يرصد حضور الثقافة السورية خارج البلاد، ويصدر دراسات وتوصيات تدعم التخطيط وصناعة القرار الثقافي الدولي.',
    impact: null,
    sort_order: 6,
    is_active: true,
  },
  {
    id: 7,
    slug: 'nassaj-writers',
    category: 'growth',
    title: 'حاضنة الكتّاب الناشئين',
    subtitle: '«نسّاج»',
    description:
      'برنامج يعدّ الكتّاب الناشئين ويدرّبهم ويرافقهم من مرحلة الكتابة الإبداعية حتى النشر والاحتضان.',
    impact: null,
    sort_order: 7,
    is_active: true,
  },
  {
    id: 8,
    slug: 'jawl-tourism',
    category: 'growth',
    title: 'مشروع السياحة الثقافية',
    subtitle: '«جول»',
    description:
      'رحلات ثقافية وتاريخية داخل مناطق سوريا، وبرامج زيارات مخصصة للوفود الدبلوماسية وطلاب المدارس.',
    impact: null,
    sort_order: 8,
    is_active: true,
  },
  {
    id: 9,
    slug: 'nawl-costumes',
    category: 'growth',
    title: 'مشروع توثيق الأزياء السورية',
    subtitle: '«نول»',
    description:
      'مشروع يوثّق الأزياء السورية التراثية ويحيي ما اندثر منها عبر البحث الميداني وورش العمل والمعارض.',
    impact: null,
    sort_order: 9,
    is_active: true,
  },
  {
    id: 10,
    slug: 'digital-library',
    category: 'growth',
    title: 'الأتمتة الرقمية للمكتبة السورية',
    subtitle: null,
    description:
      'مشروع يؤرشف المكتبة الثقافية السورية رقمياً ويتيحها للجمهور عبر منصات منظمة تضمن حفظها وسهولة الوصول إليها.',
    impact: null,
    sort_order: 10,
    is_active: true,
  },
  {
    id: 11,
    slug: 'cultural-diplomacy',
    category: 'growth',
    title: 'الدبلوماسية الثقافية السورية',
    subtitle: null,
    description:
      'مشروع يعزّز حضور الثقافة السورية في المحافل الدولية ويدمجها ركيزةً في العمل الدبلوماسي.',
    impact: null,
    sort_order: 11,
    is_active: true,
  },
  {
    id: 12,
    slug: 'syrian-house-dialogue',
    category: 'growth',
    title: 'البيت السوري للحوار',
    subtitle: null,
    description:
      'مساحة تُبرز الكفاءات الثقافية والإبداعية السورية في الخارج وتفتح جسور التقاء حضاري مع الثقافات الأخرى.',
    impact: null,
    sort_order: 12,
    is_active: true,
  },
];

export const PARTNERSHIPS: PartnershipType[] = [
  {
    type: 'الشراكة الاستراتيجية',
    description: 'دعم شامل لبرامج البيت الثقافي ومشاريعه، ومشاركة في صياغة الرؤى المستقبلية.',
    addedValue:
      'حضور مؤسسي رائد، ومسؤولية مجتمعية واضحة، وسمعة راسخة كداعم للثقافة السورية.',
  },
  {
    type: 'الشراكة البرامجية',
    description:
      'تمويل برامج محددة مثل أكاديمية «أفق» أو «المرشد اللغوي» أو «الشريك الثقافي».',
    addedValue:
      'ارتباط مباشر بمشاريع ذات أثر ملموس، ووصول دقيق إلى جمهور ثقافي مستهدف.',
  },
  {
    type: 'الشراكة المعرفية',
    description: 'تقديم الخبرات والاستشارات والتدريب، وتبادل الموارد الفكرية والبشرية.',
    addedValue:
      'تعزيز القدرات الداخلية وبناء شبكة علاقات مع الكفاءات الثقافية السورية.',
  },
  {
    type: 'الاستثمار الثقافي',
    description:
      'استثمار في مشاريع ذات جدوى اقتصادية وعائد اجتماعي مثل رقمنة التراث وإنتاج المحتوى.',
    addedValue:
      'عائد مالي واجتماعي، ومحفظة استثمارية ذات قيمة ثقافية تدعم الاقتصاد الإبداعي.',
  },
  {
    type: 'الشراكة الإعلامية',
    description:
      'تغطية إعلامية للبرامج والفعاليات، وإنتاج محتوى ثقافي مشترك يوسّع الوصول والتأثير.',
    addedValue:
      'ظهور إعلامي أوسع، ومكانة مؤسسية أقوى لدى المهتمين بالشأن الثقافي داخل سوريا وخارجها.',
  },
];

export const INTEREST_OPTIONS: string[] = [
  'الفعاليات والمعارض الثقافية',
  'الأكاديمية الثقافية «أفق»',
  'الشريك الثقافي',
  'المرشد اللغوي',
  'توثيق الأزياء السورية «نول»',
  'السياحة الثقافية «جول»',
  'التطوع والمشاركة المجتمعية',
  'الشراكات والاستثمار الثقافي',
];

export const INITIATIVE_TRACK_OPTIONS: string[] = [
  'الاستثمار الثقافي',
  'الدبلوماسية الثقافية والحضور الدولي',
  'التدريب والاستشارات الثقافية',
  'الفعاليات والمعارض الثقافية',
  'التقنية الثقافية والمحتوى الرقمي',
  'الأدب والنشر والكتابة الإبداعية',
  'الفنون والتراث والأزياء السورية',
  'المبادرات المجتمعية والشراكات',
  'أخرى',
];

// Hidden admin portal path — omitted from all public navigation links
const rawAdminPath = import.meta.env.VITE_ADMIN_PATH?.trim() || '/portal-sch-9x4k';
export const HIDDEN_ADMIN_PATH = rawAdminPath.startsWith('/') ? rawAdminPath : `/${rawAdminPath}`;

export function formatProjectLabel(project: Pick<ProjectRecord, 'title' | 'subtitle'>): string {
  return project.subtitle ? `${project.title} ${project.subtitle}` : project.title;
}
