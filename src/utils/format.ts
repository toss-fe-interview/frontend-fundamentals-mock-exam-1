/**
 * 숫자를 한국 통화 형식으로 포맷팅
 * @param value - 포맷팅할 숫자
 * @returns 콤마가 포함된 문자열 (예: "1,000,000")
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('ko-KR');
}

/**
 * 금액을 부호와 함께 포맷팅
 * 양수면 그대로, 음수면 '-' 부호와 절댓값으로 표시
 *
 * @param value - 포맷팅할 금액
 * @returns 부호와 콤마가 포함된 문자열 (예: "1,000,000" 또는 "-1,000,000")
 *
 * @example
 * ```tsx
 * formatAmountWithSign(5000)   // "5,000"
 * formatAmountWithSign(-5000)  // "-5,000"
 * formatAmountWithSign(0)      // "0"
 * ```
 */
export function formatAmountWithSign(value: number): string {
  const sign = value < 0 ? '-' : '';
  return `${sign}${formatNumber(Math.abs(value))}`;
}

/**
 * 문자열을 숫자로 파싱 (콤마 제거)
 * @param value - 파싱할 문자열
 * @returns 파싱된 숫자 (실패시 0)
 */
export function parseNumber(value: string): number {
  const parsed = Number(value.replace(/,/g, ''));
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * 1,000원 단위로 반올림
 * @param value - 반올림할 숫자
 * @returns 1,000원 단위로 반올림된 숫자
 */
export function roundToThousand(value: number): number {
  return Math.round(value / 1000) * 1000;
}

/**
 * 숫자를 TextField 표시용 문자열로 변환
 * 0이면 빈 문자열, 아니면 콤마 포맷팅된 문자열 반환
 *
 * @param value - 변환할 숫자
 * @returns 포맷팅된 문자열 또는 빈 문자열
 *
 * @example
 * ```tsx
 * <TextField value={formatCurrencyValue(amount)} />
 * // amount가 0이면 '', 1000이면 '1,000'
 * ```
 */
export function formatCurrencyValue(value: number): string {
  return value === 0 ? '' : formatNumber(value);
}

/**
 * 숫자를 통화 형식으로 포맷팅 (단위 포함)
 *
 * @param value - 포맷팅할 숫자
 * @param unit - 통화 단위 (기본값: '원')
 * @returns 콤마와 단위가 포함된 문자열 (예: "1,000,000원")
 *
 * @example
 * ```tsx
 * formatCurrency(1000000)        // "1,000,000원"
 * formatCurrency(1000000, '$')   // "1,000,000$"
 * ```
 */
export function formatCurrency(value: number, unit = '원'): string {
  return `${formatNumber(value)}${unit}`;
}

/**
 * 숫자를 부호와 함께 통화 형식으로 포맷팅 (단위 포함)
 *
 * @param value - 포맷팅할 숫자
 * @param unit - 통화 단위 (기본값: '원')
 * @returns 부호, 콤마, 단위가 포함된 문자열 (예: "-1,000,000원")
 *
 * @example
 * ```tsx
 * formatCurrencyWithSign(5000)    // "5,000원"
 * formatCurrencyWithSign(-5000)   // "-5,000원"
 * ```
 */
export function formatCurrencyWithSign(value: number, unit = '원'): string {
  return `${formatAmountWithSign(value)}${unit}`;
}

/**
 * TextField 입력값을 숫자로 변환하는 핸들러
 *
 * NOTE: tosslib의 TextField는 type="number" 옵션을 제공하지 않아서
 * 문자열 입력을 받아 숫자만 추출하는 방식으로 구현해야 함
 *
 * @param value - TextField의 입력값
 * @param setter - 숫자 상태를 업데이트하는 setter 함수
 *
 * @example
 * ```tsx
 * <TextField
 *   value={formatCurrencyValue(amount)}
 *   onChange={e => handleNumberInput(e.target.value, setAmount)}
 * />
 * ```
 */
export function handleNumberInput(value: string, setter: (num: number) => void): void {
  const numbersOnly = value.replace(/[^\d]/g, '');
  const numValue = numbersOnly === '' ? 0 : Number(numbersOnly);
  setter(numValue);
}
