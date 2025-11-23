export interface SavingsProductParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface SavingsProductResponse {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}
