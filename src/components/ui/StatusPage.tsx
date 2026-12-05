import type { ReactNode } from 'react';

type Props = {
  code: string;
  title: string;
  description: string;
  children?: ReactNode;
};

/** قالب مشترک صفحات وضعیت (404 / خطا). عنوان قابل فوکوس است. */
export function StatusPage({ code, title, description, children }: Props) {
  return (
    <section className='container-page flex min-h-[70dvh] flex-col items-start justify-center pt-[calc(var(--header-h)+4rem)] pb-24'>
      <p dir='ltr' className='ltr-isolate font-mono text-sm tracking-[0.2em] text-accent'>
        {code}
      </p>
      <h1
        id='status-title'
        tabIndex={-1}
        className='mt-4 text-4xl font-extrabold outline-none md:text-6xl'
      >
        {title}
      </h1>
      <p className='mt-6 max-w-xl text-lg text-soft'>{description}</p>
      {children ? <div className='mt-10 flex flex-wrap items-center gap-4'>{children}</div> : null}
    </section>
  );
}
