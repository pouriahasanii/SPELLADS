/** فلش «جلو»؛ در RTL به‌صورت خودکار آینه می‌شود. */
export function ArrowIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 16 16'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={`${className} shrink-0 rtl:-scale-x-100`}
    >
      <path d='M3 8h10M9 4l4 4-4 4' />
    </svg>
  );
}
