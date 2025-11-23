import type { SavingsProduct } from '../types/savings';

/**
 * NOTE: 조건에 맞는 상품을 필터링합니다.
 * @param products - 전체 상품 목록
 * @param monthlyDeposit - 월 납입액
 * @param savingsPeriod - 저축 기간(개월)
 * @returns 필터링된 상품 목록
 */
export function filterProducts(
  products: SavingsProduct[],
  monthlyDeposit: number,
  savingsPeriod: number
): SavingsProduct[] {
  return products.filter(product => {
    // NOTE: minMonthlyAmount < monthlyDeposit < maxMonthlyAmount 범위 체크
    const isDepositInRange = product.minMonthlyAmount < monthlyDeposit && monthlyDeposit < product.maxMonthlyAmount;

    // NOTE: 월 납입액 유효성 검증
    const isDepositZero = monthlyDeposit === 0;
    const isDepositPositiveAndInRange = monthlyDeposit > 0 && isDepositInRange;

    const isDepositValid = isDepositZero || isDepositPositiveAndInRange;

    // NOTE: 저축 기간 일치 여부
    const isPeriodValid = product.availableTerms === savingsPeriod;

    return isDepositValid && isPeriodValid;
  });
}

/**
 * NOTE: 추천 상품 목록을 반환합니다. (연 이자율 높은 순 2개)
 * @param products - 필터링된 상품 목록
 * @returns 추천 상품 목록
 */
export function getRecommendedProducts(products: SavingsProduct[]): SavingsProduct[] {
  // NOTE: 원본 배열을 변경하지 않기 위해 복사
  const copiedProducts = [...products];

  // NOTE: 연 이자율 높은 순으로 정렬
  const sortedProducts = copiedProducts.sort((a, b) => {
    return b.annualRate - a.annualRate;
  });

  // NOTE: 추천 상품 개수
  const TOP_RECOMMENDED_PRODUCTS_COUNT = 2;

  // NOTE: 상위 추천 상품 개수만 선택
  const topTwoProducts = sortedProducts.slice(0, TOP_RECOMMENDED_PRODUCTS_COUNT);

  return topTwoProducts;
}
