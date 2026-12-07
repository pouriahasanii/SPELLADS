'use client';

import Link from 'next/link';
import { useEffect, useRef, type RefObject } from 'react';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { siteConfig, type NavItem } from '@/config/site';

type Props = {
  id: string;
  open: boolean;
  onClose: () => void;
  items: readonly NavItem[];
  activeId: string | null;
  toggleRef: RefObject<HTMLElement | null>;
};

const FOCUSABLE = 'a[href], button:not([disabled])';

export function MobileMenu({ id, open, onClose, items, activeId, toggleRef }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        toggleRef.current?.focus();
      }
      return;
    }

    wasOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    const getCycle = (): HTMLElement[] => {
      const inside = panel
        ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
        : [];
      return toggleRef.current ? [toggleRef.current, ...inside] : inside;
    };

    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const cycle = getCycle();
      if (cycle.length === 0) return;
      const first = cycle[0];
      const last = cycle[cycle.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const mq = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onBreakpoint);
    };
  }, [open, onClose, toggleRef]);

  return (
    <div
      id={id}
      ref={panelRef}
      role='dialog'
      aria-modal='true'
      aria-label='منوی اصلی'
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background/95 pt-[calc(var(--header-h)+1.5rem)] pb-8 backdrop-blur-xl transition-[opacity,visibility,transform] duration-300 ease-(--ease-standard) lg:hidden ${
        open
          ? 'visible translate-y-0 opacity-100'
          : 'invisible -translate-y-2 opacity-0'
      }`}
    >
      <nav aria-label='ناوبری موبایل' className='container-page flex-1'>
        <ul className='flex flex-col'>
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id} className='border-b border-line'>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? 'location' : undefined}
                  className={`flex items-center justify-between py-5 text-2xl font-bold transition-colors duration-300 ${
                    active ? 'text-accent' : 'text-foreground hover:text-accent'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className='container-page pt-8'>
        <ButtonLink
          href={siteConfig.bookCallUrl}
          external
          arrow
          onClick={onClose}
          className='w-full'
        >
          {siteConfig.bookCallLabel}
        </ButtonLink>
      </div>
    </div>
  );
}
