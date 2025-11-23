import { INTEREST_RATE_COEFFICIENT, THOUSAND_UNIT } from '../constants/savings';
import type { SavingsProduct } from '../types/savings';

// 계산 로직 유틸 함수
export function calculateExpectedEarning(monthlyAmount: number, term: number, annualRate: number): number {
  return monthlyAmount * term * (1 + annualRate * INTEREST_RATE_COEFFICIENT);
}

export function calculateDiffFromGoal(goalAmount: number, expectedEarning: number): number {
  return goalAmount - expectedEarning;
}

export function calculateRecommendedMonthlyAmount(goalAmount: number, term: number, annualRate: number): number {
  const rawAmount = goalAmount / (term * (1 + annualRate * INTEREST_RATE_COEFFICIENT));
  return Math.round(rawAmount / THOUSAND_UNIT) * THOUSAND_UNIT;
}

// 필터링 로직
export function isProductMatchingFilter(product: SavingsProduct, term: number, monthlyAmount: number | null): boolean {
  const isTermMatching = product.availableTerms === term;
  const isAmountInRange =
    monthlyAmount === null || (monthlyAmount >= product.minMonthlyAmount && monthlyAmount <= product.maxMonthlyAmount);

  return isTermMatching && isAmountInRange;
}

// 계산 가능 여부 체크
export function canCalculateExpectedEarning(
  selectedProduct: SavingsProduct | null,
  monthlyAmount: number | null
): boolean {
  return selectedProduct !== null && monthlyAmount !== null;
}

export function canCalculateDiff(
  selectedProduct: SavingsProduct | null,
  goalAmount: number | null,
  expectedEarning: number | null
): boolean {
  return selectedProduct !== null && goalAmount !== null && expectedEarning !== null;
}

export function canCalculateRecommendedAmount(
  selectedProduct: SavingsProduct | null,
  goalAmount: number | null
): boolean {
  return selectedProduct !== null && goalAmount !== null;
}
