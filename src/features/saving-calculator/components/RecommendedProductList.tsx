import { Border, ListHeader, Spacing } from 'tosslib';
import { SavingsProduct } from '../types';
import { ProductItem } from './ProductItem';

interface RecommendedProductListProps {
  products: SavingsProduct[];
  selectedProductId?: string;
}

export function RecommendedProductList({ products, selectedProductId }: RecommendedProductListProps) {
  return (
    <>
      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {products.map(product => (
        <ProductItem key={product.id} product={product} isSelected={selectedProductId === product.id} />
      ))}

      <Spacing size={40} />
    </>
  );
}
