import type { SavingsProduct } from 'pages/SavingsCalculator/types';

export interface UseFetchSavingsProductsReturn {
  products: SavingsProduct[];
  loading: boolean;
  error: Error | null;
}
