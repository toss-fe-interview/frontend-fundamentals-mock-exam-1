import type { SavingsProduct, UserInput } from '../types';
import { getFilterStatus } from './getFilterStatus';

/**
 * 적금 상품 목록을 필터링합니다.
 *
 * 규칙:
 * 1) getFilterStatus(userInput)로 필터 상태 계산
 * 2) isFilterActive === false 인 경우 전체 products 반환
 * 3) 활성 상태인 경우 아래 모두 만족하는 상품만 반환:
 *    - minMonthlyAmount < monthlyAmount < maxMonthlyAmount
 *    - availableTerms === termMonths (완전 일치)
 */
export const filterProducts = (products: SavingsProduct[], userInput: UserInput): SavingsProduct[] => {
  const status = getFilterStatus(userInput);
  if (!status.isFilterActive) {
    return products;
  }

  const { monthlyAmount, termMonths } = userInput;
  const m = monthlyAmount as number;
  const t = termMonths as number;

  return products.filter((p: SavingsProduct) => {
    const inMonthlyRange = p.minMonthlyAmount < m && m < p.maxMonthlyAmount;
    const termMatch = p.availableTerms === t;
    return inMonthlyRange && termMatch;
  });
};
