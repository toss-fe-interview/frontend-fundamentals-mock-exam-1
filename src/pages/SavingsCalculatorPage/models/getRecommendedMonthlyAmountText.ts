export function getRecommendedMonthlyAmountText({
  recommendedMonthlyAmount,
  targetAmount,
}: {
  recommendedMonthlyAmount?: number;
  targetAmount?: number;
}) {
  if (recommendedMonthlyAmount === undefined || targetAmount === undefined) {
    return '목표 금액을 입력해주세요.';
  }

  return `${recommendedMonthlyAmount.toLocaleString()}원`;
}
