import type { ComponentProps } from 'react';
import { Assets, ListRow } from 'tosslib';

type ListRowTextsProps = ComponentProps<typeof ListRow.Texts>;

export function SavingsCardComponent({
  listRowTextsProps,
  onClick,
}: {
  listRowTextsProps: ListRowTextsProps;
  onClick: () => void;
}) {
  return (
    <>
      <ListRow
        contents={<ListRow.Texts {...listRowTextsProps} />}
        right={<Assets.Icon name="icon-check-circle-green" />}
        onClick={onClick}
      />
    </>
  );
}
