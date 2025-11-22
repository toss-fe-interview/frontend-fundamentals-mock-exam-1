import { http } from 'tosslib';
import type { SavingsProduct } from '../types/savings';

export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  const response = await http.get<SavingsProduct[]>('/api/savings-products');
  //   console.log(response);
  return response;
}
