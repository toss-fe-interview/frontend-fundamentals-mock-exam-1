import useGetData from 'pages/hooks/useGetData';
import { Filter, SavingsProduct } from 'pages/types';
import formatPrice from 'pages/utils/formatPrice';
import { useEffect, useState } from 'react';
import { Assets, colors, ListRow } from 'tosslib';

type ProductListProps = {
  filter: Filter;
  selectedProduct: SavingsProduct | undefined;
  setSelectedProduct: (product: SavingsProduct | undefined) => void;
  setRecommendedProducts: (products: SavingsProduct[]) => void;
};
const ProductList = ({ filter, selectedProduct, setSelectedProduct, setRecommendedProducts }: ProductListProps) => {
  const data = useGetData<SavingsProduct[]>('/api/savings-products');
  const [filteredData, setFilteredData] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    if (!data || !filter) {
      return;
    }

    const filteredByTerm = data.filter(product => product.availableTerms === filter.term);

    const filteredByPayment =
      filter.monthlyPayment === 0
        ? filteredByTerm
        : filteredByTerm.filter(
            product =>
              product.minMonthlyAmount <= filter.monthlyPayment && product.maxMonthlyAmount >= filter.monthlyPayment
          );

    setFilteredData(filteredByPayment);
    setRecommendedProducts(filteredByPayment);

    const isValidSelectedProduct =
      selectedProduct && filteredByPayment.some(product => product.id === selectedProduct.id);

    if (!isValidSelectedProduct) {
      setSelectedProduct(undefined);
    }
  }, [data, filter, selectedProduct, setRecommendedProducts, setSelectedProduct]);

  if (!filteredData.length) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="해당 조건에 맞는 상품이 없습니다." />} />;
  }

  return (
    <>
      {filteredData?.map(product => (
        <ListRow
          key={product.id}
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={product.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${product.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={`${formatPrice(product.minMonthlyAmount)}원 ~ ${formatPrice(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={selectedProduct?.id === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
          onClick={() => setSelectedProduct(product)}
        />
      ))}
    </>
  );
};

export default ProductList;
