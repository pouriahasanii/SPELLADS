import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/PageShell';

export const metadata: Metadata = { title: 'درباره ما' };

export default function AboutPage() {
  return (
    <PageShell
      eyebrow='About'
      title='درباره ما'
      description='داستان برند، شمارنده‌ها و معرفی تیم در این صفحه قرار می‌گیرد.'
      phase='پیاده‌سازی در فاز ۳ (T3.4)'
    />
  );
}
