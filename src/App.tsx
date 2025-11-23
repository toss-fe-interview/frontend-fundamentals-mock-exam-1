import { GlobalPortal, GlobalStyles } from 'tosslib';
import { Routes } from './pages/Routes';
import TanstackQueryProvider from './provider/tanstack-query-provier';

export function App() {
  return (
    <TanstackQueryProvider>
      <GlobalStyles />
      <GlobalPortal.Provider>
        <Routes />
      </GlobalPortal.Provider>
    </TanstackQueryProvider>
  );
}
