import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/PageShell';

export const metadata: Metadata = { title: 'نمونه‌کارها' };

export default function CaseStudiesPage() {
  return (
    <PageShell
      id='case-studies-home'
      eyebrow='Case Studies'
      title='نمونه‌کارها'
      description='فهرست نمونه‌کارها و فیلتر دسته‌بندی در این صفحه نمایش داده می‌شود.'
      phase='پیاده‌سازی در فاز ۳ (T3.1)'
    />
  );
}
