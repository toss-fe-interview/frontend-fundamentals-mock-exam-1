import { useCallback, useEffect, useState } from 'react';
import { fetchSavingsProducts } from '../api/saving';
import { mapSavingsProducts, type SavingsProduct } from '../domain/savings';

interface UseSavingsProductsResult {
  products: SavingsProduct[];
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export function useSavingsProducts(): UseSavingsProductsResult {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const dtos = await fetchSavingsProducts();
      const mapped = mapSavingsProducts(dtos);

      setProducts(mapped);
    } catch (e) {
      console.error(e);

      if (e instanceof Error) {
        setError(e.message || '상품 목록을 불러오는 데 실패했습니다.');
      } else {
        setError('상품 목록을 불러오는 데 실패했습니다.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    products,
    loading,
    error,
    reload: load,
  };
}
