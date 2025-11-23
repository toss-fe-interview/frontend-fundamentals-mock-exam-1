import { useSuspenseQuery } from '@tanstack/react-query';
import { fetchSavingsProducts } from './savingsApi';

/**
 * 적금 관련 쿼리 키 정의
 *
 * 계층적 구조로 쿼리 키를 관리하여 선택적 무효화가 가능합니다.
 */
export const savingsQueryKeys = {
  /** 모든 적금 관련 쿼리의 루트 키 */
  all: ['savings'] as const,
  /** 적금 상품 목록 쿼리 키 */
  savingsProducts: () => [...savingsQueryKeys.all, 'savings-products'] as const,
};

/**
 * 적금 상품 목록을 조회하는 Suspense Query 훅
 *
 * Suspense와 Error Boundary를 사용하여 로딩과 에러를 선언적으로 처리합니다.
 *
 * @example
 * // Suspense와 ErrorBoundary로 감싸서 사용
 * function ProductList() {
 *   const { data: products } = useSavingsProductsQuery();
 *   return <div>{products.map(...)}</div>;
 * }
 */
export function useSavingsProductsQuery() {
  return useSuspenseQuery({
    queryKey: savingsQueryKeys.savingsProducts(),
    queryFn: fetchSavingsProducts,
  });
}
