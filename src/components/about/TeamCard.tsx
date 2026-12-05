import { Reveal } from '@/components/ui/Reveal';
import type { TeamMember } from '@/data/about';

export function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <Reveal delay={index * 100} className='h-full'>
      <article className='h-full rounded-3xl border border-line bg-elevated p-8'>
        <span
          aria-hidden='true'
          className='flex size-16 items-center justify-center rounded-full bg-accent text-lg font-bold text-accent-contrast'
        >
          {initials}
        </span>
        <h3 dir='ltr' className='ltr-isolate mt-5 text-start text-xl font-bold'>
          {member.name}
        </h3>
        <p className='mt-1 text-sm font-semibold text-accent'>{member.role}</p>
        <p className='mt-3 text-sm text-soft'>{member.bio}</p>
      </article>
    </Reveal>
  );
}
