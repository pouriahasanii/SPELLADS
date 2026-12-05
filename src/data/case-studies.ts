/**
 * TODO(phase-0): لینک Drive هر کیس‌استادی (driveUrl) و دسته‌بندی‌های واقعی از سایت مبدأ استخراج شود.
 * نام کیس‌استادی‌ها از سند آمده‌اند؛ دسته‌بندی، شرح و برچسب‌ها نمونه هستند.
 */

export const caseStudiesIntro = {
  eyebrow: 'Case Studies',
  title: 'نمونه‌کارها',
  description:
    'نمونه‌هایی از پروژه‌هایی که با ترکیب تفکر ماندگار و توسعهٔ شتاب‌یافته ساخته‌ایم.',
} as const;

export type CaseCategory = { id: string; label: string };

export const caseCategories: readonly CaseCategory[] = [
  { id: 'all', label: 'همه' },
  { id: 'web', label: 'وب' },
  { id: 'mobile', label: 'موبایل' },
  { id: 'ai', label: 'هوش مصنوعی' },
  { id: 'data', label: 'داده' },
];

export type CaseStudy = {
  id: string;
  title: string;
  category: Exclude<CaseCategory['id'], 'all'>;
  summary: string;
  tags: readonly string[];
  driveUrl?: string;
};

const SUMMARY_PLACEHOLDER = 'شرح نهایی کیس‌استادی پس از استخراج محتوا اینجا قرار می‌گیرد.';

export const caseStudies: readonly CaseStudy[] = [
  {
    id: 'kinterak',
    title: 'Kinterak',
    category: 'mobile',
    summary: SUMMARY_PLACEHOLDER,
    tags: ['iOS', 'Android'],
  },
  {
    id: 'turnie',
    title: 'Turnie',
    category: 'web',
    summary: SUMMARY_PLACEHOLDER,
    tags: ['Node.js', 'MongoDB'],
  },
  {
    id: 'hired-swift',
    title: 'Hired Swift',
    category: 'ai',
    summary: SUMMARY_PLACEHOLDER,
    tags: ['RAG', 'LLM'],
  },
  {
    id: 'climate-tracker',
    title: 'Climate Tracker Initiative',
    category: 'data',
    summary: SUMMARY_PLACEHOLDER,
    tags: ['Dashboard', 'API'],
  },
];
