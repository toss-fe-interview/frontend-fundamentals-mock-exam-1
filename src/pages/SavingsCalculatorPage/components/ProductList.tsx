import { Button, colors, ListRow, Spacing } from 'tosslib';
import type { SavingsProduct } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { FadeInItem } from './FadeInItem';
import { ProductListItem } from './ProductListItem';

interface ProductListProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  isLoading: boolean;
  error: string | null;
  onProductSelect: (productId: string) => void;
  onRetry: () => void;
  emptyMessage?: string;
}

export const ProductList = ({
  products,
  selectedProductId,
  isLoading,
  error,
  onProductSelect,
  onRetry,
  emptyMessage = '조건에 맞는 상품이 없습니다.',
}: ProductListProps) => {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <>
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error} topProps={{ color: colors.red600 }} />} />
        <Spacing size={16} />
        <Button onClick={onRetry}>다시 시도</Button>
        <Spacing size={16} />
      </>
    );
  }

  if (products.length === 0) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top={emptyMessage} />} />;
  }

  return (
    <>
      {products.map((product, index) => (
        <FadeInItem key={product.id} index={index}>
          <ProductListItem product={product} isSelected={selectedProductId === product.id} onClick={onProductSelect} />
        </FadeInItem>
      ))}
    </>
  );
};
