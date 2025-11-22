import { useEffect, useState } from 'react';
import { SavingsProduct } from '../types';

function useFilteredSavingProducts(products: SavingsProduct[], monthlyPayment: number, term: number) {
  const [filteredProducts, setFilteredProducts] = useState<SavingsProduct[]>(products);
  const [recommendedProducts, setRecommendedProducts] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    const filteredProducts = products.filter(product => {
      // 저축 기간 필터링
      const termMatch = product.availableTerms === term;

      // monthlyPayment가 없는 경우 term만 필터링
      if (!monthlyPayment) {
        return termMatch;
      }

      // 월 납입액 필터링: minMonthlyAmount < monthlyPayment < maxMonthlyAmount
      const paymentMatch = product.minMonthlyAmount < monthlyPayment && monthlyPayment < product.maxMonthlyAmount;

      return termMatch && paymentMatch;
    });
    setFilteredProducts(filteredProducts);

    const sortedProducts = filteredProducts.sort((a, b) => b.annualRate - a.annualRate);
    const recommendedProducts = sortedProducts.slice(0, 2);
    setRecommendedProducts(recommendedProducts);
  }, [products, monthlyPayment, term]);

  return { filteredProducts, recommendedProducts };
}

export default useFilteredSavingProducts;
