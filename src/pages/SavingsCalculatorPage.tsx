import SavingsInputForm from '@/features/savings-product-input/ui/SavingsInputForm';
import SavingsCalculatorTabs from '@/widgets/savings-calculator-tabs/ui/SavingsCalculatorTabs';
import { Border, NavigationBar, Spacing } from 'tosslib';

export function SavingsCalculatorPage() {
  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      {/** 목표 금액, 월 납입앱, 저축 기간 입력 폼 */}
      <SavingsInputForm />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      {/** 적금 상품 리스트, 계산 결과 제공 탭 */}
      <SavingsCalculatorTabs />
    </>
  );
}
