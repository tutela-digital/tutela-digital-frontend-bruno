# Guia de Testes com Vitest + React Testing Library

Este projeto está configurado com **Vitest** e **React Testing Library** para testes unitários e de integração.

## 📦 Dependências Instaladas

- `vitest` - Framework de testes rápido e moderno
- `@testing-library/react` - Utilitários para testar componentes React
- `@testing-library/jest-dom` - Matchers customizados para DOM
- `@testing-library/user-event` - Simulação de interações do usuário
- `jsdom` - Ambiente DOM para testes

## 🚀 Scripts Disponíveis

```bash
# Executar testes em modo watch
npm run test

# Executar testes uma vez
npm run test:run

# Executar testes em modo watch (explícito)
npm run test:watch

# Executar testes com coverage
npm run test:coverage

# Executar testes com UI (interface visual)
npm run test:ui
```

## 📁 Estrutura de Arquivos de Teste

```
src/
├── test/
│   ├── setup.ts           # Configuração global dos testes
│   └── test-utils.tsx     # Utilitários customizados para renderização
├── components/
│   └── NavBar/
│       ├── index.tsx
│       └── index.test.tsx # Testes do componente
└── shared/
    ├── hooks/
    │   ├── useBrowserDetection.ts
    │   └── useBrowserDetection.test.ts # Testes do hook
    └── lib/
        ├── utils.ts
        └── utils.test.ts  # Testes de funções puras
```

## 🧪 Tipos de Testes

### 1. Testes de Componentes React

```tsx
import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@/test/test-utils';

import { MeuComponente } from './index';

describe('MeuComponente', () => {
  it('should render correctly', () => {
    render(<MeuComponente />);
    
    expect(screen.getByText('Texto esperado')).toBeInTheDocument();
  });

  it('should handle user interactions', async () => {
    const user = userEvent.setup();
    const mockFn = vi.fn();
    
    render(<MeuComponente onClick={mockFn} />);
    
    await user.click(screen.getByRole('button'));
    expect(mockFn).toHaveBeenCalledOnce();
  });
});
```

### 2. Testes de Hooks

```tsx
import { describe, expect, it } from 'vitest';
import { renderHook, act } from '@testing-library/react';

import { useMeuHook } from './useMeuHook';

describe('useMeuHook', () => {
  it('should return initial state', () => {
    const { result } = renderHook(() => useMeuHook());
    
    expect(result.current.value).toBe(0);
  });

  it('should update state correctly', () => {
    const { result } = renderHook(() => useMeuHook());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.value).toBe(1);
  });
});
```

### 3. Testes de Funções Puras

```tsx
import { describe, expect, it } from 'vitest';

import { minhaFuncao } from './utils';

describe('minhaFuncao', () => {
  it('should calculate correctly', () => {
    const result = minhaFuncao(2, 3);
    expect(result).toBe(5);
  });

  it('should handle edge cases', () => {
    expect(minhaFuncao(0, 0)).toBe(0);
    expect(minhaFuncao(-1, 1)).toBe(0);
  });
});
```

## 🔧 Configurações Especiais

### Test Utils Customizado

O arquivo `src/test/test-utils.tsx` fornece uma função `render` customizada que:

- Configura providers necessários (Router, QueryClient, Toast)
- Permite renderizar componentes com contextos específicos
- Simplifica a configuração de testes

```tsx
import { render, screen } from '@/test/test-utils';

// Renderização simples
render(<MeuComponente />);

// Com React Router
render(<MeuComponente />, { withRouter: true });

// Com React Query
render(<MeuComponente />, { withQueryClient: true });

// Com ambos
render(<MeuComponente />, { withRouter: true, withQueryClient: true });
```

### Mocks Globais

O arquivo `src/test/setup.ts` configura mocks globais para:

- `matchMedia` - Para componentes que usam media queries
- `ResizeObserver` - Para componentes que observam redimensionamento
- `IntersectionObserver` - Para componentes com lazy loading

### Mocking de Módulos

```tsx
// Mock de hook customizado
vi.mock('@/shared/hooks/useLogout', () => ({
  useLogout: () => vi.fn(),
}));

// Mock de componente
vi.mock('../MultiSelectSearch', () => ({
  MultiSelectSearch: () => <div data-testid="multi-select">Mock</div>,
}));

// Mock de biblioteca externa
vi.mock('bowser', () => ({
  default: {
    getParser: vi.fn(),
  },
}));
```

## 📊 Coverage

Para gerar relatório de cobertura:

```bash
npm run test:coverage
```

O relatório será gerado em `coverage/` com:
- Relatório em texto no terminal
- Arquivo JSON (`coverage/coverage-final.json`)
- Relatório HTML (`coverage/index.html`)

## 🎯 Boas Práticas

1. **Organize os testes por funcionalidade** usando `describe`
2. **Use nomes descritivos** para os testes (`it('should ...')`)
3. **Teste comportamentos, não implementação**
4. **Mock dependências externas** para isolar o que está sendo testado
5. **Use data-testid** para elementos que precisam ser encontrados em testes
6. **Teste casos de erro** além dos casos de sucesso
7. **Mantenha testes simples e focados** em uma única responsabilidade

## 🔍 Debugging

### Modo UI

Para uma experiência visual de debugging:

```bash
npm run test:ui
```

### Debug no VS Code

Adicione a seguinte configuração em `.vscode/launch.json`:

```json
{
  "type": "node",
  "request": "launch",
  "name": "Debug Vitest Tests",
  "skipFiles": ["<node_internals>/**"],
  "program": "${workspaceFolder}/node_modules/vitest/vitest.mjs",
  "args": ["run", "${relativeFile}"],
  "smartStep": true,
  "console": "integratedTerminal"
}
```

## 📚 Recursos Úteis

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)
- [User Event API](https://testing-library.com/docs/user-event/intro)
