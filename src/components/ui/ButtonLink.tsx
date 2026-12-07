import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowIcon } from '@/components/ui/ArrowIcon';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
  external?: boolean;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-300';

const variants = {
  primary: 'bg-accent text-accent-contrast hover:bg-white',
  secondary: 'border border-line text-foreground hover:border-white/40 hover:bg-white/5',
} as const;

const sizes = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-7 text-sm',
} as const;

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  external = false,
  arrow = false,
  className = '',
  onClick,
}: Props) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
  const content = (
    <>
      {children}
      {arrow ? <ArrowIcon /> : null}
    </>
  );

  if (external) {
    const isWeb = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(isWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
