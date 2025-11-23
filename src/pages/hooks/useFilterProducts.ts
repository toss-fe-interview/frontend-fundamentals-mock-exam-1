import { useMemo } from 'react';
import { Filter, SavingsProduct } from 'pages/types';

type UseFilterProductsResult = {
  filteredProducts: SavingsProduct[];
  hasNoResults: boolean;
};

/**
 * 상품 목록을 필터 조건에 따라 필터링하는 커스텀 훅
 * @param products - 필터링할 상품 목록
 * @param filter - 필터 조건 (기간, 월 납입액)
 * @returns 필터링된 상품 목록과 결과 여부
 */
const useFilterProducts = (products: SavingsProduct[] | null, filter: Filter | null): UseFilterProductsResult => {
  const filteredProducts = useMemo(() => {
    if (!products || !filter) {
      return [];
    }

    const filteredByTerm = products.filter(product => product.availableTerms === filter.term);

    const filteredByPayment =
      filter.monthlyPayment === 0
        ? filteredByTerm
        : filteredByTerm.filter(
            product =>
              product.minMonthlyAmount <= filter.monthlyPayment && product.maxMonthlyAmount >= filter.monthlyPayment
          );

    return filteredByPayment;
  }, [products, filter]);

  const hasNoResults = filteredProducts.length === 0;

  return { filteredProducts, hasNoResults };
};

export default useFilterProducts;
