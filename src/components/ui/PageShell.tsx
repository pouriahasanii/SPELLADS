import type { ReactNode } from 'react';
import { BidiText } from '@/components/ui/BidiText';

type Props = {
  title: string;
  eyebrow?: string;
  description?: string;
  phase?: string;
  id?: string;
  children?: ReactNode;
};

export function PageShell({ title, eyebrow, description, phase, id, children }: Props) {
  return (
    <section
      id={id}
      className='container-page pt-[calc(var(--header-h)+4rem)] pb-24'
    >
      {eyebrow ? (
        <p className='mb-4 text-sm font-semibold text-accent'>{eyebrow}</p>
      ) : null}
      <h1 className='text-4xl font-extrabold md:text-6xl'>
        <BidiText>{title}</BidiText>
      </h1>
      {description ? (
        <p className='mt-6 max-w-2xl text-lg text-soft'>
          <BidiText>{description}</BidiText>
        </p>
      ) : null}
      {phase ? (
        <p className='mt-10 inline-flex rounded-full border border-line px-4 py-2 text-sm text-muted'>
          {phase}
        </p>
      ) : null}
      {children}
    </section>
  );
}
