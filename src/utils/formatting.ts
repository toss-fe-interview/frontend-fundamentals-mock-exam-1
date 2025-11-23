/**
 * 숫자를 원화 형식으로 포맷팅 (콤마 포함)
 * @param amount 금액 (원)
 * @returns 포맷팅된 문자열 (예: "1,000,000원")
 */
export function formatCurrency(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

/**
 * 숫자를 원화 형식으로 포맷팅 (원 단위 없이)
 * @param amount 금액 (원)
 * @returns 포맷팅된 문자열 (예: "1,000,000")
 */
export function formatAmount(amount: number): string {
  return amount.toLocaleString('ko-KR');
}

/**
 * 이자율을 퍼센트 형식으로 포맷팅
 * @param rate 이자율 (소수점)
 * @returns 포맷팅된 문자열 (예: "3.2%")
 */
export function formatInterestRate(rate: number): string {
  return `${rate}%`;
}

/**
 * 기간을 개월 형식으로 포맷팅
 * @param months 개월 수
 * @returns 포맷팅된 문자열 (예: "12개월")
 */
export function formatTerm(months: number): string {
  return `${months}개월`;
}

/**
 * 금액 범위를 포맷팅
 * @param min 최소 금액
 * @param max 최대 금액
 * @returns 포맷팅된 문자열 (예: "100,000원 ~ 500,000원")
 */
export function formatAmountRange(min: number, max: number): string {
  return `${formatAmount(min)}원 ~ ${formatAmount(max)}원`;
}
