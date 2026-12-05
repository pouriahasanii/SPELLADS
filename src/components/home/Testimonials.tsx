'use client';

import { useRef, useState } from 'react';
import type { TestimonialItem } from '@/data/home';

const GAP = 24;

function FlipCard({ item }: { item: TestimonialItem }) {
  const [flipped, setFlipped] = useState(false);
  const initials = item.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <article
      tabIndex={0}
      aria-label={`دیدگاه ${item.name}`}
      data-flipped={flipped}
      onClick={() => {
        if (window.matchMedia('(hover: none)').matches) setFlipped((value) => !value);
      }}
      className='flip-card h-80 w-full cursor-pointer'
    >
      <div className='flip-inner'>
        <div className='flip-face flex flex-col justify-between rounded-3xl border border-line bg-elevated p-8'>
          <span
            aria-hidden='true'
            className='flex size-14 items-center justify-center rounded-full bg-accent font-bold text-accent-contrast'
          >
            {initials}
          </span>
          <div>
            <p dir='ltr' className='ltr-isolate text-start text-xl font-bold'>
              {item.name}
            </p>
            <p dir='ltr' className='ltr-isolate text-start text-xs tracking-wide text-muted'>
              {item.role}
            </p>
          </div>
        </div>
        <div className='flip-face flip-back flex flex-col justify-center rounded-3xl border border-accent/40 bg-elevated p-8'>
          <p className='text-lg leading-8'>{item.quote}</p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials({ items }: { items: readonly TestimonialItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const onScroll = () => {
    const track = trackRef.current;
    const first = track?.children[0];
    if (!track || !first) return;
    const stride = first.getBoundingClientRect().width + GAP;
    const index = Math.round(Math.abs(track.scrollLeft) / stride);
    setCurrent(Math.min(items.length - 1, Math.max(0, index)));
  };

  const goTo = (index: number) => {
    trackRef.current?.children[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  return (
    <div>
      <p className='mb-6 text-sm text-muted'>
        برای مشاهده بکشید و برای خواندن متن، روی کارت بروید
      </p>
      <ul
        ref={trackRef}
        onScroll={onScroll}
        aria-label='دیدگاه مشتریان'
        className='flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none]'
      >
        {items.map((item) => (
          <li key={item.id} className='w-[min(85vw,22rem)] shrink-0 snap-center'>
            <FlipCard item={item} />
          </li>
        ))}
      </ul>
      {items.length > 1 ? (
        <div className='mt-4 flex items-center justify-center gap-2'>
          {items.map((item, i) => (
            <button
              key={item.id}
              type='button'
              aria-label={`نمایش دیدگاه ${item.name}`}
              aria-current={i === current}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-6 bg-accent' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
