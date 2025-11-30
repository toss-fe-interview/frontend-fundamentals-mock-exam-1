import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { SavingsCalculator } from './components/SavingsCalculator';

/**
 * 적금 계산기 페이지
 * Suspense/ErrorBoundary로 SavingsCalculator를 감싸는 래퍼
 */
export function SavingsCalculatorPage() {
  return (
    <Suspense fallback={<SavingsCalculator.Skeleton />}>
      <ErrorBoundary FallbackComponent={SavingsCalculator.Error}>
        <SavingsCalculator />
      </ErrorBoundary>
    </Suspense>
  );
}
