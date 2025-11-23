export function calculateExpectedAmount(monthlyAmount: number, period: number, annualRate: number): number {
  return Math.round(monthlyAmount * period * (1 + annualRate * 0.5));
}

export function calculateDifference(targetAmount: number, expectedAmount: number): number {
  return targetAmount - expectedAmount;
}

export function calculateRecommendedMonthlyAmount(targetAmount: number, period: number, annualRate: number): number {
  const rawAmount = targetAmount / (period * (1 + annualRate * 0.5));
  return Math.round(rawAmount / 1000) * 1000;
}
