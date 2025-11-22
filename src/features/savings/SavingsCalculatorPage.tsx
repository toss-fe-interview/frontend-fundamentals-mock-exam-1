import { Suspense } from 'react';
import { Border, NavigationBar, Spacing } from 'tosslib';
import { useSavingsCalculator } from './hooks/useSavingsCalculator';
import { SAVINGS_CONSTANTS } from './utils/constants';
import { SavingsForm } from './components/SavingsForm';
import { SavingsTab } from './components/SavingsTab';
import { ProductList } from './components/ProductList';
import { CalculationResult } from './components/CalculationResult';
import { SavingsProvider } from './contexts/SavingsContext';
import { pageContainerStyle, stickyFormStyle } from './SavingsCalculatorPage.styles';

function SavingsCalculatorContent() {
  const { formState, filteredProducts, activeTab, setActiveTab, selectedProduct, handleProductSelect } =
    useSavingsCalculator();

  return (
    <SavingsProvider selectedProduct={selectedProduct} onProductSelect={handleProductSelect}>
      <div css={pageContainerStyle}>
        {/* NavigationBar - 일반 스크롤 (위로 올라감) */}
        <NavigationBar title="적금 계산기" />

        {/* 폼 영역 - 상단 고정 */}
        <div css={stickyFormStyle}>
          <SavingsForm
            targetAmount={formState.targetAmount}
            monthlyAmount={formState.monthlyAmount}
            selectedPeriod={formState.selectedPeriod}
            onTargetAmountChange={formState.setTargetAmount}
            onMonthlyAmountChange={formState.setMonthlyAmount}
            onPeriodChange={formState.setSelectedPeriod}
          />

          <Spacing size={SAVINGS_CONSTANTS.SPACING.LARGE} />
          <Border height={SAVINGS_CONSTANTS.SPACING.MEDIUM} />
          <Spacing size={SAVINGS_CONSTANTS.SPACING.SMALL} />

          <SavingsTab activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* 리스트 영역 - 일반 스크롤 */}
        {activeTab === 'products' ? (
          <div role="tabpanel" id="products-panel" aria-labelledby="products-tab" tabIndex={0}>
            <ProductList filteredProducts={filteredProducts} />
          </div>
        ) : (
          <div role="tabpanel" id="results-panel" aria-labelledby="results-tab" tabIndex={0}>
            <CalculationResult
              targetAmount={formState.targetAmount}
              monthlyAmount={formState.monthlyAmount}
              selectedPeriod={formState.selectedPeriod}
              filteredProducts={filteredProducts}
            />
          </div>
        )}
      </div>
    </SavingsProvider>
  );
}

/**
 * 적금 계산기 메인 페이지
 * Container 역할: 로직과 상태 관리 담당
 */
export function SavingsCalculatorPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SavingsCalculatorContent />
    </Suspense>
  );
}

/**
 * 페이지 로딩 스켈레톤 컴포넌트
 * 데이터 로딩 중 표시되는 UI입니다.
 */
function PageSkeleton() {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <div
        css={{ padding: '16px', textAlign: 'center', color: '#666' }}
        role="status"
        aria-live="polite"
        aria-label="적금 상품 목록을 불러오는 중입니다"
      >
        로딩 중...
      </div>
    </>
  );
}
