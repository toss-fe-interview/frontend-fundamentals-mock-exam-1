import { ListHeader, Spacing } from 'tosslib';
import { formatCurrency, formatCurrencyWithSign } from '../../../utils/format';
import { CALCULATION_LABELS, MESSAGES } from '../constants';
import type { SavingsProduct } from '../types';
import { calculateResult, getRecommendedProducts } from '../utils';
import { EmptyListRow } from './EmptyListRow';
import { ProductList } from './ProductList';
import { ResultListRow } from './ResultListRow';
import { SectionDivider } from './SectionDivider';

interface CalculationResultProps {
  /** 선택된 상품 */
  selectedProduct: SavingsProduct | undefined;
  /** 목표 금액 */
  targetAmount: number;
  /** 월 납입액 */
  monthlyAmount: number;
  /** 저축 기간 */
  term: number;
  /** 필터링된 상품 목록 (추천 상품 계산용) */
  filteredProducts: SavingsProduct[];
  /** 현재 선택된 상품 ID */
  selectedProductId: string | null;
  /** 상품 선택 핸들러 */
  onSelectProduct: (productId: string) => void;
}

/**
 * 적금 계산 결과를 표시하는 컴포넌트
 * 예상 수익 금액, 목표 금액과의 차이, 추천 월 납입 금액, 추천 상품 목록을 표시
 *
 * @example
 * ```tsx
 * <CalculationResult
 *   selectedProduct={selectedProduct}
 *   targetAmount={targetAmount}
 *   monthlyAmount={monthlyAmount}
 *   term={term}
 *   filteredProducts={filteredProducts}
 *   selectedProductId={selectedProductId}
 *   onSelectProduct={handleProductSelect}
 * />
 * ```
 */
export function CalculationResult({
  selectedProduct,
  targetAmount,
  monthlyAmount,
  term,
  filteredProducts,
  selectedProductId,
  onSelectProduct,
}: CalculationResultProps) {
  if (!selectedProduct) {
    return <EmptyListRow message={MESSAGES.selectProduct} />;
  }

  // 계산 결과
  const calculationResult = calculateResult(targetAmount, monthlyAmount, term, selectedProduct.annualRate);

  // 추천 상품 목록 (이자율 높은 순 2개)
  const recommendedProducts = getRecommendedProducts(filteredProducts);

  return (
    <>
      <Spacing size={8} />

      <ResultListRow
        label={CALCULATION_LABELS.expectedAmount}
        value={formatCurrency(calculationResult.expectedAmount)}
      />
      <ResultListRow
        label={CALCULATION_LABELS.difference}
        value={formatCurrencyWithSign(calculationResult.difference)}
      />
      <ResultListRow
        label={CALCULATION_LABELS.recommendedAmount}
        value={formatCurrency(calculationResult.recommendedMonthlyAmount)}
      />

      <SectionDivider />

      <ListHeader
        title={
          <ListHeader.TitleParagraph fontWeight="bold">
            {CALCULATION_LABELS.recommendedProducts}
          </ListHeader.TitleParagraph>
        }
      />
      <Spacing size={12} />

      <ProductList
        products={recommendedProducts}
        selectedProductId={selectedProductId}
        onSelectProduct={onSelectProduct}
        emptyMessage={MESSAGES.noRecommendations}
      />

      <Spacing size={40} />
    </>
  );
}
