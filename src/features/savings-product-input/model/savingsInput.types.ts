/** 적금 계산기 사용자 입력값  */
export interface SavingsInput {
  goalAmount: number | null;
  monthlyAmount: number | null;
  availableTerms: AvailableTerms;
}

/** 저축 기간 */
export type AvailableTerms = 6 | 12 | 24;
