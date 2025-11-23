export function calcExpectedProfit({
  monthlyAmount,
  savingTerms,
  annualRate,
}: {
  monthlyAmount?: number;
  savingTerms: number;
  annualRate: number;
}) {
  if (monthlyAmount === undefined) {
    return undefined;
  }

  return monthlyAmount * savingTerms * (1 + annualRate * 0.5);
}
