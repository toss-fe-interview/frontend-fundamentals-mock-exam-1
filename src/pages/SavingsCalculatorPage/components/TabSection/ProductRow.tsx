import { SavingsProduct } from 'pages/SavingsCalculatorPage/types/SavingsProduct';
import { Assets, colors, ListRow } from 'tosslib';

export function ProductRow(props: { product: SavingsProduct; checked?: boolean; onClick?: () => void }) {
  const { name, annualRate, minMonthlyAmount, maxMonthlyAmount, availableTerms } = props.product;

  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={name}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={`연 이자율: ${annualRate}%`}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={`${minMonthlyAmount.toLocaleString()}원 ~ ${maxMonthlyAmount.toLocaleString()}원 | ${availableTerms}개월`}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={props.checked ? <Assets.Icon name="icon-check-circle-green" /> : null}
      onClick={props.onClick}
    />
  );
}
