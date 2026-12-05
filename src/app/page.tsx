import { ButtonLink } from '@/components/ui/ButtonLink';
import { siteConfig } from '@/config/site';

function PlaceholderSection({
  id,
  title,
  note,
}: {
  id: string;
  title: string;
  note: string;
}) {
  return (
    <section id={id} className='border-t border-line py-24'>
      <div className='container-page'>
        <h2 className='text-3xl font-bold md:text-4xl'>{title}</h2>
        <p className='mt-4 text-soft'>{note}</p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <section className='container-page flex min-h-dvh flex-col justify-center pt-(--header-h)'>
        <h1 className='max-w-4xl text-4xl font-extrabold md:text-7xl'>
          ما به شما کمک می‌کنیم برای آینده بسازید. همین امروز.
        </h1>
        <p className='mt-6 max-w-2xl text-lg text-soft'>
          {siteConfig.description}
        </p>
        <div className='mt-10 flex flex-wrap gap-4'>
          <ButtonLink href={siteConfig.bookCallUrl} external arrow>
            {siteConfig.bookCallLabel}
          </ButtonLink>
          <ButtonLink href='/case-studies#case-studies-home' variant='secondary'>
            مشاهده نمونه‌کارها
          </ButtonLink>
        </div>
        <p className='mt-12 text-sm text-muted'>
          کره‌ی WebGL، ماشین‌تحریر و پس‌زمینه‌ی کد در فاز ۲ اضافه می‌شوند.
        </p>
      </section>

      <PlaceholderSection
        id='project-section'
        title='پروژه‌ها'
        note='پیاده‌سازی در فاز ۲ (T2.6).'
      />
      <PlaceholderSection
        id='services'
        title='خدمات'
        note='پیاده‌سازی کاروسل سه‌بعدی در فاز ۲ (T2.5).'
      />
      <PlaceholderSection
        id='testimonials'
        title='دیدگاه مشتریان'
        note='پیاده‌سازی فلیپ‌کارت‌ها در فاز ۲ (T2.7).'
      />
    </>
  );
}
