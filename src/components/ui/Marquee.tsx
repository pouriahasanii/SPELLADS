type Props = {
  items: readonly string[];
  label: string;
};

/**
 * نوار متحرک CSS-only. جهت حرکت در RTL معکوس است (translateX مثبت)؛
 * با hover/focus متوقف می‌شود و با prefers-reduced-motion ثابت می‌ماند.
 * نسخهٔ دوم برای حلقهٔ یکدست است و aria-hidden دارد.
 */
export function Marquee({ items, label }: Props) {
  const row = [...items, ...items];

  const renderCopy = (hidden: boolean) => (
    <ul
      aria-hidden={hidden ? true : undefined}
      className='flex shrink-0 items-center gap-12 pe-12'
    >
      {row.map((item, index) => (
        <li
          key={`${item}-${index}`}
          dir='ltr'
          className='ltr-isolate font-mono text-lg font-semibold whitespace-nowrap text-muted'
        >
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      role='group'
      aria-label={label}
      className='marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'
    >
      <div className='marquee-track flex w-max'>
        {renderCopy(false)}
        {renderCopy(true)}
      </div>
    </div>
  );
}
