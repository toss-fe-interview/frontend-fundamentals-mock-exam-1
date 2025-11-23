import { GlobalPortal, GlobalStyles } from 'tosslib';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Routes } from './pages/Routes';

export function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <GlobalStyles />
      <GlobalPortal.Provider>
        <QueryClientProvider client={queryClient}>
          <Routes />
        </QueryClientProvider>
      </GlobalPortal.Provider>
    </>
  );
}
