'use client';

import { useEffect, useState } from 'react';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { ServiceItem } from '@/data/home';

const CARD_W = 272;
const CARD_H = 320;
const GAP = 48;

const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * کاروسل حلقه‌ای سه‌بعدی (CSS 3D). نیاز: حداقل ۳ آیتم.
 * RTL: کارت iام در زاویهٔ منفی (-i*step) قرار می‌گیرد تا کارت بعدی سمت چپ بیاید
 * و حرکت طبیعی راست‌به‌چپ باشد.
 */
export function ServicesCarousel({ items }: { items: readonly ServiceItem[] }) {
  const count = items.length;
  const step = 360 / count;
  const radius = Math.round(CARD_W / 2 / Math.tan(Math.PI / count)) + GAP;
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const activeIndex = mod(turn, count);

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => setTurn((t) => t + 1), 4500);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const goTo = (index: number) => {
    const half = Math.floor(count / 2);
    const delta = mod(index - activeIndex + half, count) - half;
    setTurn((t) => t + delta);
  };

  return (
    <div
      role='region'
      aria-roledescription='carousel'
      aria-label='خدمات'
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className='relative mx-auto overflow-hidden'
        style={{ height: CARD_H + 80, perspective: 1400 }}
      >
        <ul
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: CARD_W,
            height: CARD_H,
            marginLeft: -CARD_W / 2,
            marginTop: -CARD_H / 2,
            transformStyle: 'preserve-3d',
            transform: `translateZ(${-radius}px) rotateY(${turn * step}deg)`,
            transition: 'transform 800ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {items.map((item, i) => (
            <li
              key={item.id}
              className='absolute inset-0 flex flex-col justify-between rounded-2xl border border-line bg-elevated p-6'
              style={{
                transform: `rotateY(${-i * step}deg) translateZ(${radius}px)`,
                backfaceVisibility: 'hidden',
                opacity: i === activeIndex ? 1 : 0.45,
                transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <div>
                <h3 className='text-xl font-bold'>{item.title}</h3>
                <p className='mt-3 text-sm text-soft'>{item.summary}</p>
              </div>
              <ul className='flex flex-wrap gap-2'>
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
            </li>
          ))}
        </ul>
      </div>

      <p className='sr-only' aria-live={paused ? 'polite' : 'off'}>
        {items[activeIndex].title}
      </p>

      <div className='mt-6 flex items-center justify-center gap-4'>
        <button
          type='button'
          aria-label='خدمت قبلی'
          onClick={() => setTurn((t) => t - 1)}
          className='inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors duration-300 hover:border-white/40'
        >
          <ArrowIcon className='size-4 rotate-180' />
        </button>
        <div className='flex items-center gap-2'>
          {items.map((item, i) => (
            <button
              key={item.id}
              type='button'
              aria-label={`نمایش ${item.title}`}
              aria-current={i === activeIndex}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-6 bg-accent' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
        <button
          type='button'
          aria-label='خدمت بعدی'
          onClick={() => setTurn((t) => t + 1)}
          className='inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors duration-300 hover:border-white/40'
        >
          <ArrowIcon className='size-4' />
        </button>
      </div>
    </div>
  );
}
