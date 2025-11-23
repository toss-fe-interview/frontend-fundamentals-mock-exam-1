/**
 * 적금 상품
 */
export interface SavingsProduct {
  /** ID */
  id: string;
  /** 이름 */
  name: string;
  /** 연 이자율 */
  annualRate: number;
  /** 최소 월 납입액 */
  minMonthlyAmount: number;
  /** 최대 월 납입액 */
  maxMonthlyAmount: number;
  /** 저축 기간 */
  availableTerms: number;
}
