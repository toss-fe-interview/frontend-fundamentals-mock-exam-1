import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import type { SavingsGoal } from '../types/domain';

interface SavingsGoalFormProps {
  goal: Partial<SavingsGoal>;
  onGoalChange: (goal: Partial<SavingsGoal>) => void;
}

/**
 * 저축 목표를 입력받는 폼 컴포넌트
 *
 * @param goal - 현재 저축 목표
 * @param onGoalChange - 목표 변경 시 호출될 콜백
 */
export function SavingsGoalForm({ goal, onGoalChange }: SavingsGoalFormProps) {
  const handleTargetAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/,/g, '');
    const numberValue = value === '' ? 0 : parseInt(value, 10);

    if (!isNaN(numberValue)) {
      onGoalChange({ ...goal, targetAmount: numberValue });
    }
  };

  const handleMonthlyAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/,/g, '');
    const numberValue = value === '' ? 0 : parseInt(value, 10);

    if (!isNaN(numberValue)) {
      onGoalChange({ ...goal, monthlyAmount: numberValue });
    }
  };

  const handlePeriodChange = (value: number) => {
    onGoalChange({ ...goal, savingPeriod: value });
  };

  const formatInputValue = (value: number | undefined): string => {
    if (value === undefined || value === 0) {
      return '';
    }
    return value.toLocaleString('ko-KR');
  };

  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={formatInputValue(goal.targetAmount)}
        onChange={handleTargetAmountChange}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={formatInputValue(goal.monthlyAmount)}
        onChange={handleMonthlyAmountChange}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={goal.savingPeriod ?? 12}
        onChange={handlePeriodChange}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}
