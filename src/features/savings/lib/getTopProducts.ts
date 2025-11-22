import { SavingsProduct } from 'entities/savings/model/types';

/**
 * 연 이자율 기준으로 상위 N개의 상품을 반환
 *
 * @param products - 상품 목록
 * @param count - 반환할 상품 개수 (기본값: 2)
 * @returns 연 이자율이 높은 순으로 정렬된 상위 N개 상품
 */
export function getTopProductsByRate(products: SavingsProduct[], count = 2): SavingsProduct[] {
  return [...products]
    .sort((a, b) => b.annualRate - a.annualRate) // 내림차순 정렬
    .slice(0, count);
}
