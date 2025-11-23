import { SavingsProduct } from 'models';
import { Assets, colors, ListHeader, ListRow, Spacing } from 'tosslib';

interface Props {
  products: SavingsProduct[];
  selectedProductId: string;
}

const RecomendSavingsProducts = ({ products, selectedProductId }: Props) => {
  const filteredProducts = [products[0], products[1]];
  return (
    <>
      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {filteredProducts.map(product => (
        <ListRow
          key={product.id}
          contents={
            <>
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                middle={`연 이자율: ${product.annualRate}%`}
                middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                bottom={`${product.minMonthlyAmount.toLocaleString()}원 ~ ${product.maxMonthlyAmount.toLocaleString()}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
              <Assets.Icon
                name="icon-check-circle-mono"
                color={colors.green100}
                shape={{ width: 24, height: 24 }}
                hidden={selectedProductId === product.id}
              />
            </>
          }
        />
      ))}
    </>
  );
};

export default RecomendSavingsProducts;
