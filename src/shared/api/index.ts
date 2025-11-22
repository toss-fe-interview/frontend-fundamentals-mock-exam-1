import { http } from 'tosslib';

export const apiClient = {
  get: async <T>(url: string): Promise<T> => {
    const response = await http.get<T>(url);
    return response;
  },
};
