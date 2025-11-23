import type { ComponentProps } from 'react';
import { Assets, ListRow } from 'tosslib';

type ListRowTextsProps = ComponentProps<typeof ListRow.Texts>;

export function SavingsCardComponent({
  listRowTextsProps,
  onClick,
  isSelected = false,
}: {
  listRowTextsProps: ListRowTextsProps;
  onClick: () => void;
  isSelected?: boolean;
}) {
  return (
    <>
      <ListRow
        contents={<ListRow.Texts {...listRowTextsProps} />}
        right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
        onClick={onClick}
      />
    </>
  );
}
