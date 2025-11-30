import { DefaultLabel } from 'types/defaultLabel';
import { TERM_VALUES } from './config';
import { formatTermMonths } from 'pages/SavingsCalculatorPage/utils';

/**
 * 저축 기간 선택 옵션
 * config.TERM_VALUES를 기반으로 자동 생성
 */
export const TERM_OPTIONS: DefaultLabel[] = TERM_VALUES.map(value => ({
  value,
  label: formatTermMonths(value),
}));
