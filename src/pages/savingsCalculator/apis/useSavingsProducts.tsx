import { http } from 'tosslib';
import { useEffect, useState } from 'react';

export interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

export function useSavingsProducts() {
  const [response, setResponse] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    async function fetchSavingsProducts() {
      const response = await http.get<SavingsProduct[]>('/api/savings-products');
      setResponse(response);
    }

    fetchSavingsProducts();
  }, []);

  return response;
}
