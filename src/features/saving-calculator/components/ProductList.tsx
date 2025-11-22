import { SavingsProduct } from '../types';
import { ProductItem } from './ProductItem';

interface ProductListProps {
  products: SavingsProduct[];
  selectedProductId?: string;
  onSelectProduct: (product: SavingsProduct) => void;
}

export function ProductList({ products, selectedProductId, onSelectProduct }: ProductListProps) {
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
