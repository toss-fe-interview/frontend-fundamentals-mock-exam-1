import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { ErrorState } from '../domains/savings/components/ErrorState';
import { LoadingState } from '../domains/savings/components/LoadingState';
import { SavingsCalculatorPage } from './SavingsCalculatorPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ErrorBoundary FallbackComponent={ErrorState}>
        <Suspense fallback={<LoadingState />}>
          <SavingsCalculatorPage />
        </Suspense>
      </ErrorBoundary>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/" replace={true} />,
  },
]);

export function Routes() {
  return <RouterProvider router={router} />;
}
