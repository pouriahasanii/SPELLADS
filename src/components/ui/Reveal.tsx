'use client';

import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** ورود تدریجی بلوک هنگام اسکرول: translateY(24px) → 0 و fade-in. */
export function Reveal({ children, className = '', delay = 0 }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : undefined }}
      className={`transition duration-700 ease-(--ease-standard) ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
