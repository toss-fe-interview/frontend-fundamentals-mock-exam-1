import { GlobalPortal, GlobalStyles } from 'tosslib';
import { Routes } from './pages/Routes';
import { TanstackQueryProvider, JotaiProvider } from 'provider';
export function App() {
  return (
    <TanstackQueryProvider>
      <JotaiProvider>
        <GlobalStyles />
        <GlobalPortal.Provider>
          <Routes />
        </GlobalPortal.Provider>
      </JotaiProvider>
    </TanstackQueryProvider>
  );
}
