import { http } from 'tosslib';
import { SavingsProduct } from '../model/types';

/**
 * 적금 상품 목록을 조회합니다.
 * @returns 적금 상품 배열
 * @throws HTTP 에러 발생 시 예외를 던집니다.
 */
export async function fetchSavingsProducts(): Promise<SavingsProduct[]> {
  const response = await http.get<SavingsProduct[]>('/api/savings-products');
  return response;
}
