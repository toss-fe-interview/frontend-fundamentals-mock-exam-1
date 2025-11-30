import { ListRow, NavigationBar, Spacing } from 'tosslib';

interface PageStatusProps {
  isLoading: boolean;
  error: Error | null;
}

/**
 * 페이지 로딩 및 에러 상태를 표시하는 컴포넌트
 */
export function PageStatus({ isLoading, error }: PageStatusProps) {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      <ListRow contents={<ListRow.Texts type="1RowTypeA" top={isLoading ? '로딩 중...' : error!.message} />} />
    </>
  );
}
