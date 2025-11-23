import { http, isHttpError } from 'tosslib';

export interface SavingsProductResponse {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

export async function fetchSavingsProducts(): Promise<SavingsProductResponse[]> {
  try {
    const response = await http.get<SavingsProductResponse[]>('/api/savings-products');
    return response;
  } catch (e) {
    if (isHttpError(e)) {
      console.error('API 요청 중 오류 발생:', e.message);
      throw new Error('상품 목록을 가져오는 데 실패했습니다.');
    }
    throw e;
  }
}
