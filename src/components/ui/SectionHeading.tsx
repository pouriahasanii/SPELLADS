import { BidiText } from '@/components/ui/BidiText';

type Props = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
};

export function SectionHeading({ id, title, eyebrow, description }: Props) {
  return (
    <div className='mb-12 max-w-3xl'>
      {eyebrow ? (
        <p className='mb-3 text-sm font-semibold text-accent'>{eyebrow}</p>
      ) : null}
      <h2 id={id} className='text-3xl font-extrabold md:text-5xl'>
        <BidiText>{title}</BidiText>
      </h2>
      {description ? (
        <p className='mt-4 text-lg text-soft'>
          <BidiText>{description}</BidiText>
        </p>
      ) : null}
    </div>
  );
}
