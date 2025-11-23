import type { SavingsProduct } from '../types';

/**
 * 필터링된 상품 목록에서 추천 상품 상위 2개를 반환합니다.
 *
 * 정렬 기준:
 * - 우선: annualRate 내림차순
 * - 동률 시: name 오름차순
 */
export const getRecommendedProducts = (filteredProducts: SavingsProduct[]): SavingsProduct[] => {
  if (!filteredProducts.length) {
    return [];
  }

  const sorted = [...filteredProducts].sort((a, b) => {
    if (b.annualRate !== a.annualRate) {
      return b.annualRate - a.annualRate;
    }
    return a.name.localeCompare(b.name);
  });

  return sorted.slice(0, 2);
};
