'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { BidiText } from '@/components/ui/BidiText';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { siteConfig } from '@/config/site';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import {
  calculateTotal,
  formatUsd,
  pricingConfig,
  type PricingSelection,
} from '@/data/pricing';

/** مبلغ دلاری همیشه LTR ایزوله می‌شود تا نماد $ در متن فارسی جابه‌جا نشود. */
function Money({ value }: { value: number }) {
  return <bdi dir='ltr'>{formatUsd(value)}</bdi>;
}

function CheckIcon() {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 16 16'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.75'
      strokeLinecap='round'
      strokeLinejoin='round'
      className='mt-1 size-4 shrink-0 text-accent'
    >
      <path d='M3 8.5l3 3 7-7' />
    </svg>
  );
}

export function PricingConfigurator() {
  const id = useId();
  const [selection, setSelection] = useState<PricingSelection>({
    screenBlocks: 0,
    animations: 0,
    onboarding: false,
  });
  const [announcement, setAnnouncement] = useState('');
  const mounted = useRef(false);
  const { basePrice, includedFeatures, screens, animations, onboarding } = pricingConfig;

  const total = calculateTotal(selection);
  const shown = useAnimatedNumber(total);
  const extraScreens = selection.screenBlocks * screens.blockSize;

  // اعلام مبلغ نهایی به صفحه‌خوان (با تأخیر کوتاه تا مقادیر میانیِ انیمیشن خوانده نشوند)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const timer = window.setTimeout(
      () => setAnnouncement(`جمع تقریبی ${formatUsd(total)}`),
      400,
    );
    return () => window.clearTimeout(timer);
  }, [total]);

  const summary = [
    `پکیج پایه: ${formatUsd(basePrice)}`,
    extraScreens > 0 ? `${extraScreens} صفحهٔ اضافه` : null,
    selection.animations > 0 ? `${selection.animations} انیمیشن` : null,
    selection.onboarding ? 'آنبوردینگ' : null,
    `جمع تقریبی: ${formatUsd(total)}`,
  ]
    .filter(Boolean)
    .join(' | ');

  const quoteHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    'درخواست پیشنهاد قیمت',
  )}&body=${encodeURIComponent(summary)}`;

  return (
    <div className='grid gap-8 lg:grid-cols-[1.4fr_1fr]'>
      <div className='rounded-3xl border border-line bg-elevated p-8 md:p-10'>
        <h3 className='text-lg font-bold'>شامل در پکیج</h3>
        <ul className='mt-4 grid gap-3 sm:grid-cols-2'>
          {includedFeatures.map((feature) => (
            <li key={feature} className='flex gap-2 text-sm text-soft'>
              <CheckIcon />
              <span>
                <BidiText>{feature}</BidiText>
              </span>
            </li>
          ))}
        </ul>

        <h3 className='mt-10 text-lg font-bold'>افزودنی‌ها</h3>
        <div className='mt-6 flex flex-col gap-8'>
          <div>
            <div className='flex items-center justify-between gap-4'>
              <label htmlFor={`${id}-screens`} className='font-semibold'>
                صفحات اضافه (هر {screens.blockSize} صفحه: <Money value={screens.pricePerBlock} />)
              </label>
              <span dir='ltr' className='ltr-isolate font-mono text-sm text-soft'>
                +{extraScreens}
              </span>
            </div>
            <input
              id={`${id}-screens`}
              type='range'
              min={screens.min}
              max={screens.max}
              step={screens.step}
              value={selection.screenBlocks}
              onChange={(event) =>
                setSelection((s) => ({ ...s, screenBlocks: Number(event.target.value) }))
              }
              className='mt-3 w-full accent-accent'
            />
          </div>

          <div>
            <div className='flex items-center justify-between gap-4'>
              <label htmlFor={`${id}-animations`} className='font-semibold'>
                انیمیشن (هر مورد: <Money value={animations.price} />)
              </label>
              <span dir='ltr' className='ltr-isolate font-mono text-sm text-soft'>
                {selection.animations}
              </span>
            </div>
            <input
              id={`${id}-animations`}
              type='range'
              min={animations.min}
              max={animations.max}
              step={animations.step}
              value={selection.animations}
              onChange={(event) =>
                setSelection((s) => ({ ...s, animations: Number(event.target.value) }))
              }
              className='mt-3 w-full accent-accent'
            />
          </div>

          <label
            htmlFor={`${id}-onboarding`}
            className='flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-line p-4'
          >
            <span className='font-semibold'>
              <BidiText>آنبوردینگ (On-boarding)</BidiText> — <Money value={onboarding.price} />
            </span>
            <input
              id={`${id}-onboarding`}
              type='checkbox'
              role='switch'
              checked={selection.onboarding}
              onChange={(event) =>
                setSelection((s) => ({ ...s, onboarding: event.target.checked }))
              }
              className='size-5 accent-accent'
            />
          </label>
        </div>
      </div>

      <aside className='h-fit rounded-3xl border border-accent/40 bg-elevated p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]'>
        <p className='text-sm text-muted'>
          <BidiText>پکیج شما (Package)</BidiText>
        </p>
        <p dir='ltr' className='ltr-isolate mt-2 text-start text-5xl font-extrabold tabular-nums'>
          {formatUsd(shown)}
        </p>
        <p className='sr-only' aria-live='polite' aria-atomic='true'>
          {announcement}
        </p>
        <p className='mt-4 text-sm text-soft'>
          قیمت نهایی پس از بررسی جزئیات پروژه تأیید می‌شود.
        </p>
        <div className='mt-6'>
          <ButtonLink href={quoteHref} external arrow className='w-full'>
            دریافت پیشنهاد
          </ButtonLink>
        </div>
      </aside>
    </div>
  );
}
