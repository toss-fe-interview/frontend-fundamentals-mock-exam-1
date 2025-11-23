type SavingsProduct = {
  annualRate: number;
  availableTerms: number;
  id: string;
  maxMonthlyAmount: number;
  minMonthlyAmount: number;
  name: string;
};

type Result = {
  id: string;
  name: string;
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  period: number;
};

export type { SavingsProduct, Result };
