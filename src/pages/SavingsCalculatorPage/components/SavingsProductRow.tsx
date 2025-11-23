import { Assets, colors, ListRow } from 'tosslib';
import type { SavingsProduct } from '../types/savings';

interface SavingsProductRowProps {
  product: SavingsProduct;
  isSelected: boolean;
  onSelect: (product: SavingsProduct) => void;
}

export function SavingsProductRow({ product, isSelected, onSelect }: SavingsProductRowProps) {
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
      right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
      onClick={() => onSelect(product)}
    />
  );
}
