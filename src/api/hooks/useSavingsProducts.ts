import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { fetchSavingsProducts } from '../savingsApi';
import type { SavingsProduct, ApiError } from '../types';

/**
 * Query Key 상수
 */
export const savingsQueryKeys = {
  all: ['savings'] as const,
  products: () => [...savingsQueryKeys.all, 'products'] as const,
} as const;

/**
 * 적금 상품 목록 조회 훅
 * @returns React Query 결과
 */
export function useSavingsProducts(): UseQueryResult<SavingsProduct[], ApiError> {
  return useQuery({
    queryKey: savingsQueryKeys.products(),
    queryFn: fetchSavingsProducts,
    // 상품 데이터는 자주 변하지 않으므로 staleTime을 길게 설정
    staleTime: 1000 * 60 * 10, // 10분
  });
}
