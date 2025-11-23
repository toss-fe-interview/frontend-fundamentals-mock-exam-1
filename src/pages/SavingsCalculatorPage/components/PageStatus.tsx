import { ListRow, NavigationBar, Spacing } from 'tosslib';
import { MESSAGES, PAGE_TITLE } from '../constants';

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
      <NavigationBar title={PAGE_TITLE} />
      <Spacing size={16} />
      <ListRow contents={<ListRow.Texts type="1RowTypeA" top={isLoading ? MESSAGES.loading : error!.message} />} />
    </>
  );
}
