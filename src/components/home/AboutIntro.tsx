import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { BidiText } from '@/components/ui/BidiText';
import { Reveal } from '@/components/ui/Reveal';
import { siteConfig } from '@/config/site';
import { aboutParagraphs, workflow } from '@/data/home';

const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);

function Track({
  title,
  values,
  maxTotal,
  highlight = false,
}: {
  title: string;
  values: readonly number[];
  maxTotal: number;
  highlight?: boolean;
}) {
  return (
    <div className='rounded-2xl border border-line bg-elevated p-6'>
      <h3 className='text-lg font-bold'>
        <BidiText>{title}</BidiText>
      </h3>
      <div className='mt-5 flex h-3 overflow-hidden rounded-full bg-white/5'>
        {values.map((value, i) => (
          <div
            key={workflow.steps[i]}
            style={{ width: `${(value / maxTotal) * 100}%` }}
            className={`border-s border-background first:border-s-0 ${
              highlight ? 'bg-accent' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
      <p className='mt-2 text-sm text-muted'>جمع: {sum(values)} هفته</p>
      <ol className='mt-5 flex flex-col gap-3'>
        {workflow.steps.map((step, i) => (
          <li key={step} className='flex items-center justify-between text-sm'>
            <span className='flex items-center gap-2'>
              {i > 0 ? (
                <ArrowIcon className='size-3 text-muted' />
              ) : (
                <span className='size-3' />
              )}
              {step}
            </span>
            <span className='text-muted'>{values[i]} هفته</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AboutIntro() {
  const maxTotal = Math.max(sum(workflow.before), sum(workflow.withAi));

  return (
    <section aria-labelledby='about-title' className='border-t border-line py-24'>
      <div className='container-page'>
        <Reveal>
          <h2 id='about-title' className='max-w-3xl text-3xl font-extrabold md:text-5xl'>
            در <span dir='ltr'>{siteConfig.name}</span>، تفکر ماندگار با توسعهٔ شتاب‌یافته به هم می‌رسد.
          </h2>
        </Reveal>

        <div className='mt-10 grid gap-6 md:grid-cols-3'>
          {aboutParagraphs.map((text, i) => (
            <Reveal key={text} delay={i * 100}>
              <p className='text-soft'>{text}</p>
            </Reveal>
          ))}
        </div>

        <div className='mt-16 grid gap-6 md:grid-cols-2'>
          <Reveal>
            <Track
              title='پیش از هوش مصنوعی (Before AI)'
              values={workflow.before}
              maxTotal={maxTotal}
            />
          </Reveal>
          <Reveal delay={120}>
            <Track
              title='با هوش مصنوعی (With AI)'
              values={workflow.withAi}
              maxTotal={maxTotal}
              highlight
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
