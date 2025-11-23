import SavingsInputForm from '@/features/savings-product-input/ui/SavingsInputForm';
import SavingsCalculatorTabs from '@/widgets/savings-calculator-tabs/ui/SavingsCalculatorTabs';
import { Border, NavigationBar, Spacing } from 'tosslib';

export function SavingsCalculatorPage() {
  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <SavingsInputForm />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <SavingsCalculatorTabs />
    </>
  );
}
