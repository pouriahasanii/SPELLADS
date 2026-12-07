'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { BidiText } from '@/components/ui/BidiText';
import { siteConfig } from '@/config/site';
import type { IntelligenceTab } from '@/data/home';

function TabContent({ tab }: { tab: IntelligenceTab }) {
  return (
    <>
      <p dir='ltr' className='ltr-isolate text-start font-mono text-xs text-muted'>
        {tab.path}
      </p>
      <h3 className='mt-3 text-2xl font-bold'>
        <span className='ltr-isolate'>{tab.title}</span>
      </h3>
      <p className='mt-2 text-soft'>{tab.summary}</p>
      <ul className='mt-6 grid gap-4 sm:grid-cols-2'>
        {tab.features.map((feature) => (
          <li key={feature.title} className='rounded-xl border border-line bg-white/[0.02] p-4'>
            <p className='font-semibold'>
              <BidiText>{feature.title}</BidiText>
            </p>
            <p className='mt-1 text-sm text-soft'>{feature.body}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

type Props = {
  tabs: readonly IntelligenceTab[];
  version: string;
};

export function IntelligenceExplorer({ tabs, version }: Props) {
  const baseId = useId();
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [openId, setOpenId] = useState<string | null>(tabs[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(0, tabs.findIndex((tab) => tab.id === activeId));
  const active = tabs[activeIndex];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = activeIndex;
    // RTL: ArrowLeft = بعدی، ArrowRight = قبلی
    if (event.key === 'ArrowLeft') next = (activeIndex + 1) % tabs.length;
    else if (event.key === 'ArrowRight') next = (activeIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;

    event.preventDefault();
    setActiveId(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className='overflow-hidden rounded-2xl border border-line bg-elevated shadow-2xl'>
      <div className='flex items-center gap-3 border-b border-line px-4 py-3'>
        <span aria-hidden='true' className='flex gap-1.5'>
          <span className='size-2.5 rounded-full bg-white/20' />
          <span className='size-2.5 rounded-full bg-white/20' />
          <span className='size-2.5 rounded-full bg-white/20' />
        </span>
        <span dir='ltr' className='ltr-isolate rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs'>
          {siteConfig.name}
        </span>
        <span dir='ltr' className='ltr-isolate ms-auto font-mono text-xs text-muted'>
          {version}
        </span>
      </div>

      <div className='hidden md:block'>
        <div
          role='tablist'
          aria-label='بخش‌های لایهٔ هوشمندی'
          onKeyDown={onKeyDown}
          className='flex gap-1 overflow-x-auto border-b border-line px-3'
        >
          {tabs.map((tab, i) => {
            const selected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type='button'
                role='tab'
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                className={`relative px-4 py-3 text-sm whitespace-nowrap transition-colors duration-300 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-accent after:transition-opacity ${
                  selected ? 'text-white after:opacity-100' : 'text-muted after:opacity-0 hover:text-white'
                }`}
              >
                <span dir='ltr' className='ltr-isolate'>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
        <div
          key={active.id}
          role='tabpanel'
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          tabIndex={0}
          className='panel-in p-8'
        >
          <TabContent tab={active} />
        </div>
      </div>

      <div className='md:hidden'>
        {tabs.map((tab) => {
          const open = openId === tab.id;
          return (
            <div key={tab.id} className='border-b border-line last:border-b-0'>
              <h3>
                <button
                  type='button'
                  aria-expanded={open}
                  aria-controls={`${baseId}-m-${tab.id}`}
                  onClick={() => setOpenId(open ? null : tab.id)}
                  className='flex w-full items-center justify-between px-4 py-4 text-start font-semibold'
                >
                  <span dir='ltr' className='ltr-isolate'>
                    {tab.label}
                  </span>
                  <svg
                    aria-hidden='true'
                    viewBox='0 0 16 16'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  >
                    <path d='M4 6l4 4 4-4' />
                  </svg>
                </button>
              </h3>
              {open ? (
                <div id={`${baseId}-m-${tab.id}`} className='panel-in px-4 pb-6'>
                  <TabContent tab={tab} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
