import { SavingsProduct } from 'models';
import { Assets, colors, ListRow } from 'tosslib';

interface Props extends SavingsProduct {
  isSelected: boolean;
  onClick: () => void;
}
const SavingsProductItem = ({
  id,
  name,
  annualRate,
  minMonthlyAmount,
  maxMonthlyAmount,
  availableTerms,
  isSelected,
  onClick,
}: Props) => {
  return (
    <ListRow
      contents={
        <>
          <ListRow.Texts
            type="3RowTypeA"
            top={name}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={`연 이자율: ${annualRate}%`}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={`${minMonthlyAmount.toLocaleString()}원 ~ ${maxMonthlyAmount.toLocaleString()}원 | ${availableTerms}개월`}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
          <Assets.Icon
            name="icon-check-circle-mono"
            color={colors.green100}
            shape={{ width: 24, height: 24 }}
            hidden={!isSelected}
          />
        </>
      }
      onClick={onClick}
    />
  );
};

export default SavingsProductItem;
