import type { SavingsProduct } from '../../../queries/savingsProducts';
import { RECOMMENDED_PRODUCTS_COUNT } from '../constants/config';

/**
 * 월 납입액이 상품의 범위 내에 있는지 확인
 * @param monthlyAmount - 월 납입액 (원)
 * @param minAmount - 최소 월 납입액 (원)
 * @param maxAmount - 최대 월 납입액 (원)
 * @returns 범위 내에 있으면 true
 */
function isMonthlyAmountInRange(monthlyAmount: number, minAmount: number, maxAmount: number): boolean {
  // 0이면 조건 무시 (입력하지 않은 경우)
  if (monthlyAmount === 0) {
    return true;
  }
  return monthlyAmount >= minAmount && monthlyAmount <= maxAmount;
}

/**
 * 저축 기간이 상품의 저축 기간과 일치하는지 확인
 * @param term - 저축 기간 (개월)
 * @param availableTerms - 상품의 저축 기간 (개월)
 * @returns 일치하면 true
 */
function isTermMatched(term: number, availableTerms: number): boolean {
  return term === availableTerms;
}

/**
 * 입력 조건에 맞는 적금 상품 필터링
 *
 * @param products - 전체 상품 목록
 * @param monthlyAmount - 월 납입액 (원)
 * @param term - 저축 기간 (개월)
 * @returns 필터링된 상품 목록
 */
export function filterProducts(products: SavingsProduct[], monthlyAmount: number, term: number): SavingsProduct[] {
  return products.filter(
    product =>
      isMonthlyAmountInRange(monthlyAmount, product.minMonthlyAmount, product.maxMonthlyAmount) &&
      isTermMatched(term, product.availableTerms)
  );
}

/**
 * 연 이자율 기준으로 상품 정렬 (높은 순)
 *
 * @param products - 정렬할 상품 목록
 * @returns 이자율 높은 순으로 정렬된 상품 목록
 */
export function sortByAnnualRate(products: SavingsProduct[]): SavingsProduct[] {
  return [...products].sort((a, b) => b.annualRate - a.annualRate);
}

/**
 * 추천 상품 목록 가져오기 (이자율 높은 순)
 *
 * @param products - 필터링된 상품 목록
 * @returns 추천 상품 목록
 */
export function getRecommendedProducts(products: SavingsProduct[]): SavingsProduct[] {
  return sortByAnnualRate(products).slice(0, RECOMMENDED_PRODUCTS_COUNT);
}
