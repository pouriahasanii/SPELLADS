import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/PageShell';

export const metadata: Metadata = { title: 'منابع افزوده' };

export default function AugmentedResourcesPage() {
  return (
    <PageShell
      eyebrow='Augmented Resources'
      title='منابع افزوده (Augmented Resources)'
      description='معرفی منابع افزوده و کارت‌های مزیت در این صفحه قرار می‌گیرد.'
      phase='پیاده‌سازی در فاز ۳ (T3.2)'
    />
  );
}
