import { http, isHttpError } from 'tosslib';
import type { SavingsProduct } from '../types/savings';

export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  try {
    const response = await http.get<SavingsProduct[]>('/api/savings-products');
    return response;
  } catch (e) {
    if (isHttpError(e)) {
      console.error(e.message);
    }
    return [];
  }
}
