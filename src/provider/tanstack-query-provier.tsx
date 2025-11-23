import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

function TanstackQueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(() => new QueryClient());

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

export default TanstackQueryProvider;
