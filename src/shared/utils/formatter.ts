/**
 * 금액을 로케일에 맞게 포맷팅합니다.
 * @param amount 금액
 * @param locales 로케일
 * @returns 포맷팅된 금액 문자열
 */
export function formatCurrency(amount: number, locales: Intl.LocalesArgument = 'ko-KR'): string {
  return amount.toLocaleString(locales);
}
