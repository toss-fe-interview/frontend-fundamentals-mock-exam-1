import type { SavingPeriod, CalculationResults } from './types';
import { SAVING_PERIOD_OPTIONS } from './constants';

export const parseNumberFromString = (value: string): number => {
  const numericValue = value.replace(/[^0-9]/g, '');
  return numericValue ? parseInt(numericValue, 10) : 0;
};

export const isSavingPeriod = (value: unknown): value is SavingPeriod => {
  return SAVING_PERIOD_OPTIONS.some(option => option.value === value);
};

/**
 * 적금 계산 로직
 * - 예상 수익 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
 * - 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
 * - 추천 월 납입 금액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5)), 1000원 단위 반올림
 */
export const calculateSavingsResults = (
  monthlyPayment: number,
  savingPeriod: number,
  targetAmount: number,
  annualRate: number
): CalculationResults => {
  const interestMultiplier = 1 + (annualRate / 100) * 0.5;

  const expectedAmount = Math.round(monthlyPayment * savingPeriod * interestMultiplier);
  const difference = Math.round(targetAmount - expectedAmount);
  const recommendedMonthlyPayment =
    targetAmount > 0 ? Math.round(targetAmount / (savingPeriod * interestMultiplier) / 1000) * 1000 : 0;

  return { expectedAmount, difference, recommendedMonthlyPayment };
};
