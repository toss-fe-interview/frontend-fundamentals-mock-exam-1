import { SAVING_PERIOD_OPTIONS } from './constants';

export interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

export type TabValue = 'products' | 'results';

export type SavingPeriod = (typeof SAVING_PERIOD_OPTIONS)[number]['value'];

export interface CalculationResults {
  expectedAmount: number;
  difference: number;
  recommendedMonthlyPayment: number;
}
