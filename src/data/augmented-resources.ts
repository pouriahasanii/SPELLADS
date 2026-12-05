/**
 * TODO(phase-0): دادهٔ نمونهٔ صفحهٔ /augmented-resources — پس از استخراج از سایت مبدأ جایگزین شود.
 * نقش‌ها، مراحل و پرسش‌ها نمونه هستند.
 */

export const resourcesIntro = {
  eyebrow: 'Augmented Resources',
  title: 'نیروی انسانی تقویت‌شده (Augmented Resources)',
  description:
    'متخصصان ما مستقیماً به تیم شما می‌پیوندند تا بدون زمان استخدام طولانی، ظرفیت تولید شما را افزایش دهند.',
} as const;

export type ResourceRole = {
  id: string;
  title: string;
  description: string;
  skills: readonly string[];
};

export const resourceRoles: readonly ResourceRole[] = [
  { id: 'frontend', title: 'Frontend Engineer', description: 'توسعهٔ رابط‌های کاربری سریع، دسترس‌پذیر و قابل نگهداری.', skills: ['React', 'Next.js', 'TypeScript'] },
  { id: 'backend', title: 'Backend Engineer', description: 'طراحی API و سرویس‌های مقیاس‌پذیر با تمرکز بر امنیت.', skills: ['Node.js', 'PostgreSQL', 'Cloud'] },
  { id: 'ai', title: 'AI / ML Engineer', description: 'ساخت و استقرار مدل‌ها و چرخه‌های داده برای محصول.', skills: ['Python', 'LLM', 'RAG'] },
  { id: 'design', title: 'UI/UX Designer', description: 'طراحی تجربه و سیستم طراحی مبتنی بر پژوهش کاربر.', skills: ['Figma', 'Design System', 'Prototyping'] },
  { id: 'qa', title: 'QA & DevOps', description: 'تضمین کیفیت و تحویل پایدار با خط لوله‌های CI/CD.', skills: ['Testing', 'CI/CD', 'Monitoring'] },
];

export const engagementSteps: readonly { id: string; label: string; title: string; body: string }[] = [
  { id: 'brief', label: '01', title: 'بریف نیاز', body: 'نقش‌ها، مهارت‌ها و زمان مورد نیاز شما را مشخص می‌کنیم.' },
  { id: 'match', label: '02', title: 'معرفی متخصصان', body: 'نامزدهای مناسب معرفی می‌شوند و شما مصاحبه می‌کنید.' },
  { id: 'onboard', label: '03', title: 'آنبوردینگ', body: 'متخصص در ابزارها و روش کاری تیم شما مستقر می‌شود.' },
  { id: 'scale', label: '04', title: 'مقیاس‌دهی', body: 'با تغییر نیاز، نیروها را اضافه یا کم می‌کنیم.' },
];

export const resourcesFaq: readonly { id: string; question: string; answer: string }[] = [
  { id: 'contract', question: 'حداقل مدت همکاری چقدر است؟', answer: 'مدت و شرایط قرارداد بسته به نقش و نیاز پروژه تعیین می‌شود و در متن نهایی جایگزین خواهد شد.' },
  { id: 'ownership', question: 'مالکیت کد و داده با کیست؟', answer: 'مالکیت خروجی‌ها طبق قرارداد به شما منتقل می‌شود؛ متن دقیق بعد از استخراج محتوا تکمیل می‌شود.' },
  { id: 'replace', question: 'اگر متخصص مناسب نبود چه می‌شود؟', answer: 'امکان جایگزینی در بازهٔ زمانی کوتاه و بدون هزینهٔ اضافه مطرح می‌شود (شرایط نهایی پس از تأیید برند).' },
];
