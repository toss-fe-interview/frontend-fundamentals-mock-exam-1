import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { SavingsCalculator } from './index';

const router = createBrowserRouter([
  {
    path: '/',
    element: <SavingsCalculator />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace={true} />,
  },
]);

export function Routes() {
  return <RouterProvider router={router} />;
}
