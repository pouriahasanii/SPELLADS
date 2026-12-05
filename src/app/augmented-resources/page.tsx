import type { Metadata } from 'next';
import { FoundingDiagram } from '@/components/about/FoundingDiagram';
import { FinalCta } from '@/components/home/FinalCta';
import { Accordion } from '@/components/ui/Accordion';
import { PageShell } from '@/components/ui/PageShell';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  engagementSteps,
  resourceRoles,
  resourcesFaq,
  resourcesIntro,
} from '@/data/augmented-resources';

export const metadata: Metadata = { title: 'نیروی انسانی تقویت‌شده' };

export default function AugmentedResourcesPage() {
  return (
    <>
      <PageShell
        eyebrow={resourcesIntro.eyebrow}
        title={resourcesIntro.title}
        description={resourcesIntro.description}
      />

      <section aria-labelledby='roles-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading
            id='roles-title'
            eyebrow='Roles'
            title='نقش‌هایی که می‌توانیم تأمین کنیم'
          />
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {resourceRoles.map((role, index) => (
              <Reveal key={role.id} delay={index * 100} className='h-full'>
                <article className='h-full rounded-3xl border border-line bg-elevated p-8 transition-colors duration-300 hover:border-accent/50'>
                  <h3 dir='ltr' className='ltr-isolate text-right text-xl font-bold'>
                    {role.title}
                  </h3>
                  <p className='mt-3 text-sm text-soft'>{role.description}</p>
                  <ul className='mt-5 flex flex-wrap gap-2'>
                    {role.skills.map((skill) => (
                      <li
                        key={skill}
                        dir='ltr'
                        className='ltr-isolate rounded-full border border-line px-3 py-1 font-mono text-xs text-soft'
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby='process-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading id='process-title' eyebrow='Process' title='چطور کار شروع می‌شود' />
          <FoundingDiagram steps={engagementSteps} />
        </div>
      </section>

      <section aria-labelledby='resources-faq-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading id='resources-faq-title' eyebrow='FAQ' title='پرسش‌های متداول' />
          <div className='max-w-3xl'>
            <Accordion items={resourcesFaq} />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
