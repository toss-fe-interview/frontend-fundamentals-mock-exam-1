import { useState, useCallback, useEffect } from 'react';
import { http, isHttpError } from 'tosslib';
import type { SavingsProduct } from '../types';

export const useSavingsProducts = () => {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await http.get<SavingsProduct[]>('/api/savings-products');
      setProducts(response);
    } catch (e) {
      if (isHttpError(e)) {
        setError('적금 상품을 불러오는데 실패했습니다.');
        console.error('적금 상품을 불러오는데 실패했습니다:', e.message);
      } else {
        setError('알 수 없는 오류가 발생했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    isLoading,
    error,
    refetch: fetchProducts,
  };
};
