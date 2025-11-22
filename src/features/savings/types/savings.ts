export type SavingsPeriod = 6 | 12 | 18 | 24;

export type TabValue = 'products' | 'results';

export interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: SavingsPeriod;
}
