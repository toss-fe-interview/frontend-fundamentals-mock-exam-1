import { GlobalPortal, GlobalStyles } from 'tosslib';
import { Routes } from './pages/Routes';

import { QueryClientProvider } from '@tanstack/react-query';
import { getQueryClient } from 'utils';

const queryClient = getQueryClient();

export function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <GlobalStyles />
        <GlobalPortal.Provider>
          <Routes />
        </GlobalPortal.Provider>
      </QueryClientProvider>
    </>
  );
}
