/**
 * 적금 상품 데이터 타입
 */
export interface SavingsProduct {
  /** 상품 고유 ID */
  id: string;
  /** 상품명 */
  name: string;
  /** 연 이자율 (%) */
  annualRate: number;
  /** 최소 월 납입액 (원) */
  minMonthlyAmount: number;
  /** 최대 월 납입액 (원) */
  maxMonthlyAmount: number;
  /** 가능한 저축 기간 (개월) */
  availableTerms: number;
}

/**
 * 저축 기간 옵션
 */
export type SavingsTerm = 6 | 12 | 18 | 24;

/**
 * 사용자 입력 데이터
 */
export interface SavingsInput {
  /** 목표 금액 (원) */
  targetAmount: number;
  /** 월 납입액 (원) */
  monthlyAmount: number;
  /** 저축 기간 (개월) */
  term: SavingsTerm;
}

/**
 * 계산 결과 데이터
 */
export interface SavingsResult {
  /** 총 납입액 (원) */
  totalDeposit: number;
  /** 예상 이자 수익 (원) */
  expectedInterest: number;
  /** 만기 금액 (원) */
  maturityAmount: number;
  /** 목표 금액과의 차이 (원) - 양수: 초과, 음수: 부족 */
  differenceFromTarget: number;
  /** 목표 달성을 위한 추천 월 납입액 (원) */
  recommendedMonthlyAmount: number;
}

/**
 * API 에러 타입
 */
export interface ApiError {
  message: string;
  status?: number;
}
