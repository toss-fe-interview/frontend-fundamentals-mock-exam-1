import { useEffect, useState } from 'react';
import { http } from 'tosslib';

const useGetData = <T>(path: string): T | null => {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await http.get<T>(path);
      setData(response);
    };

    fetchData();
  }, [path]);

  return data;
};

export default useGetData;
