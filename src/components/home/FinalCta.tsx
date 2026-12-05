import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { siteConfig } from '@/config/site';

export function FinalCta() {
  return (
    <section aria-labelledby='cta-title' className='border-t border-line py-28'>
      <div className='container-page text-center'>
        <Reveal>
          <h2 id='cta-title' className='mx-auto max-w-4xl text-3xl font-extrabold md:text-5xl'>
            در <span dir='ltr'>{siteConfig.name}</span>، هر همکاری فرصتی است برای بازتعریف آنچه ممکن است؛ از مسیر نوآوری هوشمند.
          </h2>
          <div className='mt-10 flex flex-wrap justify-center gap-4'>
            <ButtonLink href={siteConfig.bookCallUrl} external arrow>
              شروع همکاری
            </ButtonLink>
            <ButtonLink href='/case-studies#case-studies-home' variant='secondary'>
              مشاهده آثار ما
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
