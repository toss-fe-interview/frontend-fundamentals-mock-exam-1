import { ROUNDING_UNIT } from '../constants';

export function calculateExpectedAmount(monthlyAmount: number, termInMonths: number, annualRate: number): number {
  return Math.floor(monthlyAmount * termInMonths * (1 + (annualRate / 100) * 0.5));
}

export function calculateDifference(targetAmount: number, expectedAmount: number): number {
  return expectedAmount - targetAmount;
}

export function calculateRecommendedMonthly(targetAmount: number, termInMonths: number, annualRate: number): number {
  const amount = targetAmount / (termInMonths * (1 + (annualRate / 100) * 0.5));
  return Math.round(amount / ROUNDING_UNIT) * ROUNDING_UNIT;
}
