import { TextField, SelectBottomSheet, Spacing } from 'tosslib';
import { formatNumber, parseNumber } from '../../utils/formatters';
import type { SavingsInput, SavingsTerm } from '../../api/types';

interface SavingsFormProps {
  input: SavingsInput;
  onTargetAmountChange: (amount: number) => void;
  onMonthlyAmountChange: (amount: number) => void;
  onTermChange: (term: SavingsTerm) => void;
}

export function SavingsForm({
  input,
  onTargetAmountChange,
  onMonthlyAmountChange,
  onTermChange,
}: SavingsFormProps) {
  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={input.targetAmount > 0 ? formatNumber(input.targetAmount) : ''}
        onChange={e => onTargetAmountChange(parseNumber(e.target.value))}
      />
      <Spacing size={16} />

      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={input.monthlyAmount > 0 ? formatNumber(input.monthlyAmount) : ''}
        onChange={e => onMonthlyAmountChange(parseNumber(e.target.value))}
      />
      <Spacing size={16} />

      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={input.term}
        onChange={value => onTermChange(value as SavingsTerm)}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={18}>18개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}
