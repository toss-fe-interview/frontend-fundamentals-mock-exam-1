import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { SavingsProvider } from '../contexts/SavingsContext';
import { CalculationResultPage } from './CalculationResultPage';
import { ProductListPage } from './ProductListPage';
import { SavingsCalculatorPage } from './SavingsCalculatorPage';

const router = createBrowserRouter([
  {
    path: ROUTES.ROOT,
    element: <SavingsCalculatorPage />,
    children: [
      {
        index: true,
        element: <Navigate to={ROUTES.PRODUCTS} replace={true} />,
      },
      {
        path: 'products',
        element: <ProductListPage />,
      },
      {
        path: 'results',
        element: <CalculationResultPage />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.ROOT} replace={true} />,
  },
]);

/**
 * 애플리케이션 라우트 설정 컴포넌트
 *
 * SavingsProvider로 전역 상태를 제공하며,
 * React Router를 통해 페이지 라우팅을 관리합니다.
 */
export function Routes() {
  return (
    <SavingsProvider>
      <RouterProvider router={router} />
    </SavingsProvider>
  );
}
