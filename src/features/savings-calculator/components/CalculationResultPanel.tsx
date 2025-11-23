import { Spacing, Border } from 'tosslib';
import type { CalculationResult, SavingsProduct, UserInput } from '../../savings-calculator/types';
import { SelectedProductSummary } from './SelectedProductSummary';
import { CalculationSummary } from './CalculationSummary';
import { RecommendedProductsList } from './RecommendedProductsList';

interface CalculationResultPanelProps {
  userInput: UserInput;
  selectedProduct: SavingsProduct | null;
  calculationResult: CalculationResult | null;
  recommendedProducts: SavingsProduct[];
  selectedProductId: string | null;
  onChangeSelection: (id: string | null) => void;
  isProductsLoading: boolean;
  productsError: unknown;
}

export function CalculationResultPanel({
  userInput,
  selectedProduct,
  calculationResult,
  recommendedProducts,
  selectedProductId,
  onChangeSelection,
  isProductsLoading,
  productsError,
}: CalculationResultPanelProps) {
  if (isProductsLoading) {
    return <div>상품 정보를 불러오고 있어요.</div>;
  }

  if (productsError) {
    return <div>상품 정보를 불러오지 못했어요. 다시 시도해 주세요.</div>;
  }

  if (!selectedProduct) {
    return <div>상품을 선택해 주세요.</div>;
  }

  return (
    <div>
      <SelectedProductSummary product={selectedProduct} />
      {calculationResult ? <CalculationSummary result={calculationResult} /> : null}

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <RecommendedProductsList
        products={recommendedProducts}
        selectedProductId={selectedProductId}
        onChangeSelection={onChangeSelection}
      />
    </div>
  );
}


