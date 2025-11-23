import { savingsFormAtom } from 'store/client/savings/savings-form-atom';

import { useAtomValue } from 'jotai';
import { useCallback, useEffect, useState } from 'react';
import type { SavingsProductResponse } from 'store/server/savings/savings-type';
import { filterCondition as filterProductByCondition } from 'business/service/savings/savings-service';

export function useSavingsHooks() {
  const tabs = [
    { label: '적금 상품', value: 'products' },
    { label: '계산 결과', value: 'results' },
  ];
  const form = useAtomValue(savingsFormAtom);
  const isFilterAvailable = form.goalAmount > 0 && form.monthlyAmount > 0 && form.term !== undefined;

  const [isSelectedProduct, setIsSelectedProduct] = useState<SavingsProductResponse | null>(null);
  const clickProduct = (product: SavingsProductResponse) => {
    setIsSelectedProduct(product);
  };

  const filterCondition = useCallback(
    (product: SavingsProductResponse) => {
      return filterProductByCondition(product, form);
    },
    [form]
  );

  useEffect(() => {
    if (isFilterAvailable) {
      setIsSelectedProduct(null);
    }
  }, [isFilterAvailable, form]);

  return {
    tabs,
    isSelectedProduct,
    clickProduct,
    isFilterAvailable,
    filterCondition,
    form,
  };
}
