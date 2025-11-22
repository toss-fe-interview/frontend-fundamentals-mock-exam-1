import type { SavingsPeriod } from '../types/savings';

export const SAVINGS_CONSTANTS = {
  SPACING: {
    SMALL: 8,
    MEDIUM: 16,
    LARGE: 24,
    EXTRA_LARGE: 40,
    RECOMMENDED_PRODUCTS_HEADER: 12,
  },
  PERIODS: [
    { value: 6 as SavingsPeriod, label: '6개월' },
    { value: 12 as SavingsPeriod, label: '12개월' },
    { value: 24 as SavingsPeriod, label: '24개월' },
  ] as const,
  CURRENCY: {
    SYMBOL: '원',
  },
  DEFAULT_PERIOD: 12 as SavingsPeriod,
  RECOMMENDED_PRODUCTS_COUNT: 2,
} as const;
