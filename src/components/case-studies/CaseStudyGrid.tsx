'use client';

import { useState } from 'react';
import { ButtonLink } from '@/components/ui/ButtonLink';
import type { CaseCategory, CaseStudy } from '@/data/case-studies';

type Props = {
  items: readonly CaseStudy[];
  categories: readonly CaseCategory[];
};

export function CaseStudyGrid({ items, categories }: Props) {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? items : items.filter((item) => item.category === active);
  const labelOf = (id: string) => categories.find((category) => category.id === id)?.label ?? id;

  return (
    <div>
      <div role='group' aria-label='فیلتر دسته‌بندی' className='flex flex-wrap gap-2'>
        {categories.map((category) => {
          const pressed = category.id === active;
          return (
            <button
              key={category.id}
              type='button'
              aria-pressed={pressed}
              onClick={() => setActive(category.id)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
                pressed
                  ? 'border-accent bg-accent text-accent-contrast'
                  : 'border-line text-soft hover:border-white/40 hover:text-white'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p role='status' aria-live='polite' aria-atomic='true' className='mt-6 text-sm text-muted'>
        نمایش {visible.length} از {items.length} نمونه‌کار
      </p>

      <ul key={active} className='panel-in mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {visible.map((item) => (
          <li key={item.id}>
            <article className='flex h-full flex-col rounded-3xl border border-line bg-elevated p-8 transition-colors duration-300 hover:border-accent/50'>
              <p className='text-xs font-semibold text-accent'>{labelOf(item.category)}</p>
              <h3 dir='ltr' className='ltr-isolate mt-2 text-right text-2xl font-bold'>
                {item.title}
              </h3>
              <p className='mt-3 flex-1 text-sm text-soft'>{item.summary}</p>
              <ul className='mt-5 flex flex-wrap gap-2'>
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    dir='ltr'
                    className='ltr-isolate rounded-full border border-line px-3 py-1 font-mono text-xs text-soft'
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className='mt-6'>
                {item.driveUrl ? (
                  <ButtonLink href={item.driveUrl} external arrow variant='secondary' size='sm'>
                    مطالعهٔ کامل کیس‌استادی
                  </ButtonLink>
                ) : (
                  <span className='text-sm text-muted'>لینک مطالعهٔ کامل به‌زودی</span>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
