# Testes Front-end - Tutela Digital

Padrões para testes **React + TypeScript + Testing Library**. Priorize comportamento do usuário sobre implementação.

## Prioridades de Teste

1. **Funcionalidades críticas** (login, assinatura digital)
2. **Componentes reutilizáveis** (Button, Input, Modal)
3. **Lógica de negócio** (validações, transformações)
4. **Interações do usuário** (cliques, formulários)

## Padrões Essenciais

```tsx
// ✅ Testar comportamento (não implementação)
test('deve mostrar erro ao submeter email inválido', async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(screen.getByLabelText(/email/i), 'email-inválido');
  await user.click(screen.getByRole('button', { name: /entrar/i }));

  expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
});

// ✅ Queries por prioridade
screen.getByRole('button', { name: /salvar/i })     // 1. Por papel
screen.getByLabelText(/nome/i)                      // 2. Por label
screen.getByText(/carregando/i)                     // 3. Por texto
screen.getByTestId('submit-button')                 // 4. Último recurso

// ✅ Mock de APIs com MSW
import { server } from '../mocks/server';
test('deve carregar dados do usuário', async () => {
  render(<UserProfile />);

  await waitFor(() => {
    expect(screen.getByText('João Silva')).toBeInTheDocument();
  });
});

// ✅ Estrutura AAA
test('deve incrementar contador', async () => {
  // Arrange
  const user = userEvent.setup();
  render(<Counter />);

  // Act
  await user.click(screen.getByRole('button', { name: /incrementar/i }));

  // Assert
  expect(screen.getByText(/contador: 1/i)).toBeInTheDocument();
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
3. **waitFor**: para elementos que aparecem depois
4. **beforeEach**: reset estado entre testes
5. **Case insensitive**: use regex `/texto/i`

**Objetivo**: Testes que **garantem qualidade** e funcionam como **documentação viva** do comportamento esperado.
