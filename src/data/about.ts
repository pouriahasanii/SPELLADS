/**
 * TODO(phase-0): دادهٔ نمونهٔ صفحهٔ /about — مقدارها پس از استخراج از سایت مبدأ جایگزین شوند.
 * مقادیر شمارنده‌ها (Est. / Clients / Experts) در DOM مبدأ صفر هستند و مقدار واقعی در JS است.
 * نام اعضای تیم و شعارهای لاتین از سند آمده‌اند؛ سمت‌ها، بیوها و اعداد نمونه هستند.
 */

export const aboutIntro = {
  eyebrow: 'About',
  title: 'درباره ما',
  description:
    'داستان ما از این باور شروع شد که تفکر ماندگار و توسعهٔ شتاب‌یافته می‌توانند کنار هم باشند.',
} as const;

export type AboutStat = { id: string; label: string; to: number; suffix: string };

export const aboutStats: readonly AboutStat[] = [
  { id: 'est', label: 'سال تأسیس (Est.)', to: 2020, suffix: '' },
  { id: 'clients', label: 'مشتری (Clients)', to: 40, suffix: '+' },
  { id: 'experts', label: 'متخصص (Experts)', to: 25, suffix: '+' },
];

export type FoundingStep = { id: string; label: string; title: string; body: string };

export const foundingSteps: readonly FoundingStep[] = [
  { id: 'idea', label: '01', title: 'ایده', body: 'شکل‌گیری باور اولیه: هوش مصنوعی می‌تواند مسیر ساخت محصول را کوتاه کند.' },
  { id: 'team', label: '02', title: 'تیم‌سازی', body: 'گرد هم آمدن طراحان، مهندسان و متخصصان داده در یک تیم کوچک و تمرکزیافته.' },
  { id: 'projects', label: '03', title: 'نخستین پروژه‌ها', body: 'تجربه واقعی با مشتریان و ساخت رویه‌های کاری قابل تکرار.' },
  { id: 'growth', label: '04', title: 'رشد', body: 'گسترش خدمات، ماژول‌های هوش مصنوعی و شراکت‌های بلندمدت.' },
];

export type Principle = {
  id: string;
  motto: string;
  translation: string;
  body: string;
};

export const principles: readonly Principle[] = [
  {
    id: 'lux',
    motto: 'Lux per Intelligentiam',
    translation: 'روشنایی از رهگذر هوشمندی',
    body: 'همهٔ تصمیم‌های ما از فهم عمیق مسئله شروع می‌شود؛ هوش مصنوعی ابزار است، نه جایگزین قضاوت انسانی.',
  },
  {
    id: 'visio',
    motto: 'Visio in Futurum',
    translation: 'چشم‌اندازی به سوی آینده',
    body: 'محصولات را طوری می‌سازیم که فردا هم مقیاس‌پذیر، قابل نگهداری و مناسب نیازهای جدید باشند.',
  },
];

export type TeamMember = { id: string; name: string; role: string; bio: string };

const ROLE_PLACEHOLDER = 'سمت پس از استخراج جایگزین می‌شود';
const BIO_PLACEHOLDER = 'بیوگرافی واقعی پس از استخراج از سایت مبدأ اینجا قرار می‌گیرد.';

export const team: readonly TeamMember[] = [
  { id: 'abdullah-rashid', name: 'Abdullah Rashid', role: ROLE_PLACEHOLDER, bio: BIO_PLACEHOLDER },
  { id: 'ahmed-raza', name: 'Ahmed Raza', role: ROLE_PLACEHOLDER, bio: BIO_PLACEHOLDER },
  { id: 'hamza-iqbal', name: 'Hamza Iqbal', role: ROLE_PLACEHOLDER, bio: BIO_PLACEHOLDER },
];
