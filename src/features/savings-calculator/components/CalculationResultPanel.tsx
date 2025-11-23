import { Spacing, Border, ListHeader, ListRow, colors, Assets } from 'tosslib';
import type { CalculationResult, SavingsProduct, UserInput } from '../../savings-calculator/types';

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
  const formatKRW = (amount: number) =>
    new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(amount) + '원';

  if (isProductsLoading) {
    return <div>상품 정보를 불러오고 있어요.</div>;
  }

  if (productsError) {
    return <div>상품 정보를 불러오지 못했어요. 다시 시도해 주세요.</div>;
  }

  if (!selectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해 주세요." />} />;
  }

  return (
    <>
      <span style={{ display: 'none' }}>{userInput.termMonths ?? ''}</span>
      {!calculationResult ? null : (
        <>
          <Spacing size={8} />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="예상 수익 금액"
                topProps={{ color: colors.grey600 }}
                bottom={formatKRW(calculationResult.finalAmount)}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="목표 금액과의 차이"
                topProps={{ color: colors.grey600 }}
                bottom={`${
                  calculationResult.diffFromTarget < 0 ? '-' : ''
                }${formatKRW(Math.abs(calculationResult.diffFromTarget))}`}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="추천 월 납입 금액"
                topProps={{ color: colors.grey600 }}
                bottom={formatKRW(calculationResult.recommendedMonthlyAmount)}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
        </>
      )}

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {recommendedProducts.map(p => (
        <ListRow
          key={p.id}
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={p.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${p.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={`${formatKRW(p.minMonthlyAmount)} ~ ${formatKRW(p.maxMonthlyAmount)} | ${p.availableTerms}개월`}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={p.id === selectedProductId ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
          onClick={() => onChangeSelection(p.id)}
        />
      ))}

      <Spacing size={40} />
    </>
  );
}
