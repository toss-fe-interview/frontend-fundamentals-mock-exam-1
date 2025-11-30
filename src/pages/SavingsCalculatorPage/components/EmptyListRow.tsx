import { ListRow } from 'tosslib';

interface EmptyListRowProps {
  /** 표시할 메시지 */
  message: string;
}

/**
 * 빈 상태 메시지를 표시하는 ListRow 컴포넌트
 *
 * @example
 * ```tsx
 * <EmptyListRow message="조건에 맞는 상품이 없습니다." />
 * ```
 */
export function EmptyListRow({ message }: EmptyListRowProps) {
  return <ListRow contents={<ListRow.Texts type="1RowTypeA" top={message} />} />;
}
