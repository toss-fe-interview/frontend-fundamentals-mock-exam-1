import type { SavingsProduct } from '../types/savings';

/**
 * 적금 계산 결과 타입
 */
export interface SavingsCalculationResult {
  expectedAmount: number; // 예상 수익 금액 (원)
  difference: number; // 목표 금액과의 차이 (원)
  recommendedMonthlyAmount: number; // 추천 월 납입 금액 (원)
}

/**
 * 적금 계산 함수
 * @param selectedProduct 선택된 적금 상품
 * @param monthlyAmount 월 납입액 (원)
 * @param targetAmount 목표 금액 (원)
 * @param term 저축 기간 (개월)
 * @returns 계산 결과 또는 null (상품이 선택되지 않은 경우)
 */
export function calculateSavings(
  selectedProduct: SavingsProduct | null,
  monthlyAmount: number | undefined,
  targetAmount: number | undefined,
  term: number
): SavingsCalculationResult | null {
  if (!selectedProduct) {
    return null;
  }

  const annualRate = selectedProduct.annualRate / 100; // %를 소수로 변환 (예: 3.2% -> 0.032)
  const rateMultiplier = 1 + annualRate * 0.5; // (1 + 연이자율 * 0.5)

  // 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  let expectedAmount = 0;
  if (monthlyAmount !== undefined && monthlyAmount > 0) {
    expectedAmount = monthlyAmount * term * rateMultiplier;
  }

  // 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
  let difference = 0;
  if (targetAmount !== undefined && targetAmount > 0) {
    difference = targetAmount - expectedAmount;
  }

  // 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
  // 1,000원 단위로 반올림
  let recommendedMonthlyAmount = 0;
  if (targetAmount !== undefined && targetAmount > 0) {
    const calculated = targetAmount / (term * rateMultiplier);
    // 1,000원 단위로 반올림
    recommendedMonthlyAmount = Math.round(calculated / 1000) * 1000;
  }

  return {
    expectedAmount: Math.round(expectedAmount),
    difference: Math.round(difference),
    recommendedMonthlyAmount,
  };
}
