import useGetData from 'pages/hooks/useGetData';
import { Filter, SavingsProduct } from 'pages/types';
import formatPrice from 'pages/utils/formatPrice';
import { useEffect, useState } from 'react';
import { Assets, colors, ListRow } from 'tosslib';

type ProductListProps = {
  filter: Filter;
  selectedProductId: string | undefined;
  setSelectedProductId: (productId: string) => void;
};
const ProductList = ({ filter, selectedProductId, setSelectedProductId }: ProductListProps) => {
  const data = useGetData<SavingsProduct[]>('/api/savings-products');
  const [filteredData, setFilteredData] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    if (data && filter) {
      const filteredDateData = data.filter(d => d.availableTerms === filter.term);

      if (filter.monthlyPayment === 0) {
        setFilteredData(filteredDateData);
        return;
      }

      const filtered = filteredDateData.filter(
        product =>
          product.minMonthlyAmount <= filter.monthlyPayment && product.maxMonthlyAmount >= filter.monthlyPayment
      );
      setFilteredData(filtered);
    }
  }, [data, filter]);

  useEffect(() => {
    if (data && !selectedProductId) {
      setSelectedProductId(data[0].id);
    }
  }, [data, selectedProductId, setSelectedProductId]);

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
          right={selectedProductId === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
          onClick={() => setSelectedProductId(product.id)}
        />
      ))}
    </>
  );
};

export default ProductList;
