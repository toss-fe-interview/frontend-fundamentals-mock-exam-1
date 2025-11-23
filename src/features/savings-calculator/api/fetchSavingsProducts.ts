import { http } from 'tosslib';
import type { SavingsProduct } from '../types';

export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  const res = await http.get<SavingsProduct[]>('/api/savings-products');
  return res;
}
