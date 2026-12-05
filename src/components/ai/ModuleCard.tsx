import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import type { AiModule } from '@/data/ai-integrations';

export function ModuleCard({ module, index }: { module: AiModule; index: number }) {
  return (
    <Reveal delay={index * 100} className='h-full'>
      <article className='group h-full rounded-3xl border border-line bg-elevated p-8 transition-colors duration-300 hover:border-accent/50'>
        <p dir='ltr' className='ltr-isolate text-right font-mono text-xs tracking-[0.2em] text-accent'>
          {module.code}
        </p>
        <h3 dir='ltr' className='ltr-isolate mt-2 text-right text-2xl font-bold'>
          {module.subtitle}
        </h3>
        <p className='mt-3 text-soft'>{module.summary}</p>

        <ul className='mt-6 flex flex-col gap-3 text-sm text-soft'>
          {module.features.map((feature) => (
            <li key={feature} className='flex gap-2'>
              <svg
                aria-hidden='true'
                viewBox='0 0 16 16'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.75'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='mt-1 size-4 shrink-0 text-accent'
              >
                <path d='M3 8.5l3 3 7-7' />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className='mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6'>
          {module.metrics.map((metric) => (
            <Counter
              key={metric.id}
              to={metric.to}
              suffix={metric.suffix}
              label={metric.label}
            />
          ))}
        </div>
      </article>
    </Reveal>
  );
}
