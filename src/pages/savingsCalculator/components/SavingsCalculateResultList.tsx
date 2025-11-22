import { colors, ListRow } from 'tosslib';
import { commaizeNumber, roundNumber } from '../utils/number';

interface SavingsCalculateResult {
  title: string;
  value: number;
}

export function SavingsCalculateResultList({ resultList }: { resultList: SavingsCalculateResult[] }) {
  return resultList.map(result => <SavingsCalculateResultListItem key={result.title} result={result} />);
}

function SavingsCalculateResultListItem({ result }: { result: SavingsCalculateResult }) {
  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="2RowTypeA"
          top={result.title}
          topProps={{ color: colors.grey600 }}
          bottom={`${commaizeNumber(roundNumber(result.value, 1000))}원`}
          bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
        />
      }
    />
  );
}
