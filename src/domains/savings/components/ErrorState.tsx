import { ListRow, NavigationBar, Spacing } from 'tosslib';

interface ErrorStateProps {
  error?: Error;
  resetErrorBoundary?: () => void;
}

export function ErrorState({ error, resetErrorBoundary }: ErrorStateProps) {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      <ListRow
        contents={<ListRow.Texts type="1RowTypeA" top={error?.message || '오류가 발생했습니다.'} />}
        onClick={resetErrorBoundary}
      />
    </>
  );
}
