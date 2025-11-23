import type { SavingsProduct, SavingsInput, SavingsResult } from '../api/types';

/**
 * 월 복리 이자 계산
 * 공식: 매월 납입액 × [(1 + 월이율)^n - 1] / 월이율 × (1 + 월이율)
 *
 * @param monthlyAmount - 월 납입액
 * @param annualRate - 연 이자율 (%)
 * @param months - 저축 기간 (개월)
 * @returns 이자 수익
 */
export function calculateCompoundInterest(monthlyAmount: number, annualRate: number, months: number): number {
  if (monthlyAmount <= 0 || annualRate <= 0 || months <= 0) {
    return 0;
  }

  const monthlyRate = annualRate / 12 / 100;

  const totalDeposit = monthlyAmount * months;

  const maturityAmount = monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));

  const interest = maturityAmount - totalDeposit;

  return Math.floor(interest);
}

/**
 * 적금 계산
 *
 * @param input - 사용자 입력
 * @param product - 선택한 상품
 * @returns 계산 결과
 */
export function calculateSavings(input: SavingsInput, product: SavingsProduct): SavingsResult {
  const { monthlyAmount, term, targetAmount } = input;
  const { annualRate } = product;

  const totalDeposit = monthlyAmount * term;

  const expectedInterest = calculateCompoundInterest(monthlyAmount, annualRate, term);

  const maturityAmount = totalDeposit + expectedInterest;

  const differenceFromTarget = maturityAmount - targetAmount;

  const recommendedMonthlyAmount = calculateRecommendedMonthlyAmount(targetAmount, annualRate, term);

  return {
    totalDeposit,
    expectedInterest,
    maturityAmount,
    differenceFromTarget,
    recommendedMonthlyAmount,
  };
}

/**
 * 목표 금액 달성을 위한 추천 월 납입액 계산
 *
 * @param targetAmount - 목표 금액
 * @param annualRate - 연 이자율 (%)
 * @param months - 저축 기간 (개월)
 * @returns 추천 월 납입액
 */
export function calculateRecommendedMonthlyAmount(targetAmount: number, annualRate: number, months: number): number {
  if (targetAmount <= 0 || months <= 0) {
    return 0;
  }

  const monthlyRate = annualRate / 12 / 100;

  const recommendedAmount =
    targetAmount / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));

  return Math.ceil(recommendedAmount / 10000) * 10000;
}
