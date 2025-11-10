import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@clearcompany/clearco-ui';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { ContentPage } from './pages/ContentPage';
import { ComponentsPage } from './pages/ComponentsPage';

import '@clearcompany/clearco-ui/lib/main.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="components" element={<ComponentsPage />} />
              <Route path="get-started/*" element={<ContentPage />} />
              <Route path="brand-guidelines/*" element={<ContentPage />} />
              <Route path="design-system/*" element={<ContentPage />} />
              <Route path="guidelines/*" element={<ContentPage />} />
              <Route path="documentation/*" element={<ContentPage />} />
              <Route path="resources/*" element={<ContentPage />} />
              <Route path="introduction" element={<Navigate to="/design-system/introduction" replace />} />
              <Route path=":slug" element={<ContentPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
