import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/PageShell';

export const metadata: Metadata = { title: 'یکپارچه‌سازی هوش مصنوعی' };

export default function AiIntegrationsPage() {
  return (
    <PageShell
      eyebrow='AI Integrations'
      title='یکپارچه‌سازی هوش مصنوعی (AI Integrations)'
      description='ماژول‌های تعاملی، پرسش‌های متداول و نمونه‌کارها در این صفحه قرار می‌گیرند.'
      phase='پیاده‌سازی در فاز ۳ (T3.3)'
    />
  );
}
