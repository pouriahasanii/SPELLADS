import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/PageShell';

export const metadata: Metadata = { title: 'قوانین و مقررات' };

export default function TermsAndConditionsPage() {
  return (
    <PageShell
      eyebrow='Legal'
      title='قوانین و مقررات'
      description='متن کامل قوانین و مقررات پس از استخراج در فاز ۰ در اینجا قرار می‌گیرد.'
      phase='پیاده‌سازی در فاز ۳ (T3.5)'
    />
  );
}
