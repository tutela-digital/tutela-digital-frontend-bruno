# Testes Front-end - Tutela Digital

Padrões para testes **React + TypeScript + Testing Library + Vitest**. Priorize comportamento do usuário sobre implementação.

## Prioridades de Teste

1. **Funcionalidades críticas** (login, assinatura digital)
2. **Componentes reutilizáveis** (Button, Input, Modal)
3. **Lógica de negócio** (validações, transformações)
4. **Interações do usuário** (cliques, formulários)

## Padrões Essenciais

```tsx
// ✅ Imports corretos para Vitest
import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@/test/test-utils'; // Use test-utils customizado
import userEvent from '@testing-library/user-event';

// ✅ Testar comportamento (não implementação)
test('deve mostrar erro ao submeter email inválido', async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(screen.getByLabelText(/email/i), 'email-inválido');
  await user.click(screen.getByRole('button', { name: /entrar/i }));

  expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
});

// ✅ Queries por prioridade
screen.getByRole('button', { name: /salvar/i })     // 1. Por papel (acessibilidade)
screen.getByLabelText(/nome/i)                      // 2. Por label
screen.getByText(/carregando/i)                     // 3. Por texto
screen.getByTestId('submit-button')                 // 4. Último recurso

// ✅ Mock com vi (Vitest)
const mockFn = vi.fn();
vi.mock('@/services/api', () => ({
  fetchUser: vi.fn().mockResolvedValue({ name: 'João' }),
}));

// ✅ Estrutura AAA + Reset entre testes
describe('Counter', () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Reset mocks entre testes
  });

  test('deve incrementar contador', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<Counter />);

    // Act
    await user.click(screen.getByRole('button', { name: /incrementar/i }));

    // Assert
    expect(screen.getByText(/contador: 1/i)).toBeInTheDocument();
  });
});
```

## O que NÃO Testar

- ❌ Detalhes de implementação (`component.state`)
- ❌ Bibliotecas externas (PrimeReact, React Query)
- ❌ Código trivial (getters simples)
- ❌ Estilos CSS

## Regras Rápidas

1. **Nome descritivo**: "deve fazer X quando Y"
2. **Async/await**: sempre para interações do usuário
3. **findBy**: para elementos que aparecem depois
4. **beforeEach**: reset mocks/estado entre testes
5. **Case insensitive**: use regex `/texto/i`
6. **Test-utils**: use `@/test/test-utils` para render com contextos

**Comandos**: `npm test` (watch) | `npm run test:coverage` (cobertura) | `npm run test:ui` (interface visual)

**Objetivo**: Testes que **garantem qualidade** e funcionam como **documentação viva** do comportamento esperado.

---

## Instrução Adicional

Escreva os testes automatizados para este componente com base nas instruções especificadas neste arquivo de prompt. Utilize os exemplos de testes já existentes no projeto como referência, se necessário. Execute os testes com `npx vitest run` e realize quaisquer ajustes no componente até que todos os testes obtenham 100% de aprovação. Caso precise consultar informações adicionais, utilize a documentação disponível em context7.
