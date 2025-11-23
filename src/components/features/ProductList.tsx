import { Assets, colors, ListRow } from 'tosslib';
import { Product } from 'types/product';

interface ProductListProps {
  products: Product[] | undefined;
  selectedProduct?: Product;
  onSelectProduct: (product: Product) => void;
}

export function ProductList({ products, selectedProduct, onSelectProduct }: ProductListProps) {
  return products?.map((product, i) => (
    <ListRow
      key={i}
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={product.name}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={`연 이자율: ${product.annualRate}%`}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={`${product.minMonthlyAmount.toLocaleString('ko-KR')}원 ~ ${product.maxMonthlyAmount.toLocaleString('ko-KR')}원 | ${product.availableTerms}개월`}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={product.id === selectedProduct?.id && <Assets.Icon name="icon-check-circle-green" />}
      onClick={() => onSelectProduct(product)}
    />
  ));
}
