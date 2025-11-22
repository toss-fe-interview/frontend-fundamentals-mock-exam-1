import type { SavingsProduct, SavingsPeriod } from '../types/savings';

/**
 * 상품 목록을 월 납입액과 저축 기간 조건에 맞게 필터링합니다.
 * @param products 상품 목록
 * @param monthlyAmount 월 납입액
 * @param period 저축 기간
 * @returns 필터링된 상품 목록
 */
export function filterProducts(
  products: SavingsProduct[],
  monthlyAmount: number,
  period: SavingsPeriod
): SavingsProduct[] {
  // 월 납입액이 0이면 모든 상품을 반환 (초기 상태)
  if (monthlyAmount === 0) {
    return products.filter(product => product.availableTerms === period);
  }

  return products.filter(
    product =>
      product.minMonthlyAmount <= monthlyAmount &&
      monthlyAmount <= product.maxMonthlyAmount &&
      product.availableTerms === period
  );
}

/**
 * 상품 목록을 연 이자율 기준으로 내림차순 정렬합니다.
 * @param products 상품 목록
 * @returns 정렬된 상품 목록
 */
export function sortByRate(products: SavingsProduct[]): SavingsProduct[] {
  return [...products].sort((a, b) => b.annualRate - a.annualRate);
}

/**
 * 상품 목록에서 연 이자율이 가장 높은 N개를 반환합니다.
 * @param products 상품 목록
 * @param count 반환할 개수
 * @returns 연 이자율이 높은 상품 목록
 */
export function getTopRatedProducts(products: SavingsProduct[], count: number): SavingsProduct[] {
  return sortByRate(products).slice(0, count);
}
