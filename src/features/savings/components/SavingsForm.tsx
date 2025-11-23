import { SelectBottomSheet, Spacing, TextField } from 'tosslib';

type Props = {
  goalAmount: string;
  monthlyAmount: string;
  termMonths: number;
  onChangeGoalAmount: (value: string) => void;
  onChangeMonthlyAmount: (value: string) => void;
  onChangeTermMonths: (value: number) => void;
};

const formatCurrencyInput = (value: string, maxLength?: number) => {
  const digitsOnly = value.replace(/\D/g, '');
  if (!digitsOnly) {
    return '';
  }

  const sliced = maxLength != null ? digitsOnly.slice(0, maxLength) : digitsOnly;

  const num = Number(sliced);
  if (Number.isNaN(num)) {
    return '';
  }

  return num.toLocaleString('ko-KR');
};

export function SavingsForm({
  goalAmount,
  monthlyAmount,
  termMonths,
  onChangeGoalAmount,
  onChangeMonthlyAmount,
  onChangeTermMonths,
}: Props) {
  return (
    <>
      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={goalAmount}
        onChange={e => {
          const formatted = formatCurrencyInput(e.target.value, 12);
          onChangeGoalAmount(formatted);
        }}
      />

      <Spacing size={16} />

      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount}
        onChange={e => {
          const formatted = formatCurrencyInput(e.target.value, 9);
          onChangeMonthlyAmount(formatted);
        }}
      />

      <Spacing size={16} />

      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={termMonths}
        onChange={value => onChangeTermMonths(value as number)}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}
