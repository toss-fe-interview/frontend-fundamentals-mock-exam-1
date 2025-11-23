import { Assets, colors, ListRow } from 'tosslib';
import { useGetSavingsProducts } from 'pages/SavingsCalculatorPage/apis/useGetSavingsProducts';
import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';
import { useFormContext } from 'react-hook-form';

interface ProductsTabProps {
  selectedProductId: string | null;
  onProductIdChange: (productId: string) => void;
}

export function ProductsTab(props: ProductsTabProps) {
  const { watch } = useFormContext<FormValues>();
  const targetAmount = watch('targetAmount');
  const monthlyAmount = watch('monthlyAmount');
  const savingTerms = watch('savingTerms');

  const { sortedProducts } = useGetSavingsProducts();

  const filterdProducts = sortedProducts?.filter(product => {
    const isMonthlyAmountFiltered =
      monthlyAmount === undefined ||
      (product.minMonthlyAmount < monthlyAmount && product.maxMonthlyAmount > monthlyAmount);

    const isSavingTermsFiltered = savingTerms === product.availableTerms;

    return isMonthlyAmountFiltered && isSavingTermsFiltered;
  });

  const handleProductClick = (productId: string) => {
    props.onProductIdChange(productId);
  };

  if (!filterdProducts || filterdProducts.length === 0) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="입력하신 조건에 맞는 상품이 없어요." />} />;
  }

  return (
    <>
      {filterdProducts.map(product => {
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
  );
}
