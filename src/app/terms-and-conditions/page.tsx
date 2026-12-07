import type { Metadata } from 'next';
import { LegalDocument } from '@/components/legal/LegalDocument';
import { PageShell } from '@/components/ui/PageShell';
import { siteConfig } from '@/config/site';
import { termsAndConditions } from '@/data/legal';

export const metadata: Metadata = { title: 'شرایط و ضوابط' };

export default function TermsAndConditionsPage() {
  return (
    <PageShell
      eyebrow='Legal'
      title='شرایط و ضوابط (Terms & Conditions)'
      description='قواعد استفاده از وب‌سایت و خدمات ما.'
    >
      <LegalDocument doc={termsAndConditions} contactEmail={siteConfig.email} />
    </PageShell>
  );
}
