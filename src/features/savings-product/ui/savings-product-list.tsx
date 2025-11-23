import { useEffect, useState } from 'react';
import { css } from '@emotion/react';
import { getSavingsProducts } from 'entities/savings-product/api';
import { SavingsProductListItem } from './savings-product-list-item';

import type { SavingsProduct } from 'entities/savings-product/model';

interface SavingsProductListProps {
  monthlyAmount: number;
  term: number;
}

export const SavingsProductList = ({ monthlyAmount, term }: SavingsProductListProps) => {
  const [savingsProducts, setSavingsProducts] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    (async () => {
      const savingsProducts = await getSavingsProducts();
      setSavingsProducts(savingsProducts);
    })();
  }, []);

  const filteredSavingsProducts = savingsProducts.filter(product => {
    const isAmountValid = product.minMonthlyAmount < monthlyAmount && monthlyAmount < product.maxMonthlyAmount;
    const isTermValid = product.availableTerms === term;

    return isAmountValid && isTermValid;
  });

  return (
    <ul
      css={css`
        list-style: none;
        padding: 0;
        margin: 0;
      `}
    >
      {filteredSavingsProducts.map(product => (
        <li key={product.id}>{SavingsProductListItem(product)}</li>
      ))}
    </ul>
  );
};
