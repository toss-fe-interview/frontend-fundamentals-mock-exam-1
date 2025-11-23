import { roundToThousand } from '../../../utils/format';
import { INTEREST_RATE_MULTIPLIER } from '../constants/config';
import type { CalculationResult } from '../types';

/**
 * 예상 수익 금액 계산
 * 공식: 월 납입액 × 저축 기간 × (1 + 연이자율 × INTEREST_RATE_MULTIPLIER)
 *
 * @param monthlyAmount - 월 납입액 (원)
 * @param term - 저축 기간 (개월)
 * @param annualRate - 연 이자율 (%)
 * @returns 예상 수익 금액 (원)
 */
export function calculateExpectedAmount(monthlyAmount: number, term: number, annualRate: number): number {
  return monthlyAmount * term * (1 + (annualRate / 100) * INTEREST_RATE_MULTIPLIER);
}

/**
 * 목표 금액 달성을 위한 추천 월 납입액 계산
 * 공식: 목표 금액 ÷ (저축 기간 × (1 + 연이자율 × INTEREST_RATE_MULTIPLIER))
 * 1,000원 단위로 반올림
 *
 * @param targetAmount - 목표 금액 (원)
 * @param term - 저축 기간 (개월)
 * @param annualRate - 연 이자율 (%)
 * @returns 추천 월 납입액 (원, 1,000원 단위 반올림)
 */
export function calculateRecommendedMonthlyAmount(targetAmount: number, term: number, annualRate: number): number {
  const rawAmount = targetAmount / (term * (1 + (annualRate / 100) * INTEREST_RATE_MULTIPLIER));
  return roundToThousand(rawAmount);
}

/**
 * 선택한 상품에 대한 전체 계산 결과 생성
 *
 * @param targetAmount - 목표 금액 (원)
 * @param monthlyAmount - 월 납입액 (원)
 * @param term - 저축 기간 (개월)
 * @param annualRate - 연 이자율 (%)
 * @returns 계산 결과 객체
 */
export function calculateResult(
  targetAmount: number,
  monthlyAmount: number,
  term: number,
  annualRate: number
): CalculationResult {
  const expectedAmount = calculateExpectedAmount(monthlyAmount, term, annualRate);
  const difference = targetAmount - expectedAmount;
  const recommendedMonthlyAmount = calculateRecommendedMonthlyAmount(targetAmount, term, annualRate);

  return {
    expectedAmount,
    difference,
    recommendedMonthlyAmount,
  };
}
