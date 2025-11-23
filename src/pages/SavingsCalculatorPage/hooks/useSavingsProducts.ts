import { useEffect, useState } from 'react';
import { http, isHttpError } from 'tosslib';
import { ERROR_MESSAGES } from '../constants';
import type { SavingsProduct } from '../types';

interface UseSavingsProductsReturn {
  /** 적금 상품 목록 */
  products: SavingsProduct[];
  /** 로딩 상태 */
  isLoading: boolean;
  /** 에러 상태 */
  error: Error | null;
}

/**
 * 적금 상품 목록을 가져오는 커스텀 훅
 *
 * @returns 상품 목록, 로딩 상태, 에러 상태
 *
 * @example
 * ```tsx
 * const { products, isLoading, error } = useSavingsProducts();
 *
 * if (isLoading) return <div>로딩 중...</div>;
 * if (error) return <div>에러 발생: {error.message}</div>;
 * return <div>{products.length}개의 상품</div>;
 * ```
 */
export function useSavingsProducts(): UseSavingsProductsReturn {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await http.get<SavingsProduct[]>('/api/savings-products');
        setProducts(data);
      } catch (e) {
        if (isHttpError(e)) {
          setError(new Error(ERROR_MESSAGES.fetchFailed(e.status)));
        } else {
          setError(new Error(ERROR_MESSAGES.unknown));
        }
        console.error('상품 목록 로딩 실패:', e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, isLoading, error };
}
