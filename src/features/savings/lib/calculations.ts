/**
 * 적금 계산 관련 순수 함수들
 */

/**
 * 예상 수익 금액 계산
 *
 * 공식: 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
 *
 * @param monthlyAmount - 월 납입액
 * @param savingPeriod - 저축 기간 (개월)
 * @param annualRate - 연 이자율 (백분율, 예: 3.2)
 * @returns 예상 수익 금액
 */
export function calculateExpectedAmount(monthlyAmount: number, savingPeriod: number, annualRate: number): number {
  // 연이자율을 백분율에서 소수로 변환 (예: 3.2 -> 0.032)
  const rate = annualRate / 100;

  return monthlyAmount * savingPeriod * (1 + rate * 0.5);
}

/**
 * 목표 금액과의 차이 계산
 *
 * 공식: 목표 금액 - 예상 수익 금액
 *
 * @param targetAmount - 목표 금액
 * @param expectedAmount - 예상 수익 금액
 * @returns 목표 금액과의 차이 (양수: 목표 초과, 음수: 목표 부족)
 */
export function calculateDifference(targetAmount: number, expectedAmount: number): number {
  return targetAmount - expectedAmount;
}

/**
 * 추천 월 납입 금액 계산
 *
 * 공식: 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
 * 결과를 1,000원 단위로 반올림
 *
 * @param targetAmount - 목표 금액
 * @param savingPeriod - 저축 기간 (개월)
 * @param annualRate - 연 이자율 (백분율, 예: 3.2)
 * @returns 추천 월 납입 금액 (1,000원 단위 반올림)
 */
export function calculateRecommendedMonthly(targetAmount: number, savingPeriod: number, annualRate: number): number {
  // 연이자율을 백분율에서 소수로 변환
  const rate = annualRate / 100;

  const monthlyAmount = targetAmount / (savingPeriod * (1 + rate * 0.5));

  // 1,000원 단위로 반올림
  return Math.round(monthlyAmount / 1000) * 1000;
}
