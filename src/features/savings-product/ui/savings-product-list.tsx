import { useEffect, useState } from 'react';
import { css } from '@emotion/react';
import { getSavingsProducts } from 'entities/savings-product/api';
import { SavingsProductListItem } from './savings-product-list-item';

import type { SavingsProduct } from 'entities/savings-product/model';

interface SavingsProductListProps {
  monthlyAmount: number;
  term: number;
  selectedSavingsProduct: SavingsProduct | null;
  onSelect: (savingsProduct: SavingsProduct) => void;
}

export const SavingsProductList = ({
  monthlyAmount,
  term,
  selectedSavingsProduct,
  onSelect,
}: SavingsProductListProps) => {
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
      {filteredSavingsProducts.map(savingsProduct => (
        <li key={savingsProduct.id}>
          <SavingsProductListItem
            savingsProduct={savingsProduct}
            isSelected={selectedSavingsProduct?.id === savingsProduct.id}
            onSelect={() => onSelect(savingsProduct)}
          />
        </li>
      ))}
    </ul>
  );
};
