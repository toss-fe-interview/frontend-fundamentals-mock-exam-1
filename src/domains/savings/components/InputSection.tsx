import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { AVAILABLE_TERMS } from '../constants';

interface InputSectionProps {
  targetAmount: string;
  monthlyAmount: string;
  savingsPeriod: number;
  onTargetAmountChange: (value: string) => void;
  onMonthlyAmountChange: (value: string) => void;
  onSavingsPeriodChange: (value: number) => void;
}

export function InputSection({
  targetAmount,
  monthlyAmount,
  savingsPeriod,
  onTargetAmountChange,
  onMonthlyAmountChange,
  onSavingsPeriodChange,
}: InputSectionProps) {
  return (
    <>
      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount}
        onChange={e => onTargetAmountChange(e.target.value)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount}
        onChange={e => onMonthlyAmountChange(e.target.value)}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={savingsPeriod}
        onChange={value => onSavingsPeriodChange(value as number)}
      >
        {AVAILABLE_TERMS.map(term => (
          <SelectBottomSheet.Option key={term} value={term}>
            {term}개월
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>
    </>
  );
}
