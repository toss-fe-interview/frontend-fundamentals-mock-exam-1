import { EMPTY_STRING } from 'constants/string';

/**
 * NOTE: 숫자에 구분자를 추가합니다.
 * @param value - 포맷팅할 숫자 또는 숫자 문자열
 * @param separator - 구분자 문자 (기본값: ',')
 * @param groupSize - 몇 자리마다 구분할지 (기본값: 3)
 * @returns 구분자가 추가된 문자열 (예: "1000000" -> "1,000,000")
 */
export function formatNumber(value: number | string, separator = ',', groupSize = 3): string {
  const numStr = String(value).replace(/,/g, '');
  const num = Number(numStr);

  if (isNaN(num)) {
    return EMPTY_STRING;
  }

  // NOTE: 정수 부분과 소수 부분 분리
  const parts = numStr.split('.');
  const integerPart = parts[0];
  const decimalPart = parts[1] ? `.${parts[1]}` : '';

  // NOTE: 정규식으로 그룹 크기에 맞춰 구분자 추가
  const regex = new RegExp(`\\B(?=(\\d{${groupSize}})+(?!\\d))`, 'g');
  const formatted = integerPart.replace(regex, separator);

  return formatted + decimalPart;
}

/**
 * NOTE: 구분자가 포함된 숫자 문자열을 숫자로 변환합니다.
 * @param value - 변환할 문자열 (예: "1,000,000")
 * @param separator - 구분자 문자 (기본값: ',')
 * @returns 숫자 (예: 1000000)
 */
export function parseNumber(value: string, separator = ','): number {
  const regex = new RegExp(separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
  const numStr = value.replace(regex, '');
  const num = Number(numStr);

  return isNaN(num) ? 0 : num;
}

/**
 * NOTE: 입력값을 실시간으로 포맷팅합니다.
 * 숫자가 아닌 문자는 제거하고 구분자를 추가합니다.
 * @param value - 입력값
 * @param separator - 구분자 문자 (기본값: ',')
 * @param groupSize - 몇 자리마다 구분할지 (기본값: 3)
 * @returns 포맷팅된 문자열
 */
export function formatInputNumber(value: string, separator = ',', groupSize = 3): string {
  // NOTE: 숫자가 아닌 문자 제거
  const numStr = value.replace(/[^\d]/g, '');

  if (numStr === EMPTY_STRING) {
    return EMPTY_STRING;
  }

  return formatNumber(numStr, separator, groupSize);
}
