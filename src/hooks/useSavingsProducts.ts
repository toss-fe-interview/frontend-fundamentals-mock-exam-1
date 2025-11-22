import { useEffect, useState } from 'react';
import type { SavingsProduct } from '../types/savings';
import { fetchSavingsProducts } from '../api/savings';

export function useSavingsProducts() {
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const data = await fetchSavingsProducts();
        setProducts(data);
      } catch {
        setErrorMessage('적금 상품을 불러오지 못했습니다. 잠시 후 다시 시도해주세요.');
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  return { products, isLoading, errorMessage };
}
