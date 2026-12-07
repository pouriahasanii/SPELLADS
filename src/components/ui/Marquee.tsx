'use client';

import { useState } from 'react';

type Props = {
  items: readonly string[];
  label: string;
};

/**
 * نوار متحرک CSS. جهت حرکت در RTL معکوس است (translateX مثبت)؛
 * با hover/focus متوقف می‌شود، دکمهٔ توقف/پخش برای کاربران کیبورد و لمس دارد (WCAG 2.2.2)،
 * و با prefers-reduced-motion ثابت می‌ماند. نسخهٔ دوم aria-hidden است.
 */
export function Marquee({ items, label }: Props) {
  const [paused, setPaused] = useState(false);
  const row = [...items, ...items];

  const renderCopy = (hidden: boolean) => (
    <ul
      aria-hidden={hidden ? true : undefined}
      className='flex shrink-0 items-center gap-12 pe-12'
    >
      {row.map((item, index) => (
        <li
          key={`${item}-${index}`}
          dir='ltr'
          className='ltr-isolate font-mono text-lg font-semibold whitespace-nowrap text-muted'
        >
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div
        role='group'
        aria-label={label}
        className='marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'
      >
        <div
          className='marquee-track flex w-max'
          style={{ animationPlayState: paused ? 'paused' : undefined }}
        >
          {renderCopy(false)}
          {renderCopy(true)}
        </div>
      </div>
      <button
        type='button'
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
        className='mt-4 rounded-full border border-line px-4 py-1.5 text-xs text-soft transition-colors duration-300 hover:border-white/40 hover:text-white'
      >
        {paused ? 'پخش نوار' : 'توقف نوار'}
      </button>
    </div>
  );
}
