/**
 * 적금 상품 타입 정의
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
  /** 이용 가능한 저축 기간 (개월) */
  availableTerms: number;
}
