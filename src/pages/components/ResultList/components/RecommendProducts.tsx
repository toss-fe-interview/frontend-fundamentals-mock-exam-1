import { SavingsProduct } from 'pages/types';
import { useEffect, useState } from 'react';
import { Assets, colors, ListRow } from 'tosslib';
import formatPrice from 'pages/utils/formatPrice';
import sortProductsByHighestRate from 'pages/utils/sortProductsByHighestRate';

type RecommendProductsProps = {
  selectedProduct: SavingsProduct | undefined;
  recommendedProducts: SavingsProduct[];
};

const RecommendProducts = ({ selectedProduct, recommendedProducts }: RecommendProductsProps) => {
  const [filteredRecommendedProducts, setFilteredRecommendedProducts] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    if (recommendedProducts) {
      const sortedRecommendedProducts = sortProductsByHighestRate(recommendedProducts);
      setFilteredRecommendedProducts(sortedRecommendedProducts);
    }
  }, [recommendedProducts]);

  return (
    <>
      {filteredRecommendedProducts.map(product => (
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
          onClick={() => {}}
        />
      ))}
    </>
  );
};

export default RecommendProducts;
