export const TABS = {
  PRODUCTS: 'products',
  RESULTS: 'results',
} as const;

export type TabValue = (typeof TABS)[keyof typeof TABS];

export const SAVINGS_TERMS = [6, 12, 24] as const;

export const INCREMENT_AMOUNTS = [1000000, 100000, 10000] as const;

export const API_ENDPOINTS = {
  SAVINGS_PRODUCTS: '/api/savings-products',
} as const;

export const DEFAULT_FILTER = {
  targetAmount: 0,
  monthlyPayment: 0,
  term: 12,
} as const;

export const CALCULATION = {
  INTEREST_RATE_MULTIPLIER: 0.5,
  ROUNDING_UNIT: 1000,
} as const;
