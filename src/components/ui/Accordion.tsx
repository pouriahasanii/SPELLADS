'use client';

import { useId, useState } from 'react';
import { BidiText } from '@/components/ui/BidiText';

export type AccordionItem = {
  id: string;
  question: string;
  answer: string;
};

/** آکاردئون تک‌باز: aria-expanded/aria-controls، chevron در سمت چپ (RTL). */
export function Accordion({ items }: { items: readonly AccordionItem[] }) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className='divide-y divide-line rounded-2xl border border-line bg-elevated'>
      {items.map((item) => {
        const open = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type='button'
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className='flex w-full items-center justify-between gap-4 px-6 py-5 text-start font-semibold'
              >
                <span>
                  <BidiText>{item.question}</BidiText>
                </span>
                <svg
                  aria-hidden='true'
                  viewBox='0 0 16 16'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className={`size-4 shrink-0 transition-transform duration-300 ${
                    open ? 'rotate-180' : ''
                  }`}
                >
                  <path d='M4 6l4 4 4-4' />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role='region'
              aria-labelledby={buttonId}
              inert={!open}
              className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-standard) ${
                open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className='min-h-0 overflow-hidden'>
                <p className='px-6 pb-6 text-soft'>
                  <BidiText>{item.answer}</BidiText>
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
