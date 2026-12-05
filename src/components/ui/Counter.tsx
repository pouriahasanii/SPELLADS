'use client';

import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Props = {
  to: number;
  label: string;
  suffix?: string;
  duration?: number;
};

/** شمارنده: IntersectionObserver + requestAnimationFrame با easing؛ عدد و نمادها همیشه LTR اما سمت راست هم‌تراز با برچسب فارسی. */
export function Counter({ to, label, suffix = '', duration = 1800 }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, to, duration]);

  const shown = reduced ? to : value;

  return (
    <div ref={ref}>
      <p
        dir='ltr'
        className='ltr-isolate text-right text-4xl font-extrabold tabular-nums md:text-5xl'
      >
        {shown}
        {suffix}
      </p>
      <p className='mt-1 text-sm text-muted'>{label}</p>
    </div>
  );
}
