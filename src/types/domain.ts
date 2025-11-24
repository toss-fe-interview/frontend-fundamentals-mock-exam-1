export interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

export interface SavingsGoal {
  targetAmount: number;
  monthlyAmount: number;
  savingPeriod: number;
}

export interface CalculationResult {
  expectedAmount: number;
  differenceFromGoal: number;
  recommendedMonthlyAmount: number;
}
