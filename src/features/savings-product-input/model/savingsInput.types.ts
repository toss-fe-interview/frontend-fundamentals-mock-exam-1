export interface SavingsInput {
  goalAmount: number | null;
  monthlyAmount: number | null;
  availableTerms: AvailableTerms;
}

export type AvailableTerms = 6 | 12 | 24;
