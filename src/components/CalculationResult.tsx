import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { fetchSavingsProducts } from 'api/saveingsApi';
import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { SavingsProduct } from 'types/savings';
import { calculateSavings } from 'utils/caculation';
import { formatCurrency, formatAmountRange, formatInterestRate, formatTerm } from 'utils/formatting';
import { recommendProducts } from 'utils/recommendation';

interface CalculationResultProps {
  savingInputs: {
    targetAmount: number | undefined;
    monthlyAmount: number | undefined;
    term: number;
  };
  selectedProduct: SavingsProduct | null;
  onProductSelect: (product: SavingsProduct) => void;
}

export function CalculationResult({ savingInputs, selectedProduct, onProductSelect }: CalculationResultProps) {
  const { targetAmount, monthlyAmount, term } = savingInputs;

  const { data: products } = useQuery<SavingsProduct[]>({
    queryKey: ['products'],
    queryFn: fetchSavingsProducts,
  });

  // 추천 상품 목록 (연 이자율이 높은 순으로 상위 2개)
  const recommendedProducts = useMemo(() => {
    if (!products) {
      return [];
    }
    return recommendProducts(products, { monthlyAmount, targetAmount, term }, 2);
  }, [products, monthlyAmount, targetAmount, term]);

  // 계산 로직
  const calculation = useMemo(() => {
    return calculateSavings(selectedProduct, monthlyAmount, targetAmount, term);
  }, [selectedProduct, monthlyAmount, targetAmount, term]);

  // 상품이 선택되지 않았을 때
  if (!selectedProduct) {
    return (
      <ListRow
        contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." topProps={{ color: colors.grey600 }} />}
      />
    );
  }

  if (!calculation) {
    return null;
  }

  return (
    <>
      <Spacing size={8} />
      {/* 계산 결과 Section */}
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={formatCurrency(calculation.expectedAmount)}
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
            bottom={formatCurrency(calculation.difference)}
            bottomProps={{
              fontWeight: 'bold',
              color: calculation.difference >= 0 ? colors.blue600 : colors.red600,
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
            bottom={formatCurrency(calculation.recommendedMonthlyAmount)}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {recommendedProducts.length === 0 ? (
        <ListRow
          contents={
            <ListRow.Texts
              type="1RowTypeA"
              top="조건에 맞는 적금 상품이 없습니다."
              topProps={{ color: colors.grey600 }}
            />
          }
        />
      ) : (
        recommendedProducts.map(product => {
          const isSelected = selectedProduct?.id === product.id;
          return (
            <ListRow
              key={product.id}
              contents={
                <ListRow.Texts
                  type="3RowTypeA"
                  top={product.name}
                  topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                  middle={`연 이자율: ${formatInterestRate(product.annualRate)}`}
                  middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                  bottom={`${formatAmountRange(product.minMonthlyAmount, product.maxMonthlyAmount)} | ${formatTerm(product.availableTerms)}`}
                  bottomProps={{ fontSize: 13, color: colors.grey600 }}
                />
              }
              right={isSelected && <Assets.Icon name="icon-check-circle-green" />}
              onClick={() => onProductSelect(product)}
            />
          );
        })
      )}

      <Spacing size={40} />
    </>
  );
}
