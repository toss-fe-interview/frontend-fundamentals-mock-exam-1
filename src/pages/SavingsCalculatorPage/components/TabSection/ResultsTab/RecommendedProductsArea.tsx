import { Assets, Border, colors, ListHeader, ListRow, Spacing } from 'tosslib';
import { useGetSavingsProducts } from 'pages/SavingsCalculatorPage/apis/useGetSavingsProducts';
import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';
import { useFormContext } from 'react-hook-form';
import { filterProducts } from 'pages/SavingsCalculatorPage/models/filterSavingsProducts';

export function RecommendedProductsArea(props: {
  selectedProductId: string | null;
  onProductIdChange: (productId: string) => void;
}) {
  const { watch } = useFormContext<FormValues>();
  const monthlyAmount = watch('monthlyAmount');
  const savingTerms = watch('savingTerms');

  const { data } = useGetSavingsProducts();

  const sortedProducts = data ? [...data].sort((a, b) => b.annualRate - a.annualRate) : undefined;

  const filteredProducts = filterProducts({ products: sortedProducts || [], monthlyAmount, savingTerms });

  const recommendedProducts = filteredProducts.slice(0, 2);

  const handleProductClick = (productId: string) => {
    props.onProductIdChange(productId);
  };

  return (
    <>
      <Border height={16} />
      <Spacing size={8} />

      {recommendedProducts.length > 0 && (
        <>
          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />

          {recommendedProducts.map(product => {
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
        </>
      )}

      <Spacing size={40} />
    </>
  );
}
