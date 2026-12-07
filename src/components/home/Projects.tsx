import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { projects } from '@/data/home';

// مخف‌شدن لایهٔ راهکارها فقط روی دستگاه‌های دارای hover و عرض ≥ md اعمال می‌شود؛
// در تبلت/لمسی همیشه دیده می‌شود.
const HOVER_MD = '[@media(hover:hover)_and_(min-width:48rem)]';

export function Projects() {
  const [featured, ...others] = projects;

  return (
    <div className='flex flex-col gap-6'>
      <Reveal>
        <article className='group relative overflow-hidden rounded-3xl border border-line bg-elevated'>
          <div className='grid lg:grid-cols-2'>
            <div className='p-8 md:p-12'>
              <p className='text-sm font-semibold text-accent'>{featured.category}</p>
              <h3 className='mt-3 text-3xl font-extrabold'>
                <span dir='ltr' className='ltr-isolate'>
                  {featured.title}
                </span>
              </h3>
              <p className='mt-4 text-soft'>{featured.summary}</p>
              <div className='mt-8'>
                <ButtonLink href='/case-studies#case-studies-home' variant='secondary' arrow>
                  مطالعهٔ کامل کیس‌استادی
                </ButtonLink>
              </div>
            </div>
            <div className='relative min-h-80 border-t border-line lg:border-s lg:border-t-0'>
              <div
                aria-hidden='true'
                className='absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,var(--accent),transparent_60%)] opacity-25'
              />
              {featured.solutions ? (
                <div
                  role='region'
                  aria-label='راهکارها (Solutions)'
                  tabIndex={0}
                  className={`absolute inset-0 overflow-y-auto bg-background/90 p-6 backdrop-blur transition-opacity duration-300 ${HOVER_MD}:opacity-0 ${HOVER_MD}:group-focus-within:opacity-100 ${HOVER_MD}:group-hover:opacity-100`}
                >
                  <h4 className='mb-4 font-bold'>راهکارها (Solutions)</h4>
                  <dl className='flex flex-col gap-4 text-sm'>
                    {featured.solutions.map((item) => (
                      <div key={item.question}>
                        <dt className='font-semibold'>{item.question}</dt>
                        <dd className='mt-1 text-soft'>{item.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>
          </div>
        </article>
      </Reveal>

      <div className='grid gap-6 sm:grid-cols-3'>
        {others.map((project, i) => (
          <Reveal key={project.id} delay={i * 100}>
            <article className='h-full rounded-2xl border border-line bg-elevated p-6 transition-colors duration-300 hover:border-white/30'>
              <p className='text-xs font-semibold text-accent'>{project.category}</p>
              <h3 className='mt-2 text-xl font-bold'>
                <span dir='ltr' className='ltr-isolate'>
                  {project.title}
                </span>
              </h3>
              <p className='mt-3 text-sm text-soft'>{project.summary}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
