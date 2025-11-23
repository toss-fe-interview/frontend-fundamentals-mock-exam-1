import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { useGetSavingsProducts } from 'pages/SavingsCalculatorPage/apis/useGetSavingsProducts';
import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';
import { useFormContext } from 'react-hook-form';
import { filterProducts } from 'pages/SavingsCalculatorPage/models/filterSavingsProducts';
import { calcExpectedProfit } from 'pages/SavingsCalculatorPage/models/calcExpectedProfit';
import { calcDiffFromTarget } from 'pages/SavingsCalculatorPage/models/calcDiffFromTarget';
import { calcRecommendedMonthlyAmount } from 'pages/SavingsCalculatorPage/models/calcRecommendedMonthlyAmount';
import { getExpectedProfitText } from 'pages/SavingsCalculatorPage/models/getExpectedProfitText';
import { getDiffFromTargetText } from 'pages/SavingsCalculatorPage/models/getDiffFromTargetText';
import { getRecommendedMonthlyAmountText } from 'pages/SavingsCalculatorPage/models/getRecommendedMonthlyAmountText';

interface ResultsTabProps {
  selectedProductId: string | null;
  onProductIdChange: (productId: string) => void;
}

export function ResultsTab(props: ResultsTabProps) {
  const { watch } = useFormContext<FormValues>();
  const targetAmount = watch('targetAmount');
  const monthlyAmount = watch('monthlyAmount');
  const savingTerms = watch('savingTerms');

  const { data } = useGetSavingsProducts();

  if (!props.selectedProductId) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  const selectedProduct = data?.find(product => product.id === props.selectedProductId);

  if (!selectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 조회할 수 없어요." />} />;
  }

  const expectedProfit = calcExpectedProfit({
    monthlyAmount,
    savingTerms,
    annualRate: selectedProduct.annualRate,
  });

  const diffFromTarget = calcDiffFromTarget({ targetAmount, expectedProfit });

  const recommendedMonthlyAmount = calcRecommendedMonthlyAmount({
    targetAmount,
    savingTerms,
    annualRate: selectedProduct.annualRate,
  });

  const sortedProducts = data ? [...data].sort((a, b) => b.annualRate - a.annualRate) : undefined;

  const filteredProducts = filterProducts({ products: sortedProducts || [], monthlyAmount, savingTerms });

  const recommendedProducts = filteredProducts.slice(0, 2);

  const handleProductClick = (productId: string) => {
    props.onProductIdChange(productId);
  };

  return (
    <>
      <Spacing size={8} />

      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={getExpectedProfitText({ expectedProfit, monthlyAmount })}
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
            bottom={getDiffFromTargetText({ diffFromTarget, targetAmount, monthlyAmount })}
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
            bottom={getRecommendedMonthlyAmountText({ recommendedMonthlyAmount, targetAmount })}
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
          contents={<ListRow.Texts type="1RowTypeA" top="조건을 조금만 수정해주시면 최적의 상품을 추천해드릴게요!" />}
        />
      ) : (
        recommendedProducts.map(product => {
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
                  bottom={`${product.minMonthlyAmount.toLocaleString()}원 ~ ${product.maxMonthlyAmount.toLocaleString()}원 | ${product.availableTerms}개월`}
                  bottomProps={{ fontSize: 13, color: colors.grey600 }}
                />
              }
              right={props.selectedProductId === product.id ? <Assets.Icon name="icon-check-circle-green" /> : null}
              onClick={() => handleProductClick(product.id)}
            />
          );
        })
      )}

      <Spacing size={40} />
    </>
  );
}
