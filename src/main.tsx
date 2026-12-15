import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ErreurApi } from './api/http';
import './index.css';
import { App } from './App';

// Un seul client Query pour toute l'application : c'est lui qui tient le cache
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Inutile de réessayer une erreur 4xx (404, 401, 409) : seules les pannes réseau ou serveur le méritent
      retry: (tentatives, erreur) =>
        !(erreur instanceof ErreurApi && erreur.status < 500) && tentatives < 2,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* AuthProvider sous QueryClientProvider : il vide le cache à la déconnexion */}

          <BrowserRouter>
            <App />
          </BrowserRouter>

      {/* Les devtools ne sont incluses qu'en développement (retirées du build de production) */}
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
);
