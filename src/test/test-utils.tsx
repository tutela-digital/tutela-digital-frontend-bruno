import type { ReactElement, ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from '@testing-library/react';

// Mock do PrimeReact Toast para evitar erros de contexto
const MockToastProvider = ({ children }: { children: ReactNode }) => {
  return <div data-testid="toast-provider">{children}</div>;
};

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  withRouter?: boolean;
  withQueryClient?: boolean;
}

/**
 * Renderiza componentes com providers comuns (Router, QueryClient, etc.)
 */
const customRender = (
  ui: ReactElement,
  {
    withRouter = false,
    withQueryClient = false,
    ...renderOptions
  }: CustomRenderOptions = {}
) => {
  let Wrapper = ({ children }: { children: ReactNode }) => <>{children}</>;

  if (withQueryClient) {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
          gcTime: 0,
        },
        mutations: {
          retry: false,
        },
      },
    });

    const QueryWrapper = Wrapper;
    Wrapper = ({ children }) => (
      <QueryClientProvider client={queryClient}>
        <QueryWrapper>{children}</QueryWrapper>
      </QueryClientProvider>
    );
  }

  if (withRouter) {
    const RouterWrapper = Wrapper;
    Wrapper = ({ children }) => (
      <BrowserRouter>
        <RouterWrapper>{children}</RouterWrapper>
      </BrowserRouter>
    );
  }

  // Sempre envolver com o mock do Toast
  const FinalWrapper = Wrapper;
  Wrapper = ({ children }) => (
    <MockToastProvider>
      <FinalWrapper>{children}</FinalWrapper>
    </MockToastProvider>
  );

  return render(ui, { wrapper: Wrapper, ...renderOptions });
};

// Re-exporta tudo do testing-library
export * from '@testing-library/react';
export { customRender as render };
