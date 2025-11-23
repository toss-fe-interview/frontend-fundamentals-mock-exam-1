import type { FilterStatus, UserInput } from '../types';

/**
 * 사용자 입력으로부터 파생되는 필터 상태를 계산합니다.
 *
 * 규칙:
 * - isInvalid: monthlyAmount 또는 termMonths가 숫자이면서 0 이하이거나 NaN인 경우
 * - isFilterActive: monthlyAmount > 0 AND termMonths > 0
 * - isPartialFilter: monthlyAmount와 termMonths 중 정확히 하나만 > 0 인 경우
 */
export const getFilterStatus = (userInput: UserInput): FilterStatus => {
  const { monthlyAmount, termMonths } = userInput;

  const isMonthlyProvided = monthlyAmount !== null;
  const isTermProvided = termMonths !== null;

  const isMonthlyFinite = isMonthlyProvided && Number.isFinite(monthlyAmount as number);
  const isTermFinite = isTermProvided && Number.isFinite(termMonths as number);

  const isMonthlyPositive = isMonthlyFinite && (monthlyAmount as number) > 0;
  const isTermPositive = isTermFinite && (termMonths as number) > 0;

  const isInvalid =
    (isMonthlyProvided && (!isMonthlyFinite || (monthlyAmount as number) <= 0)) ||
    (isTermProvided && (!isTermFinite || (termMonths as number) <= 0));

  const isFilterActive = isMonthlyPositive && isTermPositive;
  const isPartialFilter = !isInvalid && !isFilterActive && (isMonthlyPositive || isTermPositive);

  return {
    isFilterActive,
    isPartialFilter,
    isInvalid,
  };
};
