'use client';

import { useInView } from '@/hooks/useInView';
import type { FoundingStep } from '@/data/about';

/** دیاگرام شکل‌گیری: خط پیشرفت از راست پر می‌شود (origin-right) و کارت‌ها به‌ترتیب وارد می‌شوند. */
export function FoundingDiagram({ steps }: { steps: readonly FoundingStep[] }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div ref={ref}>
      <div
        aria-hidden='true'
        className='mb-8 hidden h-0.5 overflow-hidden rounded-full bg-white/10 md:block'
      >
        <div
          className={`h-full origin-right bg-accent transition-transform duration-[1400ms] ease-(--ease-standard) ${
            inView ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </div>
      <ol className='grid gap-6 md:grid-cols-4'>
        {steps.map((step, index) => (
          <li
            key={step.id}
            style={{ transitionDelay: inView ? `${index * 200}ms` : undefined }}
            className={`rounded-2xl border border-line bg-elevated p-6 transition duration-700 ease-(--ease-standard) ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span dir='ltr' className='ltr-isolate font-mono text-xs text-accent'>
              {step.label}
            </span>
            <h3 className='mt-2 text-lg font-bold'>{step.title}</h3>
            <p className='mt-2 text-sm text-soft'>{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
