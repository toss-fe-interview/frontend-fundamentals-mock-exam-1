/**
 * 숫자를 천 단위 콤마 형식으로 변환
 * @param num - 숫자
 * @returns 포맷팅된 문자열 (예: "1,000,000")
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('ko-KR');
}

/**
 * 숫자를 원화 형식으로 변환
 * @param num - 숫자
 * @returns 포맷팅된 문자열 (예: "1,000,000원")
 */
export function formatCurrency(num: number): string {
  return `${formatNumber(num)}원`;
}

/**
 * 이자율 포맷팅
 * @param rate - 이자율 (%)
 * @returns 포맷팅된 문자열 (예: "연 3.2%")
 */
export function formatRate(rate: number): string {
  return `연 ${rate}%`;
}

/**
 * 월 납입 범위 포맷팅
 * @param min - 최소 금액
 * @param max - 최대 금액
 * @returns 포맷팅된 문자열 (예: "10,000원 ~ 500,000원")
 */
export function formatAmountRange(min: number, max: number): string {
  return `${formatCurrency(min)} ~ ${formatCurrency(max)}`;
}

/**
 * 기간 포맷팅
 * @param months - 개월 수
 * @returns 포맷팅된 문자열 (예: "12개월")
 */
export function formatTerm(months: number): string {
  return `${months}개월`;
}

/**
 * 문자열을 숫자로 변환 (콤마 제거)
 * @param value - 입력 문자열
 * @returns 숫자
 */
export function parseNumber(value: string): number {
  const cleaned = value.replace(/[^\d]/g, '');
  return cleaned ? parseInt(cleaned, 10) : 0;
}

/**
 * 차액 포맷팅 (부족/초과 표시)
 * @param difference - 차액 (양수: 초과, 음수: 부족)
 * @returns 포맷팅된 문자열
 */
export function formatDifference(difference: number): string {
  if (difference > 0) {
    return `+${formatCurrency(difference)}`;
  } else if (difference < 0) {
    return `-${formatCurrency(Math.abs(difference))}`;
  } else {
    return formatCurrency(0);
  }
}
