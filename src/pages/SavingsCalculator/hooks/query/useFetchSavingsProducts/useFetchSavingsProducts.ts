import { useEffect, useState } from 'react';
import { http } from 'tosslib';
import type { SavingsProduct } from '../../../types/savings';
import type { UseFetchSavingsProductsReturn } from './types';

// NOTE: 적금 상품 목록을 불러오는 커스텀 훅
export function useFetchSavingsProducts(): UseFetchSavingsProductsReturn {
  const [products, setProducts] = useState<SavingsProduct[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const data = await http.get<SavingsProduct[]>('/api/savings-products');
        setProducts(data);

        setError(null);
      } catch (err) {
        console.error('Failed to fetch savings products:', err);
        setError(err instanceof Error ? err : new Error('Failed to fetch products'));
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
}
