import { SelectBottomSheet, Spacing, TextField } from 'tosslib';
import { SAVINGS_CONSTANTS } from '../utils/constants';
import { srOnlyStyle } from '../SavingsCalculatorPage.styles';
import type { SavingsPeriod } from '../types/savings';

interface SavingsFormProps {
  targetAmount: number;
  monthlyAmount: number;
  selectedPeriod: SavingsPeriod;
  onTargetAmountChange: (amount: number) => void;
  onMonthlyAmountChange: (amount: number) => void;
  onPeriodChange: (period: SavingsPeriod) => void;
}

/**
 * 입력값에서 숫자만 추출하는 함수
 */
function extractNumericValue(value: string): number {
  // 숫자가 아닌 문자를 모두 제거
  const numericString = value.replace(/[^0-9]/g, '');
  return numericString === '' ? 0 : Number(numericString);
}

/**
 * 숫자 입력 핸들러를 생성하는 함수
 */
function createNumericChangeHandler(onChange: (value: number) => void) {
  return (e: React.ChangeEvent<HTMLInputElement>) => {
    const numericValue = extractNumericValue(e.target.value);
    onChange(numericValue);
  };
}

/**
 * 값이 유효한 SavingsPeriod인지 확인하는 타입 가드
 */
function isValidSavingsPeriod(value: unknown): value is SavingsPeriod {
  return typeof value === 'number' && SAVINGS_CONSTANTS.PERIODS.some(period => period.value === value);
}

/**
 * 적금 입력 폼 컴포넌트
 * 목표 금액, 월 납입액, 저축 기간을 입력받습니다.
 */
export function SavingsForm({
  targetAmount,
  monthlyAmount,
  selectedPeriod,
  onTargetAmountChange,
  onMonthlyAmountChange,
  onPeriodChange,
}: SavingsFormProps) {
  const handleTargetAmountChange = createNumericChangeHandler(onTargetAmountChange);
  const handleMonthlyAmountChange = createNumericChangeHandler(onMonthlyAmountChange);

  return (
    <form aria-label="적금 계산 입력 폼" noValidate>
      <Spacing size={SAVINGS_CONSTANTS.SPACING.MEDIUM} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix={SAVINGS_CONSTANTS.CURRENCY.SYMBOL}
        value={targetAmount.toString()}
        onChange={handleTargetAmountChange}
        aria-describedby="target-amount-description"
        aria-required="true"
      />
      <div id="target-amount-description" css={srOnlyStyle}>
        달성하고자 하는 목표 금액을 입력하세요
      </div>
      <Spacing size={SAVINGS_CONSTANTS.SPACING.MEDIUM} />

      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix={SAVINGS_CONSTANTS.CURRENCY.SYMBOL}
        value={monthlyAmount.toString()}
        onChange={handleMonthlyAmountChange}
        aria-describedby="monthly-amount-description"
        aria-required="true"
      />
      <div id="monthly-amount-description" css={srOnlyStyle}>
        매월 납입하고자 하는 금액을 입력하세요
      </div>
      <Spacing size={SAVINGS_CONSTANTS.SPACING.MEDIUM} />

      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={selectedPeriod}
        onChange={value => {
          if (isValidSavingsPeriod(value)) {
            onPeriodChange(value);
          }
        }}
        aria-describedby="period-description"
        aria-required="true"
      >
        {SAVINGS_CONSTANTS.PERIODS.map(period => (
          <SelectBottomSheet.Option key={period.value} value={period.value}>
            {period.label}
          </SelectBottomSheet.Option>
        ))}
      </SelectBottomSheet>
      <div id="period-description" css={srOnlyStyle}>
        적금을 저축할 기간을 선택하세요
      </div>
    </form>
  );
}
