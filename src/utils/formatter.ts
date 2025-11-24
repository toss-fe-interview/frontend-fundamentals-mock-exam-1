/**
 * 숫자를 한국 원화 포맷으로 변환합니다.
 * 예: 1000000 -> "1,000,000"
 *
 * @param amount - 포맷할 금액
 * @returns 포맷된 문자열
 */
export function formatCurrency(amount: number): string {
  return amount.toLocaleString('ko-KR');
}

/**
 * 백분율을 포맷합니다.
 * 예: 3.5 -> "3.5%"
 *
 * @param rate - 이자율
 * @returns 포맷된 문자열
 */
export function formatRate(rate: number): string {
  return `${rate}%`;
}

/**
 * 금액 범위를 포맷합니다.
 * 예: (100000, 500000) -> "100,000원 ~ 500,000원"
 *
 * @param min - 최소 금액
 * @param max - 최대 금액
 * @returns 포맷된 문자열
 */
export function formatAmountRange(min: number, max: number): string {
  return `${formatCurrency(min)}원 ~ ${formatCurrency(max)}원`;
}

/**
 * 기간을 포맷합니다.
 * 예: 12 -> "12개월"
 *
 * @param months - 개월 수
 * @returns 포맷된 문자열
 */
export function formatPeriod(months: number): string {
  return `${months}개월`;
}
