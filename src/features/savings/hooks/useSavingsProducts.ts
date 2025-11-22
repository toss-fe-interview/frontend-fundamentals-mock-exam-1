import { useSuspenseQuery } from '@tanstack/react-query';
import { fetchSavingsProducts } from '../api/savingsApi';
import type { SavingsProduct } from '../types/savings';

/**
 * 적금 상품 목록을 가져오는 React Query Suspense Hook
 *
 * @example
 * ```tsx
 * <Suspense fallback={<ProductListSkeleton />}>
 *   <ProductList />
 * </Suspense>
 * ```
 *
 * @throws Suspense를 발생시켜 fallback을 표시합니다.
 */
export function useSavingsProducts() {
  const { data: products } = useSuspenseQuery<SavingsProduct[]>({
    queryKey: ['savings-products'],
    queryFn: fetchSavingsProducts,
  });

  return { products };
}
