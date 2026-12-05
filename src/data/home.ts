/**
 * TODO(phase-0): دادهٔ نمونهٔ ساختاریافته.
 * پس از استخراج محتوا از سایت مبدأ (docs/extracted/content.json)، مقدارهای این فایل را جایگزین کنید؛
 * ساختار (typeها) ثابت می‌ماند و کامپوننت‌ها تغییری نمی‌کنند.
 */

export const heroPhrases = [
  'ما به شما کمک می‌کنیم برای آینده بسازید. همین امروز.',
  'ایده‌های شما، با هوش مصنوعی سریع‌تر به محصول تبدیل می‌شوند.',
  'از طراحی تا استقرار، در یک جریان کار هوشمند.',
] as const;

export const codeSnippet = `const idea = await spellads.listen(brief);
const plan = await ai.plan(idea, { fast: true });

for (const step of plan.steps) {
  await build(step);
  await test(step);
}

await deploy(plan);
// build for the future. today.
`;

export const aboutParagraphs: readonly string[] = [
  'ما تیمی از طراحان، مهندسان و متخصصان هوش مصنوعی هستیم که ایده‌ها را به محصولات واقعی تبدیل می‌کنیم.',
  'رویکرد ما ترکیب تجربهٔ سال‌ها کار حرفه‌ای با ابزارهای نوین هوش مصنوعی است تا مسیر ساخت کوتاه‌تر و نتیجه دقیق‌تر شود.',
  'از اولین گفتگو تا استقرار نهایی، شفافیت و کیفیت در تمام مراحل همراه ما است.',
];

/** مدت هر مرحله به هفته (نمونه). */
export const workflow: {
  steps: readonly string[];
  before: readonly number[];
  withAi: readonly number[];
} = {
  steps: ['برنامه‌ریزی', 'طراحی', 'توسعه', 'تست', 'استقرار'],
  before: [2, 3, 6, 3, 1],
  withAi: [1, 1.5, 3, 1.5, 0.5],
};

export type IntelligenceFeature = { title: string; body: string };

export type IntelligenceTab = {
  id: string;
  label: string;
  path: string;
  title: string;
  summary: string;
  features: readonly IntelligenceFeature[];
};

export const intelligenceVersion = 'v3.2.1';

export const intelligenceTabs: readonly IntelligenceTab[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    path: 'workspace/overview',
    title: 'فضای کاری یکپارچه',
    summary: 'تمام ابزارها، داده‌ها و جریان‌های کاری تیم در یک محیط مشترک.',
    features: [
      { title: 'داشبورد مرکزی', body: 'نمای واحد از پروژه‌ها و وضعیت تحویل.' },
      { title: 'همکاری بلادرنگ', body: 'ویرایش و بازبینی هم‌زمان توسط تیم.' },
      { title: 'اتوماسیون وظایف', body: 'واگذاری کارهای تکراری به عامل‌های هوشمند.' },
    ],
  },
  {
    id: 'ai-capabilities',
    label: 'AI Capabilities',
    path: 'capabilities/neural-linguistics-rag',
    title: 'Neural Linguistics & RAG',
    summary: 'ترکیب درک زبانی عصبی با بازیابی دانش برای پاسخ‌های دقیق و قابل اتکا.',
    features: [
      { title: 'درک معنایی عمیق (Deep Semantic Understanding)', body: 'تشخیص قصد و زمینه فراتر از کلمات کلیدی.' },
      { title: 'موتور بازیابی دانش (Knowledge Retrieval Engine)', body: 'واکشی منابع معتبر قبل از تولید پاسخ.' },
      { title: 'کاهش توهم مدل (Hallucination Reduction)', body: 'اعتبارسنجی خروجی با استناد به منبع.' },
    ],
  },
  {
    id: 'research-lab',
    label: 'Research Lab',
    path: 'lab/experiments',
    title: 'آزمایشگاه پژوهش',
    summary: 'محیطی برای آزمودن سریع ایده‌ها قبل از ورود به تولید.',
    features: [
      { title: 'نمونه‌سازی سریع', body: 'از ایده تا نمونهٔ قابل نمایش در چند روز.' },
      { title: 'ارزیابی مدل‌ها', body: 'مقایسهٔ کیفیت، هزینه و سرعت.' },
      { title: 'مستندسازی یافته‌ها', body: 'ثبت نتایج برای تصمیم‌گیری آگاهانه.' },
    ],
  },
  {
    id: 'modules',
    label: 'Modules',
    path: 'modules/registry',
    title: 'ماژول‌های قابل ترکیب',
    summary: 'معماری چندلایه با بخش‌های جداشدنی و قابل جایگزینی.',
    features: [
      { title: 'کتابخانهٔ ماژول', body: 'مجموعه‌ای از قابلیت‌های آمادهٔ استفاده.' },
      { title: 'نسخه‌بندی', body: 'ارتقای امن بدون شکستن سامانه.' },
      { title: 'یکپارچه‌سازی API', body: 'اتصال ساده به سرویس‌های موجود.' },
    ],
  },
  {
    id: 'system-admin',
    label: 'System Admin',
    path: 'admin/security',
    title: 'مدیریت و امنیت سیستم',
    summary: 'کنترل دقیق دسترسی‌ها، پایش و حسابرسی.',
    features: [
      { title: 'کنترل دسترسی', body: 'نقش‌ها و مجوزهای قابل تنظیم.' },
      { title: 'ثبت رویدادها', body: 'ردیابی کامل تغییرات و فعالیت‌ها.' },
      { title: 'پایش عملکرد', body: 'هشدار زودهنگام قبل از بروز مشکل.' },
    ],
  },
];

export type ServiceItem = {
  id: string;
  title: string;
  summary: string;
  tags: readonly string[];
};

/** نکته: برای کاروسل سه‌بعدی حداقل ۳ مورد لازم است. */
export const services: readonly ServiceItem[] = [
  {
    id: 'web',
    title: 'توسعهٔ وب',
    summary: 'وب‌سایت‌ها و وب‌اپ‌های سریع، امن و مقیاس‌پذیر.',
    tags: ['MongoDB', 'WebGL', 'Node.js'],
  },
  {
    id: 'mobile',
    title: 'توسعهٔ اپلیکیشن موبایل',
    summary: 'اپ‌های بومی iOS و Android با تجربهٔ کاربری روان.',
    tags: ['iOS', 'Android', 'React Native'],
  },
  {
    id: 'ai',
    title: 'یکپارچه‌سازی هوش مصنوعی',
    summary: 'افزودن قابلیت‌های هوشمند به محصول و فرآیندهای شما.',
    tags: ['RAG', 'LLM', 'Python'],
  },
  {
    id: 'design',
    title: 'طراحی UI/UX',
    summary: 'طراحی تجربه و رابط کاربری مبتنی بر تحقیق و آزمون.',
    tags: ['Figma', 'Design System'],
  },
  {
    id: 'resources',
    title: 'منابع افزوده',
    summary: 'نیروی متخصص برای افزایش ظرفیت تیم شما.',
    tags: ['DevOps', 'QA', 'Data'],
  },
];

export type ProjectSolution = { question: string; answer: string };

export type ProjectItem = {
  id: string;
  title: string;
  category: string;
  summary: string;
  solutions?: readonly ProjectSolution[];
};

/** اولین مورد به‌صورت کارت بزرگ با لایهٔ «راهکارها» نمایش داده می‌شود. */
export const projects: readonly ProjectItem[] = [
  {
    id: 'climate-tracker',
    title: 'Climate Tracker Initiative',
    category: 'وب و داده',
    summary: 'پلتفرمی برای ردیابی و تصویرسازی داده‌های اقلیمی با داشبوردهای زنده.',
    solutions: [
      { question: 'چگونه رابطی شهودی برای داده‌های اقلیمی بسازیم؟', answer: 'با داشبوردهای ساده و تصویرسازی‌های شفاف.' },
      { question: 'چگونه داده‌های پراکنده را یکپارچه کنیم؟', answer: 'با لایهٔ ادغام داده و APIهای یکدست.' },
      { question: 'چگونه گزارش‌ها را زنده نگه داریم؟', answer: 'با پردازش جریانی و کش هوشمند.' },
      { question: 'چگونه مقیاس‌پذیری را تضمین کنیم؟', answer: 'با معماری ماژولار و استقرار ابری.' },
    ],
  },
  {
    id: 'kinterak',
    title: 'Kinterak',
    category: 'موبایل',
    summary: 'نمونه‌کار نمونه — شرح نهایی پس از استخراج محتوا.',
  },
  {
    id: 'turnie',
    title: 'Turnie',
    category: 'وب',
    summary: 'نمونه‌کار نمونه — شرح نهایی پس از استخراج محتوا.',
  },
  {
    id: 'hired-swift',
    title: 'Hired Swift',
    category: 'هوش مصنوعی',
    summary: 'نمونه‌کار نمونه — شرح نهایی پس از استخراج محتوا.',
  },
];

export type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

/** TODO(phase-0): نقل‌قول‌های واقعی استخراج شود؛ متن زیر صرفاً placeholder است. */
export const testimonials: readonly TestimonialItem[] = [
  {
    id: 'amelia-brooks',
    name: 'Amelia Brooks',
    role: 'PRODUCT HEAD, INSIGHT CORE',
    quote: 'متن نقل‌قول واقعی پس از استخراج از سایت مبدأ اینجا قرار می‌گیرد.',
  },
  {
    id: 'henry-scott',
    name: 'Henry Scott',
    role: 'FOUNDER, CEO, FUTURE SCALE',
    quote: 'متن نقل‌قول واقعی پس از استخراج از سایت مبدأ اینجا قرار می‌گیرد.',
  },
];

export type StatItem = {
  id: string;
  label: string;
  to: number;
  suffix: string;
};

/** TODO(phase-0): مقادیر واقعی شمارنده‌ها استخراج شود. */
export const stats: readonly StatItem[] = [
  { id: 'projects', label: 'پروژه', to: 50, suffix: '+' },
  { id: 'industries', label: 'صنعت', to: 12, suffix: '+' },
  { id: 'revenue', label: 'درآمد مشتریان (دلار)', to: 5, suffix: 'M+' },
];
