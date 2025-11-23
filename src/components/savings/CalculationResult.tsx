import { ListHeader, ListRow, colors, Spacing, Border } from 'tosslib';
import type { SavingsProduct } from '../../domain/savings';
import { calculateSavings } from '../../domain/savings';
import { formatCurrency } from '../../utils/number';
import { SavingsProductList } from './SavingsProductList';

interface CalculationResultProps {
  selectedProduct: SavingsProduct | null;
  targetAmount: number | null;
  monthlyAmount: number | null;
  termMonths: number | undefined;
  filteredProducts: SavingsProduct[];
  selectedProductId: string | null;
}

export function CalculationResult({
  selectedProduct,
  targetAmount,
  monthlyAmount,
  termMonths,
  filteredProducts,
  selectedProductId,
}: CalculationResultProps) {
  const recommended = [...filteredProducts].sort((a, b) => b.interestRate - a.interestRate).slice(0, 2);

  const hasProduct = !!selectedProduct;
  const hasAllInputs = targetAmount != null && monthlyAmount != null && termMonths != null;
  const canCalculate = hasProduct && hasAllInputs;

  return (
    <>
      <Spacing size={8} />

      {!selectedProduct && <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />}

      {selectedProduct && !canCalculate && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="목표 금액, 월 납입액, 저축 기간을 입력해주세요." />} />
      )}

      {canCalculate && selectedProduct && (
        <>
          {(() => {
            const { expectedAmount, diffAmount, recommendedMonthly } = calculateSavings({
              product: selectedProduct,
              targetAmount: targetAmount!,
              monthlyAmount: monthlyAmount!,
              termMonths: termMonths!,
            });

            return (
              <>
                <ListRow
                  contents={
                    <ListRow.Texts
                      type="2RowTypeA"
                      top="예상 수익 금액"
                      topProps={{ color: colors.grey600 }}
                      bottom={formatCurrency(expectedAmount)}
                      bottomProps={{
                        fontWeight: 'bold',
                        color: colors.blue600,
                      }}
                    />
                  }
                />

                <ListRow
                  contents={
                    <ListRow.Texts
                      type="2RowTypeA"
                      top="목표 금액과의 차이"
                      topProps={{ color: colors.grey600 }}
                      bottom={formatCurrency(diffAmount)}
                      bottomProps={{
                        fontWeight: 'bold',
                        color: colors.blue600,
                      }}
                    />
                  }
                />

                <ListRow
                  contents={
                    <ListRow.Texts
                      type="2RowTypeA"
                      top="추천 월 납입 금액"
                      topProps={{ color: colors.grey600 }}
                      bottom={formatCurrency(recommendedMonthly)}
                      bottomProps={{
                        fontWeight: 'bold',
                        color: colors.blue600,
                      }}
                    />
                  }
                />
              </>
            );
          })()}
        </>
      )}

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      <SavingsProductList products={recommended} selectedProductId={selectedProductId} />
    </>
  );
}
