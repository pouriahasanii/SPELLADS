import type { Metadata } from 'next';
import { PageShell } from '@/components/ui/PageShell';

export const metadata: Metadata = { title: 'سیاست حفظ حریم خصوصی' };

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      eyebrow='Legal'
      title='سیاست حفظ حریم خصوصی'
      description='متن کامل سیاست حفظ حریم خصوصی پس از استخراج در فاز ۰ در اینجا قرار می‌گیرد.'
      phase='پیاده‌سازی در فاز ۳ (T3.5)'
    />
  );
}
