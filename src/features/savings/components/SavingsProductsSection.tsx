import { Assets, ListRow, Spacing, colors } from 'tosslib';
import { useSavingsProducts } from '../hooks/useSavingsProducts';
import type { SavingsProduct } from '../types';

type Props = {
  monthlyAmount: number | null;
  termMonths: number;
  selectedProductId: string | null;
  onSelectProduct: (product: SavingsProduct) => void;
};

export function SavingsProductsSection({ monthlyAmount, termMonths, selectedProductId, onSelectProduct }: Props) {
  const { products, loading, error } = useSavingsProducts();

  const filteredProducts: SavingsProduct[] =
    monthlyAmount == null
      ? products
      : products.filter(product => {
          const inAmountRange = monthlyAmount >= product.minMonthlyAmount && monthlyAmount <= product.maxMonthlyAmount;
          const termMatches = product.availableTerms === termMonths;
          return inAmountRange && termMatches;
        });

  return (
    <>
      <Spacing size={8} />

      {loading && <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 불러오는 중입니다..." />} />}

      {error && <ListRow contents={<ListRow.Texts type="1RowTypeA" top={error} />} />}

      {!loading &&
        !error &&
        filteredProducts.map(product => {
          const selected = product.id === selectedProductId; // ✅ 선택 여부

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
              right={selected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
              onClick={() => onSelectProduct(product)}
            />
          );
        })}
    </>
  );
}
