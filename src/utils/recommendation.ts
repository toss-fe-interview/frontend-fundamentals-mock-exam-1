import type { SavingsProduct } from '../types/savings';

/**
 * 상품 필터링 조건
 */
interface FilterConditions {
  monthlyAmount?: number;
  targetAmount?: number;
  term: number;
}

/**
 * 조건에 맞는 상품 필터링
 * @param products 전체 상품 목록
 * @param conditions 필터링 조건
 * @returns 필터링된 상품 목록
 */
export function filterProducts(products: SavingsProduct[], conditions: FilterConditions): SavingsProduct[] {
  const { monthlyAmount, targetAmount, term } = conditions;

  // 입력값이 모두 없으면 전체 상품 표시
  const hasNoInput = monthlyAmount === undefined && targetAmount === undefined;
  if (hasNoInput) {
    return products;
  }

  return products.filter(p => {
    // 저축 기간 필터링
    const matchesTerm = p.availableTerms === term;

    // 월 납입액 필터링 (입력값이 있을 때만 체크)
    if (monthlyAmount !== undefined && monthlyAmount > 0) {
      const matchesAmount = monthlyAmount >= p.minMonthlyAmount && monthlyAmount <= p.maxMonthlyAmount;
      return matchesTerm && matchesAmount;
    }

    // 월 납입액이 없으면 저축 기간만 체크
    return matchesTerm;
  });
}

/**
 * 연 이자율이 높은 순으로 정렬하여 상위 N개 추천 상품 선택
 * @param products 필터링된 상품 목록
 * @param count 추천할 상품 개수 (기본값: 2)
 * @returns 추천 상품 목록
 */
export function getRecommendedProducts(products: SavingsProduct[], count = 2): SavingsProduct[] {
  if (products.length === 0) {
    return [];
  }

  // 연 이자율이 높은 순으로 정렬
  const sorted = [...products].sort((a, b) => b.annualRate - a.annualRate);

  // 상위 N개만 선택
  return sorted.slice(0, count);
}

/**
 * 조건에 맞는 상품 중 연 이자율이 높은 순으로 추천 상품 선택
 * @param products 전체 상품 목록
 * @param conditions 필터링 조건
 * @param count 추천할 상품 개수 (기본값: 2)
 * @returns 추천 상품 목록
 */
export function recommendProducts(
  products: SavingsProduct[],
  conditions: FilterConditions,
  count = 2
): SavingsProduct[] {
  const filtered = filterProducts(products, conditions);
  return getRecommendedProducts(filtered, count);
}
