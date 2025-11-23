import { ListRow } from 'tosslib';
import { ProductItem } from './ProductItem';
import type { SavingsProduct } from '../../api/types';

interface SavingsProductListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (product: SavingsProduct) => void;
}

export function SavingsProductList({
  products,
  selectedProductId,
  onSelectProduct,
}: SavingsProductListProps) {
  if (products.length === 0) {
    return (
      <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 상품이 없습니다." />} />
    );
  }

  return (
    <>
      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          isSelected={product.id === selectedProductId}
          onClick={() => onSelectProduct(product)}
        />
      ))}
    </>
  );
}
