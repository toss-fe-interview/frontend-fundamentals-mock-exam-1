import { SavingsProduct } from '../types';
import { ProductItem } from './ProductItem';

interface ProductListProps {
  products: SavingsProduct[];
  selectedProductId?: string;
  onSelectProduct: (product: SavingsProduct) => void;
  isLoading: boolean;
  error: Error | null;
}

export function ProductList({ products, selectedProductId, onSelectProduct, isLoading, error }: ProductListProps) {
  if (isLoading) {
    // TODO: Skeleton UI 추가
    return <div>Loading...</div>;
  }

  if (error) {
    // TODO: Error UI 추가
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          isSelected={selectedProductId === product.id}
          onClick={() => onSelectProduct(product)}
        />
      ))}
    </>
  );
}
