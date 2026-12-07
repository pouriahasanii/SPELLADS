/**
 * TODO(phase-0): اعداد زیر با docs/extracted/pricing.json جایگزین شود.
 * قیمت‌های افزودنی‌ها (450 / 550 / 350) از سند آمده‌اند؛ قیمت پایه و بازهٔ اسلایدرها نمونه است.
 */
export const pricingConfig = {
  basePrice: 3500,
  includedFeatures: [
    'توسعهٔ سرتاسری (End-to-End Development)',
    'ساخت بومی iOS و Android',
    'شامل طراحی UI/UX',
    'پشتیبانی و به‌روزرسانی پس از انتشار',
    'جریان کار توسعه مبتنی بر هوش مصنوعی',
  ],
  screens: { blockSize: 10, pricePerBlock: 450, min: 0, max: 10, step: 1 },
  animations: { price: 350, min: 0, max: 20, step: 1 },
  onboarding: { price: 550 },
} as const;

export type PricingSelection = {
  screenBlocks: number;
  animations: number;
  onboarding: boolean;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Math.round(value)));

/** Total = Base + onboarding + screenBlocks * 450 + animations * 350 */
export function calculateTotal(selection: PricingSelection): number {
  const { basePrice, screens, animations, onboarding } = pricingConfig;
  const blocks = clamp(selection.screenBlocks, screens.min, screens.max);
  const anims = clamp(selection.animations, animations.min, animations.max);
  return (
    basePrice +
    (selection.onboarding ? onboarding.price : 0) +
    blocks * screens.pricePerBlock +
    anims * animations.price
  );
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}
