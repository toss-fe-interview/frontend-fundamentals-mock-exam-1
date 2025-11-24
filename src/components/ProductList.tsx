import type { SavingsProduct } from '../types/domain';
import { ProductItem } from './ProductItem';

interface ProductListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (productId: string) => void;
}

/**
 * 적금 상품 목록을 표시하는 컴포넌트
 *
 * @param products - 표시할 상품 목록
 * @param selectedProductId - 현재 선택된 상품 ID
 * @param onSelectProduct - 상품 선택 시 호출될 콜백
 */
export function ProductList({ products, selectedProductId, onSelectProduct }: ProductListProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <>
      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          isSelected={product.id === selectedProductId}
          onSelect={onSelectProduct}
        />
      ))}
    </>
  );
}
