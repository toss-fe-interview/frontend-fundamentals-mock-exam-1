import { useEffect, useState } from 'react';
import { SavingsApi } from '../../../api/savings';
import type { SavingsProduct } from '../types';

export function useSavingsProducts() {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await SavingsApi.getProducts();
        if (!cancelled) {
          setProducts(data);
        }
      } catch (e: any) {
        if (!cancelled) {
          setError(e?.message ?? '상품을 불러오는 중 오류가 발생했어요.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading, error };
}
