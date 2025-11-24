import type { SavingsProduct, SavingsGoal } from '../types/domain';

/**
 * 상품이 필터 조건을 만족하는지 확인합니다.
 *
 * @param product - 확인할 상품
 * @param goal - 저축 목표
 * @returns 조건 만족 여부
 */
function isProductMatchGoal(product: SavingsProduct, goal: Partial<SavingsGoal>): boolean {
  if (goal.monthlyAmount !== undefined && goal.monthlyAmount > 0) {
    const isMonthlyAmountValid =
      goal.monthlyAmount >= product.minMonthlyAmount && goal.monthlyAmount <= product.maxMonthlyAmount;

    if (!isMonthlyAmountValid) {
      return false;
    }
  }

  if (goal.savingPeriod !== undefined) {
    const isPeriodValid = goal.savingPeriod === product.availableTerms;

    if (!isPeriodValid) {
      return false;
    }
  }

  return true;
}

/**
 * 저축 목표에 맞는 상품을 필터링합니다.
 *
 * 필터링 조건:
 * 1. 월 납입액이 상품의 최소/최대 범위 내
 * 2. 저축 기간이 상품의 가능한 기간과 일치
 *
 * @param products - 전체 상품 목록
 * @param goal - 저축 목표
 * @returns 조건에 맞는 상품 목록
 */
export function filterProductsByGoal(products: SavingsProduct[], goal: Partial<SavingsGoal>): SavingsProduct[] {
  if ((goal.monthlyAmount === undefined || goal.monthlyAmount === 0) && goal.savingPeriod === undefined) {
    return products;
  }

  return products.filter(product => isProductMatchGoal(product, goal));
}
