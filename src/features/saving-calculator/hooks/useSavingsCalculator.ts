import type { SavingsProduct } from '../types';

interface UseSavingsCalculatorParams {
  targetAmount: number;
  monthlyPayment: number;
  term: number;
  selectedProduct: SavingsProduct | null;
}

interface UseSavingsCalculatorResult {
  expectedAmount: number;
  difference: number;
  recommendedMonthlyPayment: number;
}

function useSavingsCalculator({
  targetAmount,
  monthlyPayment,
  term,
  selectedProduct,
}: UseSavingsCalculatorParams): UseSavingsCalculatorResult {
  if (!selectedProduct) {
    return {
      expectedAmount: 0,
      difference: 0,
      recommendedMonthlyPayment: 0,
    };
  }

  const annualRate = selectedProduct.annualRate / 100; // 퍼센트를 소수로 변환

  // 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const expectedAmount = monthlyPayment * term * (1 + annualRate * 0.5);

  // 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
  const difference = targetAmount - expectedAmount;

  // 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
  // 1,000원 단위로 반올림
  const rawRecommendedAmount = targetAmount / (term * (1 + annualRate * 0.5));
  const recommendedMonthlyPayment = Math.round(rawRecommendedAmount / 1000) * 1000;

  return {
    expectedAmount: Math.round(expectedAmount),
    difference: Math.round(difference),
    recommendedMonthlyPayment,
  };
}

export default useSavingsCalculator;
