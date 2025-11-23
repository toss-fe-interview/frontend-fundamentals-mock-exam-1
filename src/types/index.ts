import type { SAVING_PERIODS } from '@/constants'

export type SavingPeriodType = (typeof SAVING_PERIODS)[number] | 0

export type TabType = 'products' | 'results'

export interface SavingsProductType {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}