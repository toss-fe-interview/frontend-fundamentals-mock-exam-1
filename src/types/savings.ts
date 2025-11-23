/**
 * 적금 상품 타입 정의
 */
export interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number; // 연 이자율 (%)
  minMonthlyAmount: number; // 최소 월 납입액 (원)
  maxMonthlyAmount: number; // 최대 월 납입액 (원)
  availableTerms: number; // 가능한 저축 기간 (개월)
}

/**
 * 적금 계산 입력값
 */
export interface SavingsCalculationInput {
  targetAmount: number; // 목표 금액 (원)
  savingsTerm: number; // 저축 기간 (개월)
  monthlyAmount?: number; // 월 납입액 (원, 선택사항)
}

/**
 * 적금 계산 결과
 */
export interface SavingsCalculationResult {
  monthlyAmount: number; // 필요한 월 납입액 (원)
  totalAmount: number; // 총 납입액 (원)
  interestAmount: number; // 이자 금액 (원)
  finalAmount: number; // 최종 수령액 (원)
  difference: number; // 목표 금액과의 차이 (원)
}

/**
 * 상품별 계산 결과
 */
export interface ProductCalculationResult {
  product: SavingsProduct;
  calculation: SavingsCalculationResult;
  isRecommended: boolean; // 추천 여부
}
