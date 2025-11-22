/**
 * 예상 수익 금액을 계산합니다.
 * 공식: 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
 * @param monthlyAmount 월 납입액
 * @param period 저축 기간 (개월)
 * @param annualRate 연 이자율 (%)
 * @returns 예상 수익 금액
 */
export function calculateExpectedAmount(monthlyAmount: number, period: number, annualRate: number): number {
  return monthlyAmount * period * (1 + (annualRate / 100) * 0.5);
}

/**
 * 목표 금액과의 차이를 계산합니다.
 * @param targetAmount 목표 금액
 * @param expectedAmount 예상 수익 금액
 * @returns 목표 금액과의 차이
 */
export function calculateDifference(targetAmount: number, expectedAmount: number): number {
  return targetAmount - expectedAmount;
}

/**
 * 추천 월 납입 금액을 계산합니다.
 * 공식: 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
 * 1,000원 단위로 반올림합니다.
 * @param targetAmount 목표 금액
 * @param period 저축 기간 (개월)
 * @param annualRate 연 이자율 (%)
 * @returns 추천 월 납입 금액 (1,000원 단위 반올림)
 */
export function calculateRecommendedMonthlyAmount(targetAmount: number, period: number, annualRate: number): number {
  const denominator = period * (1 + (annualRate / 100) * 0.5);
  const recommended = targetAmount / denominator;
  return Math.round(recommended / 1000) * 1000;
}
