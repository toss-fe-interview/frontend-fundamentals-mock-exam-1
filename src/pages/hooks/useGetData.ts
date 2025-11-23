import { useEffect, useState } from 'react';
import { http } from 'tosslib';

type UseGetDataResult<T> = {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
};

const useGetData = <T>(path: string): UseGetDataResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await http.get<T>(path);
        setData(response);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('데이터를 불러오는 중 오류가 발생했습니다.'));
        setData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [path]);

  return { data, isLoading, error };
};

export default useGetData;
