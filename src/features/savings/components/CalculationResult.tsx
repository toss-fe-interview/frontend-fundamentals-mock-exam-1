import { useCallback } from 'react';
import { Border, ListHeader, ListRow, Spacing } from 'tosslib';
import { ProductRow } from './ProductRow';
import { CalculationResultRow } from './CalculationResultRow';
import { useSavingsContext } from '../contexts/SavingsContext';
import { useSavingsCalculations } from '../hooks/useSavingsCalculations';
import { accessibleListStyle } from '../SavingsCalculatorPage.styles';
import { SAVINGS_CONSTANTS } from '../utils/constants';
import type { SavingsProduct, SavingsPeriod } from '../types/savings';

interface CalculationResultProps {
  targetAmount: number;
  monthlyAmount: number;
  selectedPeriod: SavingsPeriod;
  filteredProducts: SavingsProduct[];
}

/**
 * 계산 결과 컴포넌트
 * 선택한 상품에 대한 계산 결과와 추천 상품을 표시합니다.
 */
export function CalculationResult({
  targetAmount,
  monthlyAmount,
  selectedPeriod,
  filteredProducts,
}: CalculationResultProps) {
  const { selectedProduct, onProductSelect } = useSavingsContext();
  const calculations = useSavingsCalculations({
    targetAmount,
    monthlyAmount,
    selectedPeriod,
    selectedProduct,
    filteredProducts,
  });

  const handleProductClick = useCallback(
    (product: SavingsProduct) => {
      onProductSelect(product);
    },
    [onProductSelect]
  );

  if (!selectedProduct || !calculations) {
    return (
      <div role="status" aria-live="polite">
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />
      </div>
    );
  }

  const { expectedAmount, difference, recommendedAmount, topProducts } = calculations;

  return (
    <section aria-label="계산 결과" aria-live="polite" aria-atomic="false">
      <Spacing size={SAVINGS_CONSTANTS.SPACING.SMALL} />

      <div role="group" aria-label="적금 계산 결과">
        <CalculationResultRow label="예상 수익 금액" value={expectedAmount} />
        <CalculationResultRow label="목표 금액과의 차이" value={difference} />
        <CalculationResultRow label="추천 월 납입 금액" value={recommendedAmount} />
      </div>

      <Spacing size={SAVINGS_CONSTANTS.SPACING.SMALL} />
      <Border height={SAVINGS_CONSTANTS.SPACING.MEDIUM} />
      <Spacing size={SAVINGS_CONSTANTS.SPACING.SMALL} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={SAVINGS_CONSTANTS.SPACING.RECOMMENDED_PRODUCTS_HEADER} />

      <ul role="list" style={accessibleListStyle} aria-label="추천 상품 목록">
        {topProducts.map(product => (
          <li key={product.id}>
            <ProductRow
              product={product}
              isSelected={selectedProduct?.id === product.id}
              onClick={() => handleProductClick(product)}
            />
          </li>
        ))}
      </ul>

      <Spacing size={SAVINGS_CONSTANTS.SPACING.EXTRA_LARGE} />
    </section>
  );
}
