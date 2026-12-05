import type { Metadata } from 'next';
import { ModuleCard } from '@/components/ai/ModuleCard';
import { FinalCta } from '@/components/home/FinalCta';
import { Accordion } from '@/components/ui/Accordion';
import { Marquee } from '@/components/ui/Marquee';
import { PageShell } from '@/components/ui/PageShell';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  aiCaseStudies,
  aiFaq,
  aiModules,
  aiPageIntro,
  partnerItems,
} from '@/data/ai-integrations';

export const metadata: Metadata = { title: 'یکپارچه‌سازی هوش مصنوعی' };

export default function AiIntegrationsPage() {
  return (
    <>
      <PageShell
        eyebrow={aiPageIntro.eyebrow}
        title={aiPageIntro.title}
        description={aiPageIntro.description}
      >
        <div className='mt-14'>
          <Marquee items={partnerItems} label='پلتفرم‌ها و فناوری‌های همراه' />
        </div>
      </PageShell>

      <section aria-labelledby='modules-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading
            id='modules-title'
            eyebrow='Modules'
            title='چهار ماژول که کنار هم کار می‌کنند'
            description='هر ماژول می‌تواند مستقل استقرار شود یا با بقیه ترکیب شود.'
          />
          <div className='grid gap-6 md:grid-cols-2'>
            {aiModules.map((module, index) => (
              <ModuleCard key={module.id} module={module} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby='faq-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading
            id='faq-title'
            eyebrow='FAQ'
            title='پرسش‌های متداول'
          />
          <div className='max-w-3xl'>
            <Accordion items={aiFaq} />
          </div>
        </div>
      </section>

      <section aria-labelledby='ai-cases-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading
            id='ai-cases-title'
            eyebrow='Case Studies'
            title='نمونه‌کارهای مرتبط'
          />
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {aiCaseStudies.map((item, index) => (
              <Reveal key={item.id} delay={index * 100} className='h-full'>
                <article className='h-full rounded-2xl border border-line bg-elevated p-6 transition-colors duration-300 hover:border-white/30'>
                  <p className='text-xs font-semibold text-accent'>{item.category}</p>
                  <h3 className='mt-2 text-lg font-bold'>
                    <span dir='ltr' className='ltr-isolate'>
                      {item.title}
                    </span>
                  </h3>
                  <p className='mt-3 text-sm text-soft'>{item.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
