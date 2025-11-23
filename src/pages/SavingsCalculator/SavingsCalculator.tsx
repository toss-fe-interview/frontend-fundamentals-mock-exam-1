import { Border, NavigationBar, Spacing } from 'tosslib';
import { SavingsInputForm, TabController, ProductsTabContent, ResultsTabContent } from './components';
import { SavingsCalculatorProvider, useSavingsCalculatorContext } from './contexts/SavingsCalculatorContext';
import { TAB_TYPE } from './constants';

function SavingsCalculatorContent() {
  const { selectedTab } = useSavingsCalculatorContext();

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      {/* NOTE: 저축 정보 입력 폼*/}
      <SavingsInputForm />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      {/* NOTE: 탭 컨트롤러 */}
      <TabController />

      {/* NOTE: 적금 상품 탭 */}
      {selectedTab === TAB_TYPE.PRODUCTS && <ProductsTabContent />}

      {/* NOTE: 계산 결과 탭 */}
      {selectedTab === TAB_TYPE.RESULTS && <ResultsTabContent />}

      <Spacing size={40} />
    </>
  );
}

export default function SavingsCalculator() {
  return (
    <SavingsCalculatorProvider>
      <SavingsCalculatorContent />
    </SavingsCalculatorProvider>
  );
}
