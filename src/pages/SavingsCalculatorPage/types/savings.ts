/**
 * 저축 목표 입력값
 */
export interface SavingsGoal {
  /** 목표 금액 (원) */
  targetAmount: number;
  /** 월 납입액 (원) */
  monthlyAmount: number;
  /** 저축 기간 (개월) */
  term: number;
}

/**
 * 계산 결과
 */
export interface CalculationResult {
  /** 예상 수익 금액 (원) */
  expectedAmount: number;
  /** 목표 금액과의 차이 (원) */
  difference: number;
  /** 추천 월 납입 금액 (원) */
  recommendedMonthlyAmount: number;
}
