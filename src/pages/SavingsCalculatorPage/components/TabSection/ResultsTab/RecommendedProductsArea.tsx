import { Border, ListHeader, Spacing } from 'tosslib';
import { useGetSavingsProducts } from 'pages/SavingsCalculatorPage/apis/useGetSavingsProducts';
import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';
import { useFormContext } from 'react-hook-form';
import { filterProducts } from 'pages/SavingsCalculatorPage/models/filterSavingsProducts';
import { ProductRow } from '../ProductRow';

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
              <ProductRow
                key={product.id}
                product={product}
                checked={props.selectedProductId === product.id}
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
