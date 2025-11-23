import { SavingsProduct } from 'entities/savings/model/types';

/**
 * 사용자 입력 조건에 맞는 적금 상품을 필터링합니다.
 *
 * 필터링 조건:
 * 1. 월 납입액이 상품의 최소~최대 납입액 범위 내
 * 2. 저축 기간이 상품의 이용 가능한 기간과 일치
 *
 * @param products - 전체 적금 상품 목록
 * @param monthlyAmount - 사용자가 입력한 월 납입액 (원)
 * @param savingPeriod - 사용자가 선택한 저축 기간 (개월)
 * @returns 필터링된 적금 상품 목록
 *
 * @example
 * const filtered = filterProductsByConditions(allProducts, 200000, 12);
 * // 월 20만원, 12개월 조건에 맞는 상품만 반환
 */
export function filterProductsByConditions(
  products: SavingsProduct[],
  monthlyAmount: number,
  savingPeriod: number
): SavingsProduct[] {
  // 월 납입액이 0이면 전체 상품 반환
  if (monthlyAmount === 0) {
    return products;
  }

  return products.filter(product => {
    // 조건 1: 월 납입액이 상품의 범위 내에 있는지 확인
    const isAmountInRange = monthlyAmount >= product.minMonthlyAmount && monthlyAmount <= product.maxMonthlyAmount;

    // 조건 2: 저축 기간이 상품의 이용 가능 기간과 일치하는지 확인
    const isPeriodMatched = savingPeriod === product.availableTerms;

    return isAmountInRange && isPeriodMatched;
  });
}
