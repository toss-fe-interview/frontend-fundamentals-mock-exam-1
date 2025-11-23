import { http } from 'tosslib';

import type { SavingsProduct } from './model';

export function getSavingsProducts() {
  return http.get<SavingsProduct[]>('/api/savings-products');
}
