import { SavingsProduct } from '../types/savingsProduct';

export function calculateSavingsResults(
  selectedProduct: SavingsProduct | null,
  goalAmount: number,
  monthlyAmount: number,
  term: number
) {
  if (!selectedProduct) return null;

  const annualRate = selectedProduct.annualRate / 100;

  // 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const expectedAmount = monthlyAmount * term * (1 + annualRate * 0.5);

  // 목표 금액과의 차이 = 예상 수익 금액 - 목표 금액
  const difference = expectedAmount - goalAmount;

  // 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
  const recommendedMonthlyAmount = goalAmount / (term * (1 + annualRate * 0.5));
  const roundedRecommendedAmount = Math.round(recommendedMonthlyAmount / 1000) * 1000;

  return {
    expectedAmount: Math.floor(expectedAmount).toLocaleString('ko-KR'),
    difference,
    differenceAmount: Math.floor(difference).toLocaleString('ko-KR'),
    recommendedMonthlyAmount: roundedRecommendedAmount.toLocaleString('ko-KR'),
  };
}
