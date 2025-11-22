import { Border, NavigationBar, SelectBottomSheet, Spacing, Tab, TextField } from 'tosslib';

export type SavingsCalculatorHeaderProps = {
  goalAmount: number | null;
  monthlyAmount: number | null;
  term: number;
  activeTab: 'products' | 'results';
  onChangeGoalAmount: (value: number | null) => void;
  onChangeMonthlyAmount: (value: number | null) => void;
  onChangeTerm: (value: number) => void;
  onChangeTab: (tab: 'products' | 'results') => void;
};

export const SavingsCalculatorHeader = ({
  goalAmount,
  monthlyAmount,
  term,
  activeTab,
  onChangeGoalAmount,
  onChangeMonthlyAmount,
  onChangeTerm,
  onChangeTab,
}: SavingsCalculatorHeaderProps) => {
  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={goalAmount != null ? goalAmount.toLocaleString('ko-KR') : ''}
        onChange={event => {
          const value = event.target.value;
          const numeric = Number(value.replace(/[^0-9]/g, ''));
          onChangeGoalAmount(Number.isNaN(numeric) ? null : numeric);
        }}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={monthlyAmount != null ? monthlyAmount.toLocaleString('ko-KR') : ''}
        onChange={event => {
          const value = event.target.value;
          const numeric = Number(value.replace(/[^0-9]/g, ''));
          onChangeMonthlyAmount(Number.isNaN(numeric) ? null : numeric);
        }}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term ?? 12}
        onChange={value => {
          onChangeTerm(value);
        }}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => onChangeTab(value as 'products' | 'results')}>
        <Tab.Item value="products" selected={activeTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={activeTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>
    </>
  );
};
