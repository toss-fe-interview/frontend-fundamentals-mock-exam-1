import { ListRow } from 'tosslib';
import { useGetSavingsProducts } from 'pages/SavingsCalculatorPage/apis/useGetSavingsProducts';
import { FormValues } from 'pages/SavingsCalculatorPage/types/Form';
import { useFormContext } from 'react-hook-form';
import { filterProducts } from 'pages/SavingsCalculatorPage/models/filterSavingsProducts';
import { ProductRow } from '../ProductRow';

interface ProductsTabProps {
  selectedProductId: string | null;
  onProductIdChange: (productId: string) => void;
}

export function ProductsTab(props: ProductsTabProps) {
  const { watch } = useFormContext<FormValues>();
  const monthlyAmount = watch('monthlyAmount');
  const savingTerms = watch('savingTerms');

  const { data } = useGetSavingsProducts();

  const sortedProducts = data ? [...data].sort((a, b) => b.annualRate - a.annualRate) : undefined;

  const filteredProducts = filterProducts({ products: sortedProducts || [], monthlyAmount, savingTerms });

  const handleProductClick = (productId: string) => {
    props.onProductIdChange(productId);
  };

  if (filteredProducts.length === 0) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="입력하신 조건에 맞는 상품을 찾지 못했어요." />} />;
  }

  return (
    <>
      {filteredProducts.map(product => {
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
  );
}
