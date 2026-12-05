import type { Metadata } from 'next';
import { FoundingDiagram } from '@/components/about/FoundingDiagram';
import { TeamCard } from '@/components/about/TeamCard';
import { FinalCta } from '@/components/home/FinalCta';
import { Counter } from '@/components/ui/Counter';
import { PageShell } from '@/components/ui/PageShell';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { aboutIntro, aboutStats, foundingSteps, principles, team } from '@/data/about';

export const metadata: Metadata = { title: 'درباره ما' };

export default function AboutPage() {
  return (
    <>
      <PageShell
        eyebrow={aboutIntro.eyebrow}
        title={aboutIntro.title}
        description={aboutIntro.description}
      >
        <div className='mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-3'>
          {aboutStats.map((stat) => (
            <Counter key={stat.id} to={stat.to} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </PageShell>

      <section aria-labelledby='founding-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading
            id='founding-title'
            eyebrow='Our Story'
            title='مسیر شکل‌گیری ما'
          />
          <FoundingDiagram steps={foundingSteps} />
        </div>
      </section>

      <section aria-labelledby='principles-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading
            id='principles-title'
            eyebrow='Principles'
            title='اصولی که ما را هدایت می‌کند'
          />
          <div className='grid gap-6 md:grid-cols-2'>
            {principles.map((principle, index) => (
              <Reveal key={principle.id} delay={index * 120} className='h-full'>
                <article className='h-full rounded-3xl border border-line bg-elevated p-8 md:p-10'>
                  <h3 dir='ltr' className='ltr-isolate text-start text-2xl font-extrabold'>
                    {principle.motto}
                  </h3>
                  <p className='mt-2 text-sm font-semibold text-accent'>{principle.translation}</p>
                  <p className='mt-4 text-soft'>{principle.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby='team-title' className='border-t border-line py-24'>
        <div className='container-page'>
          <SectionHeading id='team-title' eyebrow='Team' title='تیم ما' />
          <div className='grid gap-6 md:grid-cols-3'>
            {team.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
