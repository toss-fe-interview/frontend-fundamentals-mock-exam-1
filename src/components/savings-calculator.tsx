import { NavigationBar, SelectBottomSheet, Spacing, TextField } from 'tosslib';

interface Props {
  targetAmount: number;
  monthlyPayment: number;
  term: number;
  onTargetAmount: (value: string) => void;
  onMonthlyPayment: (value: string) => void;
  onTerm: (value: number) => void;
}

const SavingsCalculator = ({ targetAmount, monthlyPayment, term, onTargetAmount, onMonthlyPayment, onTerm }: Props) => {
  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount.toLocaleString()}
        onChange={e => onTargetAmount(e.target.value)}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyPayment.toLocaleString()}
        onChange={e => onMonthlyPayment(e.target.value)}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term}
        onChange={value => onTerm(value)}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
};

export default SavingsCalculator;
