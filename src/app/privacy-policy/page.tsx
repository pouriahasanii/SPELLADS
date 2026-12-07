import type { Metadata } from 'next';
import { LegalDocument } from '@/components/legal/LegalDocument';
import { PageShell } from '@/components/ui/PageShell';
import { siteConfig } from '@/config/site';
import { privacyPolicy } from '@/data/legal';

export const metadata: Metadata = { title: 'سیاست حریم خصوصی' };

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      eyebrow='Legal'
      title='سیاست حریم خصوصی (Privacy Policy)'
      description='نحوهٔ جمع‌آوری، استفاده و نگهداری داده‌های شما.'
    >
      <LegalDocument doc={privacyPolicy} contactEmail={siteConfig.email} />
    </PageShell>
  );
}
