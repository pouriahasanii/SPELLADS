import { DotGlobe } from '@/components/three/lazy';
import { BidiText } from '@/components/ui/BidiText';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import { stats } from '@/data/home';

export function ResourcesBlock() {
  return (
    <section aria-labelledby='resources-title' className='border-t border-line py-24'>
      <div className='container-page grid gap-8 lg:grid-cols-2'>
        <Reveal className='rounded-3xl border border-line bg-elevated p-8 md:p-12'>
          <p className='text-sm font-semibold text-accent'>
            <BidiText>منابع افزوده (Augmented Resources)</BidiText>
          </p>
          <h2 id='resources-title' className='mt-3 text-2xl font-extrabold md:text-4xl'>
            سیستم‌های هوشمندی که خودکار می‌کنند. استعدادهای استثنایی که ارتقا می‌دهند.
          </h2>
          <p className='mt-4 text-soft'>
            ترکیب اتوماسیون هوشمند با نیروی متخصص، برای تیم‌هایی که می‌خواهند سریع‌تر رشد کنند.
          </p>
          <div className='mt-8'>
            <ButtonLink href='/augmented-resources' arrow>
              بیشتر بدانید
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal
          delay={120}
          className='relative overflow-hidden rounded-3xl border border-line bg-elevated p-8 md:p-12'
        >
          <div
            aria-hidden='true'
            className='pointer-events-none absolute -start-24 -bottom-24 w-72 opacity-60'
          >
            <DotGlobe className='aspect-square w-full' />
          </div>
          <div className='relative'>
            <p className='text-sm font-semibold text-accent'>
              <BidiText>یکپارچه‌سازی هوش مصنوعی (AI Integrations)</BidiText>
            </p>
            <h2 className='mt-3 text-2xl font-extrabold md:text-4xl'>
              یکپارچه‌سازی‌های هوش مصنوعی که شیوهٔ کار صنایع را متحول می‌کند.
            </h2>
            <div className='mt-8 grid grid-cols-3 gap-4'>
              {stats.map((stat) => (
                <Counter key={stat.id} to={stat.to} suffix={stat.suffix} label={stat.label} />
              ))}
            </div>
            <div className='mt-8 flex flex-wrap gap-4'>
              <ButtonLink href='/ai-integrations' arrow>
                بیشتر بدانید
              </ButtonLink>
              <ButtonLink href='/case-studies#case-studies-home' variant='secondary'>
                مشاهده نمونه‌کارها
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
