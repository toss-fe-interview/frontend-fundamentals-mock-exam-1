import type { SavingsProduct } from '../types/savings';
import { Assets, colors, ListRow } from 'tosslib';
import { formatProductSummary } from '../utils/format';

export type ProductsTabProps = {
  isLoading: boolean;
  errorMessage: string | null;
  filteredProducts: SavingsProduct[];
  selectedProductId: string | null;
  onSelectProduct: (productId: string) => void;
};

export const ProductsTab = ({
  isLoading,
  errorMessage,
  filteredProducts,
  selectedProductId,
  onSelectProduct,
}: ProductsTabProps) => {
  return (
    <>
      {isLoading && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="불러오는 중입니다." />} />
      )}

      {!isLoading && errorMessage && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top={errorMessage} />} />
      )}

      {!isLoading && !errorMessage && filteredProducts.length === 0 && (
        <ListRow contents={<ListRow.Texts type="1RowTypeA" top="표시할 상품이 없습니다." />} />
      )}

      {!isLoading &&
        !errorMessage &&
        filteredProducts.map(product => (
          <ListRow
            key={product.id}
            contents={
              <ListRow.Texts
                type="3RowTypeA"
                top={product.name}
                topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                middle={`연 이자율: ${product.annualRate}%`}
                middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                bottom={formatProductSummary(product)}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={
              selectedProductId === product.id ? (
                <Assets.Icon name="icon-check-circle-green" />
              ) : (
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    border: `2px solid ${colors.grey300}`,
                  }}
                />
              )
            }
            onClick={() => {
              onSelectProduct(product.id);
            }}
          />
        ))}
    </>
  );
};
