'use client';

import dynamic from 'next/dynamic';

function Placeholder({ className = '' }: { className?: string }) {
  return <div aria-hidden='true' className={className} />;
}

/** بارگذاری تنبل (code-splitting) برای جلوگیری از سنگین شدن باندل اولیه. */
export const HeroSphere = dynamic(
  () => import('@/components/three/HeroSphere').then((mod) => mod.HeroSphere),
  { ssr: false, loading: () => <Placeholder className='mx-auto aspect-square w-full max-w-lg' /> },
);

export const DotGlobe = dynamic(
  () => import('@/components/three/DotGlobe').then((mod) => mod.DotGlobe),
  { ssr: false, loading: () => <Placeholder className='aspect-square w-full' /> },
);
