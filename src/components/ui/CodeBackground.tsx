'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * پس‌زمینهٔ کد در حال تایپ. همیشه dir=ltr؛ با خروج از viewport متوقف می‌شود؛
 * به‌جای رندر React مستقیماً textContent را تغییر می‌دهد تا مصرف CPU کم بماند.
 * از زیر هدر ثابت (--header-h) شروع می‌شود تا با دکمه‌های هدر هم‌پوشانی نداشته باشد.
 */
export function CodeBackground({ code }: { code: string }) {
  const preRef = useRef<HTMLPreElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    if (reduced) {
      pre.textContent = code;
      return;
    }

    let index = 0;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(pre);

    const id = window.setInterval(() => {
      if (!visible) return;
      index = index >= code.length + 40 ? 0 : index + 1;
      pre.textContent = code.slice(0, Math.min(index, code.length));
    }, 70);

    return () => {
      window.clearInterval(id);
      observer.disconnect();
    };
  }, [code, reduced]);

  return (
    <pre
      ref={preRef}
      dir='ltr'
      aria-hidden='true'
      className='pointer-events-none absolute inset-x-0 bottom-0 top-(--header-h) overflow-hidden p-8 font-mono text-xs leading-6 text-white/10 select-none [mask-image:linear-gradient(to_bottom,black,transparent_85%)]'
    />
  );
}
