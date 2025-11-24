import type { SavingsProduct } from '../types/domain';

/**
 * 상품을 연 이자율 내림차순으로 정렬합니다.
 *
 * @param products - 정렬할 상품 목록
 * @returns 정렬된 상품 목록
 */
export function sortByAnnualRate(products: SavingsProduct[]): SavingsProduct[] {
  return [...products].sort((a, b) => b.annualRate - a.annualRate);
}

/**
 * 상위 N개의 상품을 반환합니다.
 *
 * @param products - 상품 목록
 * @param count - 반환할 개수
 * @returns 상위 N개 상품
 */
export function getTopProducts(products: SavingsProduct[], count: number): SavingsProduct[] {
  return products.slice(0, count);
}
