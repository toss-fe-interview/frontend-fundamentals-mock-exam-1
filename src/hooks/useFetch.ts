import { useEffect, useState } from 'react';
import { http, isHttpError } from 'tosslib';

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await http.get<T>(url);
        if (!ignore) {
          setData(response);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          if (isHttpError(err)) {
            setError(new Error(err.message));
          } else {
            setError(new Error('Unknown error'));
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}
