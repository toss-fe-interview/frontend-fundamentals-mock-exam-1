import { useMemo } from 'react';
import { colors, ListRow } from 'tosslib';
import { formatCurrency } from '../utils/formatter';

interface CalculationResultRowProps {
  label: string;
  value: number;
}

/**
 * 계산 결과 행 컴포넌트
 * 계산 결과를 표시하는 공통 컴포넌트입니다.
 */
export function CalculationResultRow({ label, value }: CalculationResultRowProps) {
  const formattedValue = useMemo(() => formatCurrency(value), [value]);
  const rowId = useMemo(() => `calculation-${label.replace(/\s+/g, '-').toLowerCase()}`, [label]);

  return (
    <div role="row" aria-label={`${label}: ${formattedValue}`} id={rowId}>
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top={label}
            topProps={{ color: colors.grey600 }}
            bottom={formattedValue}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
    </div>
  );
}
