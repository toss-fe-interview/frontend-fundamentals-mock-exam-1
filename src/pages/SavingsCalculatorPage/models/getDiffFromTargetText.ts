export function getDiffFromTargetText({
  diffFromTarget,
  targetAmount,
  monthlyAmount,
}: {
  diffFromTarget?: number;
  targetAmount?: number;
  monthlyAmount?: number;
}) {
  if (diffFromTarget !== undefined) {
    return `${diffFromTarget.toLocaleString()}원`;
  }

  if (targetAmount === undefined) {
    return '목표 금액을 입력해주세요.';
  }

  if (monthlyAmount === undefined) {
    return '월 납입액을 입력해주세요.';
  }

  return '선택한 상품 혹은 입력한 조건을 확인해주세요';
}
