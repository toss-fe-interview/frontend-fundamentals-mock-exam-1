import { Spacing, Border, ListRow } from 'tosslib';
import { ResultSummary } from './ResultSummary';
import { RecommendedProducts } from './RecommendedProducts';
import type { SavingsResult, SavingsProduct } from '../../api/types';

interface SavingsResultProps {
  hasSelectedProduct: boolean;
  result: SavingsResult | null;
  recommendedProducts: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (product: SavingsProduct) => void;
}

export function SavingsResultView({
  hasSelectedProduct,
  result,
  recommendedProducts,
  selectedProductId,
  onSelectProduct,
}: SavingsResultProps) {
  // 상품을 선택하지 않은 경우
  if (!hasSelectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  if (!result) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="월 납입액을 입력해주세요." />} />;
  }

  return (
    <>
      <Spacing size={8} />
      <ResultSummary result={result} />
      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />
      <RecommendedProducts
        products={recommendedProducts}
        selectedProductId={selectedProductId}
        onSelectProduct={onSelectProduct}
      />
      <Spacing size={40} />
    </>
  );
}
