export function calcRecommendedMonthlyAmount({
  targetAmount,
  savingTerms,
  annualRate,
}: {
  targetAmount?: number;
  savingTerms: number;
  annualRate: number;
}) {
  if (targetAmount === undefined) {
    return undefined;
  }
  return targetAmount / (savingTerms * (1 + annualRate * 0.5));
}
