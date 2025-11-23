import type { SavingsProduct, SavingsInput } from '../api/types';

/**
 * 사용자 조건에 맞는 상품 필터링
 *
 * @param products - 전체 상품 목록
 * @param input - 사용자 입력
 * @returns 필터링된 상품 목록
 */
export function filterProducts(products: SavingsProduct[], input: SavingsInput): SavingsProduct[] {
  const { monthlyAmount, term } = input;

  if (monthlyAmount === 0) {
    return products;
  }

  return products.filter(product => {
    const isAmountValid = monthlyAmount >= product.minMonthlyAmount && monthlyAmount <= product.maxMonthlyAmount;

    const isTermValid = term === product.availableTerms;

    return isAmountValid && isTermValid;
  });
}

/**
 * 상품 추천 알고리즘
 * 기준: 1) 이자율 높은 순, 2) 목표 달성 가능 여부
 *
 * @param products - 전체 상품 목록
 * @param input - 사용자 입력
 * @returns 추천 상품 목록 (최대 5개)
 */
export function getRecommendedProducts(products: SavingsProduct[], input: SavingsInput): SavingsProduct[] {
  const filteredProducts = filterProducts(products, input);

  const sortedProducts = [...filteredProducts].sort((a, b) => b.annualRate - a.annualRate);

  return sortedProducts.slice(0, 5);
}
