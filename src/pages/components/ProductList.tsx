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
    if (data && filter) {
      const filteredDateData = data.filter(d => d.availableTerms === filter.term);

      if (filter.monthlyPayment === 0) {
        setFilteredData(filteredDateData);
        setRecommendedProducts(filteredDateData);

        const isValidSelectedProduct =
          selectedProduct && filteredDateData.some(product => product.id === selectedProduct.id);

        if (!isValidSelectedProduct) {
          setSelectedProduct(undefined);
        }
        return;
      }

      const filteredData = filteredDateData.filter(
        product =>
          product.minMonthlyAmount <= filter.monthlyPayment && product.maxMonthlyAmount >= filter.monthlyPayment
      );
      setFilteredData(filteredData);
      setRecommendedProducts(filteredData);

      const isValidSelectedProduct = selectedProduct && filteredData.some(product => product.id === selectedProduct.id);

      if (!isValidSelectedProduct) {
        setSelectedProduct(undefined);
      }
    }
  }, [data, filter, setRecommendedProducts, selectedProduct, setSelectedProduct]);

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
