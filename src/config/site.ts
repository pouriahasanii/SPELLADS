const email = 'hello@spellads.com'; // TODO(brand): دامنه و ایمیل نهایی SPELLADS را تأیید کنید

export const siteConfig = {
  name: 'SPELLADS',
  // TODO(phase-0): دامنهٔ موقت؛ پس از تأیید دامنهٔ نهایی (یا آدرس استقرار) جایگزین شود. برای metadataBase، sitemap و robots استفاده می‌شود.
  url: 'https://spellads.com',
  tagline: 'ما برای آینده می‌سازیم',
  description:
    'ما به شما کمک می‌کنیم برای آینده بسازید؛ توسعه‌ی نرم‌افزار، یکپارچه‌سازی هوش مصنوعی و منابع افزوده.',
  email,
  // TODO(brand): آدرس فیزیکی نهایی SPELLADS؛ تا زمان تأیید، در فوتر نمایش داده نمی‌شود
  address: '' as string,
  // TODO(brand): لینک رزرو جلسهٔ نهایی (مثلاً Calendly) جایگزین mailto شود
  bookCallUrl: `mailto:${email}?subject=${encodeURIComponent('درخواست رزرو جلسه مشاوره')}`,
  bookCallLabel: 'رزرو جلسه',
} as const;

export type NavItem = {
  id: string;
  label: string;
  href: string;
  sectionId?: string;
  pathPrefix?: string;
};

export type LinkItem = {
  label: string;
  href: string;
};

/** ترتیب آرایه = ترتیب RTL (اولین آیتم در راست‌ترین موقعیت). */
export const navItems: readonly NavItem[] = [
  {
    id: 'projects',
    label: 'پروژه‌ها',
    href: '/#project-section',
    sectionId: 'project-section',
  },
  {
    id: 'case-studies',
    label: 'نمونه‌کارها',
    href: '/case-studies#case-studies-home',
    pathPrefix: '/case-studies',
  },
  {
    id: 'testimonials',
    label: 'دیدگاه مشتریان',
    href: '/#testimonials',
    sectionId: 'testimonials',
  },
  {
    id: 'services',
    label: 'خدمات',
    href: '/#services',
    sectionId: 'services',
  },
];

export const quickLinks: readonly LinkItem[] = [
  { label: 'نمونه‌کارها', href: '/case-studies' },
  { label: 'منابع افزوده', href: '/augmented-resources' },
  { label: 'یکپارچه‌سازی هوش مصنوعی', href: '/ai-integrations' },
  { label: 'درباره ما', href: '/about' },
  { label: 'تماس با ما', href: `mailto:${email}` },
];

export const legalLinks: readonly LinkItem[] = [
  { label: 'سیاست حفظ حریم خصوصی', href: '/privacy-policy' },
  { label: 'قوانین و مقررات', href: '/terms-and-conditions' },
];

/** TODO(brand): لینک‌های رسمی شبکه‌های اجتماعی SPELLADS پس از تأیید اینجا اضافه شود. */
export const socialLinks: readonly LinkItem[] = [];
