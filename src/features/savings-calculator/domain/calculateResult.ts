import type { CalculationResult, SavingsProduct, UserInput } from '../types';

/**
 * 예상 만기 금액, 목표 금액과의 차이, 추천 월 납입액을 계산합니다.
 *
 * 규칙:
 * - finalAmount = monthlyAmount × termMonths × (1 + annualRate × 0.5)
 *   - annualRate는 퍼센트이므로 계산 시 / 100 (예: 3.2 → 0.032)
 *   - 원 단위 반올림(Math.round)
 * - diffFromTarget = targetAmount - finalAmount
 *   - 원 단위 반올림(Math.round)
 * - recommendedMonthlyAmount = targetAmount / (termMonths × (1 + annualRate × 0.5))
 *   - 1,000원 단위 반올림(Math.round(x/1000)*1000)
 * - 유효성 실패 시 null 반환:
 *   - product가 없거나 monthlyAmount, termMonths, targetAmount 중 하나라도 숫자 아님/0 이하/비유한 값
 */
export const calculateResult = (userInput: UserInput, product: SavingsProduct): CalculationResult | null => {
  const { monthlyAmount, termMonths, targetAmount } = userInput;

  const hasValidMonthly = typeof monthlyAmount === 'number' && Number.isFinite(monthlyAmount) && monthlyAmount > 0;
  const hasValidTerm = typeof termMonths === 'number' && Number.isFinite(termMonths) && termMonths > 0;
  const hasValidTarget = typeof targetAmount === 'number' && Number.isFinite(targetAmount) && targetAmount > 0;

  if (!product || !hasValidMonthly || !hasValidTerm || !hasValidTarget) {
    return null;
  }

  const rateFactor = 1 + (product.annualRate / 100) * 0.5;

  const finalAmountRaw = (monthlyAmount as number) * (termMonths as number) * rateFactor;
  const finalAmount = Math.round(finalAmountRaw);

  const diffFromTarget = Math.round((targetAmount as number) - finalAmount);

  const recommendedRaw = (targetAmount as number) / ((termMonths as number) * rateFactor);
  const recommendedMonthlyAmount = Math.round(recommendedRaw / 1000) * 1000;

  const result: CalculationResult = {
    finalAmount,
    diffFromTarget,
    recommendedMonthlyAmount,
  };

  return result;
};
