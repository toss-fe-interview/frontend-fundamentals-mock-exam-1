export function getExpectedProfitText({
  expectedProfit,
  monthlyAmount,
}: {
  expectedProfit?: number;
  monthlyAmount?: number;
}) {
  if (expectedProfit === undefined || monthlyAmount === undefined) {
    return '월 납입액을 입력해주세요.';
  }

  return `${expectedProfit.toLocaleString()}원`;
}
