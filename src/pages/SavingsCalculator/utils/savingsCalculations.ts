import type { SavingsProduct } from '../types/savings';

/**
 * NOTE: 적금 계산 결과를 반환합니다.
 * @param targetAmount - 목표 금액
 * @param monthlyDeposit - 월 납입액
 * @param savingsPeriod - 저축 기간 (개월)
 * @param product - 선택된 상품
 * @returns 계산 결과 객체 또는 null
 */
export function calculateSavingsResults(
  targetAmount: number,
  monthlyDeposit: number,
  savingsPeriod: number,
  product: SavingsProduct | null
) {
  if (!product) {
    return null;
  }

  // NOTE: 이자 계산을 위한 비율
  const interestFactor = 1 + (product.annualRate / 100) * 0.5;

  // NOTE: 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const expectedAmount = Math.round(monthlyDeposit * savingsPeriod * interestFactor);

  // NOTE: 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
  const difference = targetAmount - expectedAmount;

  // NOTE: 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5)) (1000원 단위 반올림)
  const recommendedMonthly = Math.round(targetAmount / (savingsPeriod * interestFactor) / 1000) * 1000;

  return {
    expectedAmount,
    difference,
    recommendedMonthly,
  };
}
