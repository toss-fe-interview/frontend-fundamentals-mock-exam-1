import { useEffect, useState } from 'react';
import { getSavingProducts } from '../api/getSavingProducts';
import useSavingStore from '../store/savingStore';
import { useFilteredSavingProducts } from './useFilteredSavingProducts';

export function useSavingProducts() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const { savingProducts, setSavingProducts, monthlyPayment, term } = useSavingStore();
  const { filteredProducts, recommendedProducts } = useFilteredSavingProducts(savingProducts, monthlyPayment, term);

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
  }, [setSavingProducts]);

  return { filteredProducts, recommendedProducts, isLoading, error };
}
