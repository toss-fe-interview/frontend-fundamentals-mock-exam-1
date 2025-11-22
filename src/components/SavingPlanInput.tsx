import { SelectBottomSheet, Spacing, TextField } from 'tosslib';

interface SavingsInputProps {
  goalAmount: number;
  monthlyAmount: number;
  term: number;
  onGoalAmountChange: (value: number) => void;
  onMonthlyAmountChange: (value: number) => void;
  onTermChange: (value: number) => void;
}

export function SavingPlanInput({
  goalAmount,
  monthlyAmount,
  term,
  onGoalAmountChange,
  onMonthlyAmountChange,
  onTermChange,
}: SavingsInputProps) {
  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={goalAmount.toLocaleString('ko-KR')}
        onChange={e => onGoalAmountChange(Number(e.target.value.replace(/[^0-9]/g, '')))}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount.toLocaleString('ko-KR')}
        onChange={e => onMonthlyAmountChange(Number(e.target.value.replace(/[^0-9]/g, '')))}
      />
      <Spacing size={16} />
      <SelectBottomSheet label="저축 기간" title="저축 기간을 선택해주세요" value={term} onChange={onTermChange}>
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={18}>18개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}
