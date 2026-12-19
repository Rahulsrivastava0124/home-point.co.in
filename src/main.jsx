import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ErrorBoundary from './components/utils/Status/ErrorBoundary.jsx'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Fail fast so sections show their error state instead of spinning.
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <ErrorBoundary name="App" title="The page couldn't be displayed">
        <App />
      </ErrorBoundary>
    </BrowserRouter>
  </QueryClientProvider>,
)
