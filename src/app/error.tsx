'use client';

import { useEffect } from 'react';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { StatusPage } from '@/components/ui/StatusPage';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
    document.getElementById('status-title')?.focus();
  }, [error]);

  return (
    <StatusPage
      code='ERROR'
      title='مشکلی پیش آمد'
      description='هنگام بارگذاری این بخش خطایی رخ داد. دوباره تلاش کنید یا به صفحهٔ اصلی برگردید.'
    >
      <button
        type='button'
        onClick={reset}
        className='inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-sm font-semibold whitespace-nowrap text-accent-contrast transition-colors duration-300 hover:bg-white'
      >
        تلاش دوباره
      </button>
      <ButtonLink href='/' variant='secondary'>
        بازگشت به خانه
      </ButtonLink>
      {error.digest ? (
        <p className='w-full text-xs text-muted'>
          کد پیگیری: <bdi dir='ltr'>{error.digest}</bdi>
        </p>
      ) : null}
    </StatusPage>
  );
}
