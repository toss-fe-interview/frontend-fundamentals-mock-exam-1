import { useMemo } from 'react';
import { filterProducts } from '../utils/filter';
import type { SavingsProduct, SavingsPeriod } from '../types/savings';

interface UseFilteredProductsParams {
  products: SavingsProduct[];
  monthlyAmount: number;
  selectedPeriod: SavingsPeriod;
}

/**
 * 필터링된 상품 목록을 반환하는 Hook
 * 월 납입액과 저축 기간에 맞는 상품만 필터링합니다.
 */
export function useFilteredProducts({ products, monthlyAmount, selectedPeriod }: UseFilteredProductsParams) {
  return useMemo(
    () => filterProducts(products, monthlyAmount, selectedPeriod),
    [products, monthlyAmount, selectedPeriod]
  );
}
