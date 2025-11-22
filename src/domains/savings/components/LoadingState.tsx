import { ListRow, NavigationBar, Spacing } from 'tosslib';

export function LoadingState() {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      <ListRow contents={<ListRow.Texts type="1RowTypeA" top="로딩 중..." />} />
    </>
  );
}
