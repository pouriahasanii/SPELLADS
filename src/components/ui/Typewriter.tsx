'use client';

import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Phase = 'typing' | 'pausing' | 'deleting';
type State = { index: number; length: number; phase: Phase };

type Props = {
  phrases: readonly string[];
  typeMs?: number;
  deleteMs?: number;
  pauseMs?: number;
};

/**
 * ماشین‌تحریر با ماشین حالت typing / pausing / deleting.
 * متن کامل اولین جمله برای خروجی دسترس‌پذیر/SEO در sr-only می‌ماند و ارتفاع با بلندترین جمله رزرو می‌شود.
 */
export function Typewriter({
  phrases,
  typeMs = 55,
  deleteMs = 28,
  pauseMs = 1800,
}: Props) {
  const reduced = usePrefersReducedMotion();
  const [state, setState] = useState<State>({
    index: 0,
    length: 0,
    phase: 'typing',
  });

  useEffect(() => {
    if (reduced || phrases.length === 0) return;

    const total = Array.from(phrases[state.index]).length;
    let delay: number;
    let next: State;

    if (state.phase === 'typing') {
      if (state.length < total) {
        delay = typeMs;
        next = { ...state, length: state.length + 1 };
      } else {
        delay = 0;
        next = { ...state, phase: 'pausing' };
      }
    } else if (state.phase === 'pausing') {
      delay = pauseMs;
      next = { ...state, phase: 'deleting' };
    } else if (state.length > 0) {
      delay = deleteMs;
      next = { ...state, length: state.length - 1 };
    } else {
      delay = 400;
      next = {
        index: (state.index + 1) % phrases.length,
        length: 0,
        phase: 'typing',
      };
    }

    const id = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(id);
  }, [state, reduced, phrases, typeMs, deleteMs, pauseMs]);

  const first = phrases[0] ?? '';
  const shown = reduced
    ? first
    : Array.from(phrases[state.index] ?? '')
        .slice(0, state.length)
        .join('');

  return (
    <>
      <span className='sr-only'>{first}</span>
      <span aria-hidden='true' className='grid'>
        {phrases.map((phrase) => (
          <span key={phrase} className='invisible col-start-1 row-start-1'>
            {phrase}
          </span>
        ))}
        <span className='col-start-1 row-start-1'>
          {shown}
          <span className='cursor-blink' />
        </span>
      </span>
    </>
  );
}
