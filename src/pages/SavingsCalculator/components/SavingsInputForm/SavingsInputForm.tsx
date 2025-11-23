import { Spacing, SelectBottomSheet } from 'tosslib';
import { LabeledTextField } from 'components';
import { EMPTY_STRING } from 'constants/string';
import { SAVINGS_PERIOD_OPTIONS } from '../../constants';
import { formatNumber, parseNumber } from '../../utils/numberFormat';
import { useSavingsCalculatorContext } from '../../contexts/SavingsCalculatorContext';

export default function SavingsInputForm() {
  const { targetAmount, setTargetAmount, monthlyDeposit, setMonthlyDeposit, savingsPeriod, setSavingsPeriod } =
    useSavingsCalculatorContext();

  const handleTargetAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = parseNumber(e.target.value);
    setTargetAmount(numValue);
  };

  const handleMonthlyDepositChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = parseNumber(e.target.value);
    setMonthlyDeposit(numValue);
  };

  return (
    <>
      <LabeledTextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={targetAmount === 0 ? EMPTY_STRING : formatNumber(targetAmount)}
        onChange={handleTargetAmountChange}
      />

      <Spacing size={16} />

      <LabeledTextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyDeposit === 0 ? EMPTY_STRING : formatNumber(monthlyDeposit)}
        onChange={handleMonthlyDepositChange}
      />

      <Spacing size={16} />

      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={savingsPeriod}
        onChange={setSavingsPeriod}
      >
        {SAVINGS_PERIOD_OPTIONS.map(option => {
          return (
            <SelectBottomSheet.Option key={option.value} value={option.value}>
              {option.label}
            </SelectBottomSheet.Option>
          );
        })}
      </SelectBottomSheet>
    </>
  );
}
