/**
 * 상품 정보 포맷팅 유틸리티
 */

/**
 * 연 이자율 포맷팅
 * @example formatAnnualRate(3.5) // "연 이자율: 3.5%"
 */
export function formatAnnualRate(rate: number): string {
  return `연 이자율: ${rate}%`;
}

/**
 * 월 납입액 범위 포맷팅
 * @example formatMonthlyRange("100,000", "500,000") // "100,000원 ~ 500,000원"
 */
export function formatMonthlyRange(min: string, max: string): string {
  return `${min}원 ~ ${max}원`;
}

/**
 * 저축 기간 포맷팅
 * @example formatTermMonths(12) // "12개월"
 */
export function formatTermMonths(term: number): string {
  return `${term}개월`;
}

/**
 * 상품 하단 정보 포맷팅 (월 납입액 범위 | 저축 기간)
 * @example formatProductBottom("100,000", "500,000", 12) // "100,000원 ~ 500,000원 | 12개월"
 */
export function formatProductBottom(minFormatted: string, maxFormatted: string, term: number): string {
  return `${formatMonthlyRange(minFormatted, maxFormatted)} | ${formatTermMonths(term)}`;
}
