import type { SavingsProduct, SavingsGoal, CalculationResult } from '../types/domain';

/**
 * 적금 만기 금액을 계산합니다.
 *
 * 공식: 월 납입액 × 저축 기간 × (1 + 연이자율 × 0.5)
 *
 * @param monthlyAmount - 월 납입액
 * @param savingPeriod - 저축 기간 (개월)
 * @param annualRate - 연 이자율 (%)
 * @returns 만기 예상 금액
 */
export function calculateExpectedAmount(monthlyAmount: number, savingPeriod: number, annualRate: number): number {
  const rateDecimal = annualRate / 100;
  const expectedAmount = monthlyAmount * savingPeriod * (1 + rateDecimal * 0.5);
  return Math.floor(expectedAmount);
}

/**
 * 1,000원 단위로 반올림합니다.
 *
 * @param amount - 반올림할 금액
 * @returns 1,000원 단위로 반올림된 금액
 */
function roundToThousand(amount: number): number {
  return Math.round(amount / 1000) * 1000;
}

/**
 * 목표 금액 달성을 위한 권장 월 납입액을 계산합니다.
 *
 * 공식: 목표 금액 ÷ (저축 기간 × (1 + 연이자율 × 0.5))
 * 결과를 1,000원 단위로 반올림
 *
 * @param targetAmount - 목표 금액
 * @param savingPeriod - 저축 기간 (개월)
 * @param annualRate - 연 이자율 (%)
 * @returns 권장 월 납입액 (1,000원 단위)
 */
export function calculateRecommendedMonthlyAmount(
  targetAmount: number,
  savingPeriod: number,
  annualRate: number
): number {
  const rateDecimal = annualRate / 100;
  const monthlyAmount = targetAmount / (savingPeriod * (1 + rateDecimal * 0.5));
  return roundToThousand(monthlyAmount);
}

/**
 * 전체 계산 결과를 반환합니다.
 *
 * @param product - 선택한 상품
 * @param goal - 저축 목표
 * @returns 계산 결과
 */
export function calculateResults(product: SavingsProduct, goal: SavingsGoal): CalculationResult {
  const expectedAmount = calculateExpectedAmount(goal.monthlyAmount, goal.savingPeriod, product.annualRate);
  const differenceFromGoal = goal.targetAmount - expectedAmount;
  const recommendedMonthlyAmount = calculateRecommendedMonthlyAmount(
    goal.targetAmount,
    goal.savingPeriod,
    product.annualRate
  );

  return {
    expectedAmount,
    differenceFromGoal,
    recommendedMonthlyAmount,
  };
}
