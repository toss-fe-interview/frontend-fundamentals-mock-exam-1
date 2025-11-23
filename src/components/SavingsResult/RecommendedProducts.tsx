import { ListHeader, Spacing } from 'tosslib';
import { SavingsProductList } from '../SavingsProductList';
import type { SavingsProduct } from '../../api/types';

interface RecommendedProductsProps {
  products: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (product: SavingsProduct) => void;
}

export function RecommendedProducts({
  products,
  selectedProductId,
  onSelectProduct,
}: RecommendedProductsProps) {
  return (
    <>
      <ListHeader
        title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>}
      />
      <Spacing size={12} />
      <SavingsProductList
        products={products}
        selectedProductId={selectedProductId}
        onSelectProduct={onSelectProduct}
      />
    </>
  );
}
