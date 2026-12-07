'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { navItems, siteConfig } from '@/config/site';
import { useScrollSpy } from '@/hooks/useScrollSpy';

const MENU_ID = 'mobile-menu';
const sectionIds = navItems.flatMap((item) =>
  item.sectionId ? [item.sectionId] : [],
);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const spyId = useScrollSpy(sectionIds, pathname === '/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const activeId =
    navItems.find((item) => {
      if (item.sectionId) return item.sectionId === spyId;
      if (item.pathPrefix) return pathname.startsWith(item.pathPrefix);
      return false;
    })?.id ?? null;

  const solid = scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-(--header-h) border-b transition-[background-color,backdrop-filter,border-color] duration-300 ${
          solid
            ? 'border-line bg-background/70 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className='container-page flex h-full items-center justify-between gap-6'>
          <Link
            href='/'
            className='shrink-0 font-bold'
            aria-label={`${siteConfig.name} - صفحه اصلی`}
            onClick={closeMenu}
          >
            <span dir='ltr' className='inline-block tracking-[0.18em]'>
              {siteConfig.name}
            </span>
          </Link>

          <nav aria-label='ناوبری اصلی' className='hidden lg:block'>
            <ul className='flex items-center gap-10'>
              {navItems.map((item) => {
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'location' : undefined}
                      className={`relative py-2 text-sm whitespace-nowrap transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 ${
                        active ? 'text-white after:scale-x-100' : 'text-soft'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className='flex items-center gap-3'>
            <ButtonLink
              href={siteConfig.bookCallUrl}
              external
              arrow
              size='sm'
              className='hidden lg:inline-flex'
            >
              {siteConfig.bookCallLabel}
            </ButtonLink>
            <button
              ref={toggleRef}
              type='button'
              className='inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden'
              aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                aria-hidden='true'
                viewBox='0 0 24 24'
                className='size-5'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.75'
                strokeLinecap='round'
              >
                {menuOpen ? (
                  <path d='M6 6l12 12M18 6L6 18' />
                ) : (
                  <path d='M4 7h16M4 12h16M4 17h16' />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        id={MENU_ID}
        open={menuOpen}
        onClose={closeMenu}
        items={navItems}
        activeId={activeId}
        toggleRef={toggleRef}
      />
    </>
  );
}
