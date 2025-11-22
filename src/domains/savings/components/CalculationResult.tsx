import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import type { SavingsProduct } from '../types';
import { calculateDifference, calculateExpectedAmount, calculateRecommendedMonthly } from '../utils/calculators';
import { formatCurrency } from '../utils/formatters';

interface CalculationResultProps {
  selectedProduct: SavingsProduct | undefined;
  targetAmount: string;
  monthlyAmount: string;
  savingsPeriod: number;
  topRecommendations: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (id: string) => void;
}

export function CalculationResult({
  selectedProduct,
  targetAmount,
  monthlyAmount,
  savingsPeriod,
  topRecommendations,
  selectedProductId,
  onSelectProduct,
}: CalculationResultProps) {
  if (!selectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  const expectedAmount = calculateExpectedAmount(Number(monthlyAmount), savingsPeriod, selectedProduct.annualRate);
  const difference = calculateDifference(Number(targetAmount), expectedAmount);
  const recommendedMonthly = calculateRecommendedMonthly(
    Number(targetAmount),
    savingsPeriod,
    selectedProduct.annualRate
  );

  return (
    <>
      <Spacing size={8} />
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${formatCurrency(expectedAmount)}원`}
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
            bottom={`${formatCurrency(difference)}원`}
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
            bottom={`${formatCurrency(recommendedMonthly)}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {topRecommendations.map(product => {
        const isSelected = selectedProductId === product.id;
        return (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                middle={`연 이자율: ${product.annualRate}%`}
                middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                bottom={`${formatCurrency(product.minMonthlyAmount)}원 ~ ${formatCurrency(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
            onClick={() => onSelectProduct(product.id)}
          />
        );
      })}

      <Spacing size={40} />
    </>
  );
}
