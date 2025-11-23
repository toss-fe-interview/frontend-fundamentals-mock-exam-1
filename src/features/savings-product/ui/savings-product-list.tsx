import { useEffect, useState } from 'react';
import { css } from '@emotion/react';
import { getSavingsProducts } from 'entities/savings-product/api';
import { SavingsProductListItem } from './savings-product-list-item';

import type { SavingsProduct } from 'entities/savings-product/model';

export const SavingsProductList = () => {
  const [savingsProducts, setSavingsProducts] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    (async () => {
      const savingsProducts = await getSavingsProducts();
      setSavingsProducts(savingsProducts);
    })();
  }, []);

  return (
    <ul
      css={css`
        list-style: none;
        padding: 0;
        margin: 0;
      `}
    >
      {savingsProducts.map(product => (
        <li key={product.id}>{SavingsProductListItem(product)}</li>
      ))}
    </ul>
  );
};
