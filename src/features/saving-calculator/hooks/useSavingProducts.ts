import { useEffect, useState } from 'react';
import type { SavingsProduct } from '../types';
import { getSavingProducts } from '../api/getSavingProducts';

function useSavingProducts() {
  const [savingProducts, setSavingProducts] = useState<SavingsProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchSavingProducts = async () => {
      try {
        setIsLoading(true);
        const products = await getSavingProducts();
        setSavingProducts(products);
      } catch (error) {
        setError(error as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSavingProducts();
  }, []);

  return { savingProducts, isLoading, error };
}

export default useSavingProducts;
