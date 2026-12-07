/**
 * TODO(phase-0): دادهٔ نمونهٔ صفحهٔ /ai-integrations.
 * مقدارها پس از استخراج از سایت مبدأ (docs/extracted/content.json) جایگزین شوند؛
 * ساختار typeها ثابت است. نام ماژول‌ها (FORESIGHT و ...) از سند آمده‌اند؛ متن و اعداد نمونه است.
 */

export const aiPageIntro = {
  eyebrow: 'AI Integrations',
  title: 'یکپارچه‌سازی هوش مصنوعی (AI Integrations)',
  description:
    'یکپارچه‌سازی‌های هوش مصنوعی که شیوهٔ کار صنایع را متحول می‌کند؛ از پیش‌بینی و اتوماسیون تا شخصی‌سازی و هماهنگی تیم‌ها.',
} as const;

export const partnerItems: readonly string[] = [
  'WooCommerce',
  'Magento',
  'BigCommerce',
  'Klaviyo',
  'Shopify',
  'Amazon',
  'AWS',
  'Azure',
];

export type AiMetric = { id: string; label: string; to: number; suffix: string };

export type AiModule = {
  id: string;
  code: string;
  subtitle: string;
  summary: string;
  features: readonly string[];
  metrics: readonly AiMetric[];
};

export const aiModules: readonly AiModule[] = [
  {
    id: 'foresight',
    code: 'FORESIGHT',
    subtitle: `Tomorrow's Merchant`,
    summary: 'پیش‌بینی تقاضا، موجودی و رفتار مشتری قبل از آنکه رخ بدهد.',
    features: ['پیش‌بینی فروش و تقاضا', 'هشدار کمبود موجودی', 'تحلیل روندهای فصلی'],
    metrics: [
      { id: 'accuracy', label: 'دقت پیش‌بینی', to: 92, suffix: '%' },
      { id: 'sku', label: 'هزار محصول', to: 40, suffix: 'K' },
      { id: 'stores', label: 'فروشگاه', to: 25, suffix: '+' },
    ],
  },
  {
    id: 'automation',
    code: 'AUTOMATION',
    subtitle: 'Silent Workshop',
    summary: 'فرآیندهای تکراری بدون دخالت دستی و با نظارت هوشمند انجام می‌شوند.',
    features: ['اتوماسیون سفارش و پشتیبانی', 'گزارش‌گیری خودکار', 'اتصال به ابزارهای موجود'],
    metrics: [
      { id: 'hours', label: 'ساعت صرفه‌جویی ماهانه', to: 120, suffix: '+' },
      { id: 'flows', label: 'جریان خودکار', to: 60, suffix: '+' },
      { id: 'errors', label: 'کاهش خطا', to: 70, suffix: '%' },
    ],
  },
  {
    id: 'personalization',
    code: 'PERSONALIZATION',
    subtitle: 'Guided Journey',
    summary: 'تجربه‌ای متناسب با هر کاربر بر اساس رفتار و نیاز او.',
    features: ['پیشنهاد محصول هوشمند', 'محتوای پویا', 'سفر مشتری هدایت‌شده'],
    metrics: [
      { id: 'conversion', label: 'افزایش تبدیل', to: 35, suffix: '%' },
      { id: 'segments', label: 'سگمنت', to: 18, suffix: '+' },
      { id: 'sessions', label: 'میلیون نشست', to: 3, suffix: 'M' },
    ],
  },
  {
    id: 'unity',
    code: 'UNITY',
    subtitle: 'Grand Council',
    summary: 'یکپارچه‌سازی تیم‌ها، داده‌ها و تصمیم‌ها در یک شورای هوشمند.',
    features: ['داشبورد مشترک مدیران', 'هماهنگی بین تیم‌ها', 'تصمیم‌گیری مبتنی بر داده'],
    metrics: [
      { id: 'teams', label: 'تیم متصل', to: 15, suffix: '+' },
      { id: 'sources', label: 'منبع داده', to: 30, suffix: '+' },
      { id: 'uptime', label: 'دردسترسی', to: 99, suffix: '%' },
    ],
  },
];

export const aiFaq: readonly { id: string; question: string; answer: string }[] = [
  {
    id: 'opportunities',
    question: 'چگونه فرصت‌های مناسب هوش مصنوعی را برای کسب‌وکار ما شناسایی می‌کنید؟',
    answer: 'با بررسی فرآیندهای فعلی، نقاط اصطکاک و داده‌های در دسترس شروع می‌کنیم؛ سپس فرصت‌ها را بر اساس اثر تجاری و سهولت پیاده‌سازی اولویت‌بندی می‌کنیم.',
  },
  {
    id: 'timeline',
    question: 'معمولاً یک پروژهٔ یکپارچه‌سازی چقدر طول می‌کشد؟',
    answer: 'بسته به دامنه، از چند هفته برای یک نمونهٔ اولیه تا چند ماه برای یکپارچه‌سازی کامل. زمان‌بندی دقیق پس از جلسهٔ شناسایی ارائه می‌شود.',
  },
  {
    id: 'data-security',
    question: 'امنیت و حریم خصوصی داده‌های ما چگونه تضمین می‌شود؟',
    answer: 'با کنترل دسترسی نقش‌محور، رمزنگاری داده در انتقال و ذخیره، و رعایت استانداردهای مرتبط مانند HIPAA در صورت نیاز.',
  },
  {
    id: 'existing-tools',
    question: 'آیا با ابزارهای موجود ما (مانند Shopify یا Klaviyo) کار می‌کنید؟',
    answer: 'بله، راه‌حل‌ها طوری طراحی می‌شوند که با پلتفرم‌های رایج متصل شوند و نیازی به جایگزینی ابزارهای فعلی نباشد.',
  },
  {
    id: 'measure-roi',
    question: 'بازگشت سرمایه را چگونه اندازه‌گیری می‌کنید؟',
    answer: 'قبل از شروع، شاخص‌های موفقیت (مانند کاهش زمان، افزایش تبدیل یا کاهش هزینه) را تعریف و بعد از انتشار به‌صورت منظم گزارش می‌دهیم.',
  },
  {
    id: 'support',
    question: 'پس از استقرار چه پشتیبانی‌ای انجام می‌شود؟',
    answer: 'پایش، بهینه‌سازی مدل‌ها و به‌روزرسانی‌های منظم در قالب یک قرارداد پشتیبانی انعطاف‌پذیر ارائه می‌شود.',
  },
];

export const aiCaseStudies: readonly {
  id: string;
  title: string;
  category: string;
  summary: string;
}[] = [
  { id: 'cs-1', title: 'Kinterak', category: 'پیش‌بینی تقاضا', summary: 'نمونه‌کار نمونه — شرح نهایی پس از استخراج محتوا.' },
  { id: 'cs-2', title: 'Turnie', category: 'اتوماسیون', summary: 'نمونه‌کار نمونه — شرح نهایی پس از استخراج محتوا.' },
  { id: 'cs-3', title: 'Hired Swift', category: 'شخصی‌سازی', summary: 'نمونه‌کار نمونه — شرح نهایی پس از استخراج محتوا.' },
  { id: 'cs-4', title: 'Climate Tracker Initiative', category: 'داده و داشبورد', summary: 'نمونه‌کار نمونه — شرح نهایی پس از استخراج محتوا.' },
];
