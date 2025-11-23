export interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

export interface UserInput {
  targetAmount: number | null;
  monthlyAmount: number | null;
  termMonths: number | null;
}

export interface FilterStatus {
  isFilterActive: boolean;
  isPartialFilter: boolean;
  isInvalid: boolean;
}

export interface SelectionState {
  selectedProductId: string | null;
}

export interface CalculationResult {
  finalAmount: number;
  diffFromTarget: number;
  recommendedMonthlyAmount: number;
}
