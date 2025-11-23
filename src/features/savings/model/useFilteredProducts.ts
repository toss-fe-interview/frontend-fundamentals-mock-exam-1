import { useMemo } from 'react';
import { useSavingsProductsQuery } from 'entities/savings/api/queries';
import { SavingsProduct } from 'entities/savings/model/types';
import { parseCurrency } from 'shared/lib/formatters';
import { filterProductsByConditions } from '../lib/filterProducts';

/**
 * 사용자 입력값에 따라 필터링된 적금 상품 목록을 반환하는 훅
 *
 * 입력값이 변경될 때마다 자동으로 필터링이 수행되며,
 * useMemo를 통해 불필요한 재계산을 방지합니다.
 *
 * @param monthlyAmount - 포맷팅된 월 납입액 문자열 (예: "100,000")
 * @param savingPeriod - 저축 기간 (개월)
 * @returns 필터링된 적금 상품 목록
 *
 * @example
 * const filteredProducts = useFilteredProducts("200,000", 12);
 * // 월 20만원, 12개월 조건에 맞는 상품만 반환
 */
export function useFilteredProducts(monthlyAmount: string, savingPeriod: number): SavingsProduct[] {
  const { data: allProducts } = useSavingsProductsQuery();

  return useMemo(() => {
    // 포맷팅된 문자열을 숫자로 변환
    const amount = parseCurrency(monthlyAmount);

    // 월 납입액이 입력되지 않은 경우 전체 상품 반환
    if (amount === 0) {
      return allProducts;
    }

    // 조건에 맞는 상품만 필터링
    return filterProductsByConditions(allProducts, amount, savingPeriod);
  }, [allProducts, monthlyAmount, savingPeriod]);
}
