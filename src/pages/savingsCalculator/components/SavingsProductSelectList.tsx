import { Assets, colors, ListRow } from 'tosslib';
import { SavingsProduct } from '../apis/useSavingsProducts';
import { commaizeNumber } from '../utils/number';

export function SavingsProductsSelectList({
  products,
  selectedId,
  onSelect,
}: {
  products: SavingsProduct[];
  selectedId?: string;
  onSelect?: (product: SavingsProduct) => void;
}) {
  return products.map(product => (
    <SavingsProductsListItem
      key={product.id}
      product={product}
      selected={product.id === selectedId}
      onSelect={onSelect}
    />
  ));
}

function SavingsProductsListItem({
  product,
  selected,
  onSelect,
}: {
  product: SavingsProduct;
  selected: boolean;
  onSelect?: (product: SavingsProduct) => void;
}) {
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
          bottom={`${commaizeNumber(product.minMonthlyAmount)}원 ~ ${commaizeNumber(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={selected && <Assets.Icon name="icon-check-circle-green" />}
      onClick={() => {
        onSelect?.(product);
      }}
    />
  );
}
