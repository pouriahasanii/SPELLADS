import { BidiText } from '@/components/ui/BidiText';
import type { LegalDoc } from '@/data/legal';

type Props = {
  doc: LegalDoc;
  contactEmail: string;
};

/** نمایش متن حقوقی: فهرست مطالب چسبان با انکر، هشدار پیش‌نویس و ایمیل ایزوله‌شده LTR. */
export function LegalDocument({ doc, contactEmail }: Props) {
  return (
    <div className='mt-12 grid gap-12 lg:grid-cols-[16rem_1fr]'>
      <nav
        aria-label='فهرست مطالب'
        className='h-fit lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]'
      >
        <ol className='flex flex-col gap-2 text-sm text-soft'>
          {doc.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className='transition-colors hover:text-white'>
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className='max-w-3xl'>
        <p role='note' className='rounded-xl border border-accent/40 bg-elevated p-4 text-sm text-soft'>
          این متن پیش‌نویس است و هنوز مورد بازبینی حقوقی قرار نگرفته است.
        </p>

        {doc.sections.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`} className='mt-10 text-2xl font-bold'>
              <BidiText>{section.heading}</BidiText>
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className='mt-3 text-soft'>
                <BidiText>{paragraph}</BidiText>
              </p>
            ))}
          </section>
        ))}

        <p className='mt-12 border-t border-line pt-6 text-soft'>
          برای پرسش‌ها دربارهٔ این متن:{' '}
          <a href={`mailto:${contactEmail}`} className='text-accent underline underline-offset-4'>
            <bdi dir='ltr'>{contactEmail}</bdi>
          </a>
        </p>
      </div>
    </div>
  );
}
