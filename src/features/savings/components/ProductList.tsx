import { useCallback } from 'react';
import { ListRow, colors } from 'tosslib';
import { ProductRow } from './ProductRow';
import { useSavingsContext } from '../contexts/SavingsContext';
import { accessibleListStyle } from '../SavingsCalculatorPage.styles';
import type { SavingsProduct } from '../types/savings';

interface ProductListProps {
  filteredProducts: SavingsProduct[];
}

/**
 * 적금 상품 목록 컴포넌트
 * 필터링된 상품 목록을 표시합니다.
 */
export function ProductList({ filteredProducts }: ProductListProps) {
  const { selectedProduct, onProductSelect } = useSavingsContext();

  const handleProductClick = useCallback(
    (product: SavingsProduct) => {
      onProductSelect(product);
    },
    [onProductSelect]
  );

  if (filteredProducts.length === 0) {
    return (
      <div role="status" aria-live="polite">
        <ListRow
          contents={
            <ListRow.Texts
              type="1RowTypeA"
              top="조건에 맞는 상품이 없습니다."
              topProps={{ color: colors.grey600, fontSize: 14 }}
            />
          }
        />
      </div>
    );
  }

  return (
    <section aria-label="적금 상품 목록">
      <ul role="list" style={accessibleListStyle}>
        {filteredProducts.map(product => (
          <li key={product.id}>
            <ProductRow
              product={product}
              isSelected={selectedProduct?.id === product.id}
              onClick={() => handleProductClick(product)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
