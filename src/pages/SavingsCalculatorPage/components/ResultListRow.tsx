import { colors, ListRow } from 'tosslib';

/**
 * 계산 결과 항목 표시 스타일
 */
const RESULT_LIST_ROW_STYLE = {
  label: { color: colors.grey600 },
  value: { fontWeight: 'bold', color: colors.blue600 },
} as const;

interface ResultListRowProps {
  label: string;
  value: string;
}

/**
 * 계산 결과 항목을 표시하는 ListRow 확장 컴포넌트
 * 레이블-값 쌍을 일관된 스타일로 표시
 *
 * @example
 * ```tsx
 * <ResultListRow label="예상 수익 금액" value="1,000,000원" />
 * ```
 */
export function ResultListRow({ label, value }: ResultListRowProps) {
  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="2RowTypeA"
          top={label}
          topProps={RESULT_LIST_ROW_STYLE.label}
          bottom={value}
          bottomProps={RESULT_LIST_ROW_STYLE.value}
        />
      }
    />
  );
}
