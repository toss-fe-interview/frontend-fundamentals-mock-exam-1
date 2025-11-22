import { useEffect, useMemo, useState } from 'react';
import { http, isHttpError } from 'tosslib';
import { SavingsProduct } from '../types/savingsProduct';
import { calculateSavingsResults } from '../utils/savingsCalculator';

export function useSavingsCalculator() {
  const [selectedTab, setSelectedTab] = useState<'products' | 'results'>('products');
  const [products, setProducts] = useState<SavingsProduct[]>([]);
  const [error, setError] = useState<string | null>(null);

  // states for filter
  const [goalAmount, setGoalAmount] = useState<number>(0);
  const [monthlyAmount, setMonthlyAmount] = useState<number>(0);
  const [term, setTerm] = useState<number>(0);

  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await http.get<SavingsProduct[]>('/api/savings-products');
        setProducts(response);
      } catch (e) {
        if (isHttpError(e)) {
          setError(e.message);
        } else {
          setError('알 수 없는 오류가 발생했습니다.');
        }
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!monthlyAmount && !term) return products;

    return products.filter(product => {
      if (term && product.availableTerms !== term) return false;
      if (monthlyAmount && (monthlyAmount < product.minMonthlyAmount || monthlyAmount > product.maxMonthlyAmount))
        return false;
      return true;
    });
  }, [products, term, monthlyAmount]);

  const calculationResults = useMemo(
    () => calculateSavingsResults(selectedProduct, goalAmount, monthlyAmount, term),
    [selectedProduct, monthlyAmount, goalAmount, term]
  );

  const recommendedProducts = useMemo(() => {
    const filteredList = [...filteredProducts];
    return filteredList.sort((a, b) => b.annualRate - a.annualRate).slice(0, 2);
  }, [filteredProducts]);

  return {
    selectedTab,
    setSelectedTab,
    goalAmount,
    setGoalAmount,
    monthlyAmount,
    setMonthlyAmount,
    term,
    setTerm,
    selectedProduct,
    setSelectedProduct,
    filteredProducts,
    calculationResults,
    recommendedProducts,
    error,
  };
}
