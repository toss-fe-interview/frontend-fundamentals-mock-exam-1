import { http } from 'tosslib';
import { SavingsProduct } from '../model/savingsProduct.types';

// GET /api/savings-products
export const getSavingsProducts = async () => {
  return await http.get<SavingsProduct[]>('/api/savings-products');
};
