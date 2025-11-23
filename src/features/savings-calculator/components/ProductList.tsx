import type { SavingsProduct } from '../../savings-calculator/types';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onChangeSelection: (id: string | null) => void;
}

export function ProductList({ products, selectedProductId, onChangeSelection }: ProductListProps) {
  return (
    <>
      {products.map((p: SavingsProduct) => {
        const isSelected = p.id === selectedProductId;
        const handleClick = () => {
          onChangeSelection(isSelected ? null : p.id);
        };
        return <ProductCard key={p.id} product={p} isSelected={isSelected} onClick={handleClick} />;
      })}
    </>
  );
}
