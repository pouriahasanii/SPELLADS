import type { Metadata } from 'next';
import { CaseStudyGrid } from '@/components/case-studies/CaseStudyGrid';
import { FinalCta } from '@/components/home/FinalCta';
import { PageShell } from '@/components/ui/PageShell';
import { caseCategories, caseStudies, caseStudiesIntro } from '@/data/case-studies';

export const metadata: Metadata = { title: 'نمونه‌کارها' };

export default function CaseStudiesPage() {
  return (
    <>
      <PageShell
        id='case-studies-home'
        eyebrow={caseStudiesIntro.eyebrow}
        title={caseStudiesIntro.title}
        description={caseStudiesIntro.description}
      >
        <div className='mt-12'>
          <CaseStudyGrid items={caseStudies} categories={caseCategories} />
        </div>
      </PageShell>
      <FinalCta />
    </>
  );
}
