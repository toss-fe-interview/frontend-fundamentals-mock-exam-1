/**
 * 숫자를 한국 통화 형식으로 포맷팅합니다.
 * 천 단위마다 콤마(,)를 추가합니다.
 *
 * @param value - 포맷팅할 숫자
 * @returns 포맷팅된 문자열 (예: "1,000,000")
 *
 * @example
 * formatCurrency(1000000) // "1,000,000"
 * formatCurrency(500) // "500"
 */
export function formatCurrency(value: number): string {
  return value.toLocaleString('ko-KR');
}

/**
 * 포맷팅된 통화 문자열을 숫자로 변환합니다.
 * 콤마(,)를 제거하고 숫자로 파싱합니다.
 *
 * @param value - 파싱할 문자열
 * @returns 파싱된 숫자, 유효하지 않으면 0
 *
 * @example
 * parseCurrency("1,000,000") // 1000000
 * parseCurrency("abc") // 0
 */
export function parseCurrency(value: string): number {
  const parsed = Number(value.replace(/,/g, ''));
  return isNaN(parsed) ? 0 : parsed;
}
