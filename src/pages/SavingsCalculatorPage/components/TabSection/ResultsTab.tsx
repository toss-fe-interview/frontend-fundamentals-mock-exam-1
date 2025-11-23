import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { useGetSavingsProducts } from 'pages/SavingsCalculatorPage/apis/useGetSavingsProducts';
import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';
import { useFormContext } from 'react-hook-form';

interface ResultsTabProps {
  selectedProductId: string | null;
  onProductIdChange: (productId: string) => void;
}

export function ResultsTab(props: ResultsTabProps) {
  const { watch } = useFormContext<FormValues>();
  const targetAmount = watch('targetAmount') || 0;
  const monthlyAmount = watch('monthlyAmount') || 0;
  const savingTerms = watch('savingTerms');

  const { data, sortedProducts } = useGetSavingsProducts();

  if (!props.selectedProductId) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  const selectedProduct = data?.find(product => product.id === props.selectedProductId);

  if (!selectedProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 조회할 수 없어요." />} />;
  }

  const expectedProfit = monthlyAmount * savingTerms * (1 + selectedProduct.annualRate * 0.5);

  const diffFromTarget = targetAmount - expectedProfit;

  const recommendedMonthlyPayment = targetAmount / (savingTerms * (1 + selectedProduct.annualRate * 0.5));

  const recommendedProducts = sortedProducts;

  const handleProductClick = (productId: string) => {
    props.onProductIdChange(productId);
  };

  if (!recommendedProducts) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="조건에 맞는 상품이 없어요." />} />;
  }

  return (
    <>
      <Spacing size={8} />

      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${expectedProfit.toLocaleString()}원`}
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
            bottom={`${diffFromTarget.toLocaleString()}원`}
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
            bottom={`${recommendedMonthlyPayment.toLocaleString()}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {recommendedProducts?.map(product => {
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
      })}

      <Spacing size={40} />
    </>
  );
}
