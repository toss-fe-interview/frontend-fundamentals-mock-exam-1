import { Spacing } from 'tosslib';
import type { SavingsProduct } from '../../savings-calculator/types';
import { ProductCard } from './ProductCard';

interface RecommendedProductsListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onChangeSelection: (id: string | null) => void;
}

export function RecommendedProductsList({
  products,
  selectedProductId,
  onChangeSelection,
}: RecommendedProductsListProps) {
  if (products.length === 0) {
    return <div>추천할 만한 다른 상품이 없어요.</div>;
  }

  return (
    <div>
      <Spacing size={8} />
      {products.map((p) => {
        const isSelected = p.id === selectedProductId;
        const handleClick = () => onChangeSelection(isSelected ? null : p.id);
        return <ProductCard key={p.id} product={p} isSelected={isSelected} onClick={handleClick} />;
      })}
    </div>
  );
}


