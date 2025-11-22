/**
 * 숫자를 원화 형식으로 포맷팅합니다.
 * @param amount 금액
 * @returns 포맷팅된 문자열 (예: "1,000,000원")
 */
export function formatCurrency(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

/**
 * 금액 범위를 포맷팅합니다.
 * @param min 최소 금액
 * @param max 최대 금액
 * @returns 포맷팅된 문자열 (예: "100,000원 ~ 500,000원")
 */
export function formatAmountRange(min: number, max: number): string {
  return `${formatCurrency(min)} ~ ${formatCurrency(max)}`;
}

/**
 * 이자율을 포맷팅합니다.
 * @param rate 이자율
 * @returns 포맷팅된 문자열 (예: "3.2%")
 */
export function formatInterestRate(rate: number): string {
  return `${rate}%`;
}

/**
 * 상품 정보를 포맷팅합니다.
 * @param min 최소 월 납입액
 * @param max 최대 월 납입액
 * @param terms 저축 기간
 * @returns 포맷팅된 문자열 (예: "100,000원 ~ 500,000원 | 12개월")
 */
export function formatProductInfo(min: number, max: number, terms: number): string {
  return `${formatAmountRange(min, max)} | ${terms}개월`;
}
