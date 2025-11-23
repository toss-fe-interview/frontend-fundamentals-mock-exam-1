import { ListRow, colors } from 'tosslib';
import type { SavingsProduct } from '../../savings-calculator/types';

interface SelectedProductSummaryProps {
  product: SavingsProduct;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(amount) + '원';

export function SelectedProductSummary({ product }: SelectedProductSummaryProps) {
  const top = product.name;
  const middle = `연 이자율: ${product.annualRate}%`;
  const bottom = `${formatCurrency(product.minMonthlyAmount)} ~ ${formatCurrency(product.maxMonthlyAmount)} | ${product.availableTerms}개월`;

  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={top}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={middle}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={bottom}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
    />
  );
}
