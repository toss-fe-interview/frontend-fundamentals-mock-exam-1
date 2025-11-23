import { useSavingsProducts } from 'store/server/savings/savings-query';
import { savingsFormAtom } from 'store/client/savings/savings-form-atom';

import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import type { SavingsProductResponse } from 'store/server/savings/savings-type';

export function useSavingsHooks() {
  const tabs = [
    { label: '적금 상품', value: 'products' },
    { label: '계산 결과', value: 'results' },
  ];

  const form = useAtomValue(savingsFormAtom);
  const [isSelectedProduct, setIsSelectedProduct] = useState<SavingsProductResponse | null>(null);
  const isFilterAvailable = form.goalAmount > 0 && form.monthlyAmount > 0 && form.term !== undefined;

  const clickProduct = (product: SavingsProductResponse) => {
    setIsSelectedProduct(product);
  };

  const filterCondition = (product: SavingsProductResponse) => {
    return (
      form.goalAmount >= form.monthlyAmount &&
      product.minMonthlyAmount < form.monthlyAmount &&
      product.maxMonthlyAmount > form.monthlyAmount &&
      product.availableTerms === form.term
    );
  };
  useEffect(() => {
    if (isFilterAvailable) {
      setIsSelectedProduct(null);
    }
  }, [isFilterAvailable]);

  return {
    tabs,
    isSelectedProduct,
    clickProduct,
    isFilterAvailable,
    filterCondition,
  };
}
