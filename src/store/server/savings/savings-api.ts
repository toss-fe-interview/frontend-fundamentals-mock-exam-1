import { http } from 'tosslib';
import type { SavingsProductParams, SavingsProductResponse } from './savings-type';

export const getSavingsProducts = async (params?: SavingsProductParams) => {
  const searchParams: Record<string, string | string[] | undefined> = {};

  if (params?.page) {
    searchParams.page = String(params.page);
  }
  if (params?.limit) {
    searchParams.limit = String(params.limit);
  }

  const response = await http.get<SavingsProductResponse[]>('/api/savings-products', {
    ...(Object.keys(searchParams).length > 0 && { searchParams }),
  });

  return response;
};
