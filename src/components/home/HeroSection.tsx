import { HeroSphere } from '@/components/three/lazy';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CodeBackground } from '@/components/ui/CodeBackground';
import { Typewriter } from '@/components/ui/Typewriter';
import { siteConfig } from '@/config/site';
import { codeSnippet, heroPhrases } from '@/data/home';

export function HeroSection() {
  return (
    <section aria-label='معرفی' className='relative isolate overflow-hidden'>
      <CodeBackground code={codeSnippet} />
      <div className='container-page relative grid min-h-dvh items-center gap-8 pt-(--header-h) pb-12 lg:grid-cols-2'>
        <div>
          <h1 className='text-4xl leading-tight font-extrabold md:text-6xl'>
            <Typewriter phrases={heroPhrases} />
          </h1>
          <p className='mt-6 max-w-xl text-lg text-soft'>{siteConfig.description}</p>
          <div className='mt-10 flex flex-wrap gap-4'>
            <ButtonLink href={siteConfig.bookCallUrl} external arrow>
              {siteConfig.bookCallLabel}
            </ButtonLink>
            <ButtonLink href='/case-studies#case-studies-home' variant='secondary'>
              مشاهده نمونه‌کارها
            </ButtonLink>
          </div>
        </div>
        <HeroSphere className='mx-auto aspect-square w-full max-w-lg' />
      </div>
    </section>
  );
}
