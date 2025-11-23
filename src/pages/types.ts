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

type Filter = {
  targetAmount: number;
  monthlyPayment: number;
  term: number;
};

export type { SavingsProduct, Result, Filter };
