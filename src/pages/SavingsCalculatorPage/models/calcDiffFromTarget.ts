export function calcDiffFromTarget({
  targetAmount,
  expectedProfit,
}: {
  targetAmount?: number;
  expectedProfit?: number;
}) {
  if (targetAmount === undefined || expectedProfit === undefined) {
    return undefined;
  }

  return expectedProfit - targetAmount;
}
