import { Spacing, TextField, SelectBottomSheet, colors } from 'tosslib';
import type { UserInput } from '../../savings-calculator/types';

interface SavingsInputSectionProps {
  value: UserInput;
  onChange: (next: UserInput) => void;
  errors?: {
    targetAmount?: string;
    monthlyAmount?: string;
    termMonths?: string;
  };
}

const toNumberOrNull = (raw: unknown): number | null => {
  const str = typeof raw === 'string' ? raw : ((raw as any)?.target?.value ?? (raw as any)?.value ?? '');
  const trimmed = String(str).replace(/,/g, '').trim();
  if (trimmed === '') {
    return null;
  }
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
};

export function SavingsInputSection(props: SavingsInputSectionProps) {
  const { value, onChange, errors } = props;

  const formatNumberWithComma = (n: number | null): string => {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      return '';
    }
    return new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 }).format(n);
  };

  const handleChangeTargetAmount = (raw: unknown) => {
    const nextValue: UserInput = {
      ...value,
      targetAmount: toNumberOrNull(raw),
    };
    onChange(nextValue);
  };

  const handleChangeMonthlyAmount = (raw: unknown) => {
    const nextValue: UserInput = {
      ...value,
      monthlyAmount: toNumberOrNull(raw),
    };
    onChange(nextValue);
  };

  const handleChangeTermMonths = (next: number) => {
    const nextValue: UserInput = {
      ...value,
      termMonths: typeof next === 'number' && Number.isFinite(next) ? next : null,
    };
    onChange(nextValue);
  };

  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={formatNumberWithComma(value.targetAmount)}
        onChange={handleChangeTargetAmount}
      />
      {errors?.targetAmount ? (
        <div style={{ color: colors.red600, fontSize: 12, marginTop: 4 }}>{errors.targetAmount}</div>
      ) : null}

      <Spacing size={16} />

      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={formatNumberWithComma(value.monthlyAmount)}
        onChange={handleChangeMonthlyAmount}
      />
      {errors?.monthlyAmount ? (
        <div style={{ color: colors.red600, fontSize: 12, marginTop: 4 }}>{errors.monthlyAmount}</div>
      ) : null}

      <Spacing size={16} />

      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={(value.termMonths ?? 12) as number}
        onChange={handleChangeTermMonths}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={8} />
      <div style={{ color: colors.grey600, fontSize: 13, padding: '16px 20px' }}>
        기본 12개월 기준으로 적금 상품을 보여드려요. 다른 기간을 원하시면 저축 기간을 변경해 주세요.
      </div>
    </>
  );
}
