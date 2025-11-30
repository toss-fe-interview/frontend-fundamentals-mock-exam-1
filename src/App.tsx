import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { GlobalPortal, GlobalStyles } from 'tosslib';
import { Routes } from './Routes';

export function App() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: false,
          },
        },
      })
  );
  return (
    <QueryClientProvider client={queryClient}>
      <GlobalStyles />
      <GlobalPortal.Provider>
        <Routes />
      </GlobalPortal.Provider>
    </QueryClientProvider>
  );
}
