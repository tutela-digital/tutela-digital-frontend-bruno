# Guia Prático: Testes no Front-end

## 📋 Índice
- [Por que Testar?](#por-que-testar)
- [Configuração Inicial](#configuração-inicial)
- [Tipos de Testes](#tipos-de-testes)
- [O que Testar (Prioridades)](#o-que-testar-prioridades)
- [Padrões e Boas Práticas](#padrões-e-boas-práticas)
- [Exemplos Práticos](#exemplos-práticos)
- [Erros Comuns](#erros-comuns)
- [Checklist Rápido](#checklist-rápido)

## Por que Testar?

Os testes são sua **rede de segurança** contra bugs. Eles:
- ✅ Detectam erros antes dos usuários
- ✅ Facilitam refatoração com confiança
- ✅ Servem como documentação do código
- ✅ Melhoram a qualidade do código

## Configuração Inicial

### React + TypeScript + Jest + Testing Library

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

```typescript
// setupTests.ts
import '@testing-library/jest-dom';
```

```json
// package.json
{
  "scripts": {
    "test": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

## Tipos de Testes

### 🔹 Testes Unitários (70%)
**O que são:** Testam componentes isoladamente
**Quando usar:** Para lógica de componentes, funções utilitárias

```typescript
// Exemplo: Botão simples
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('deve renderizar o texto do botão', () => {
  render(<Button>Clique aqui</Button>);
  expect(screen.getByText('Clique aqui')).toBeInTheDocument();
});
```

### 🔹 Testes de Integração (20%)
**O que são:** Testam interação entre componentes
**Quando usar:** Para fluxos de dados, formulários

```typescript
// Exemplo: Formulário com validação
test('deve mostrar erro quando email é inválido', async () => {
  render(<LoginForm />);
  
  await user.type(screen.getByLabelText(/email/i), 'email-inválido');
  await user.click(screen.getByRole('button', { name: /entrar/i }));
  
  expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
});
```

### 🔹 Testes E2E (10%)
**O que são:** Testam fluxos completos do usuário
**Quando usar:** Para jornadas críticas (login, compra)

```typescript
// Exemplo: Cypress
describe('Fluxo de Login', () => {
  it('deve fazer login com sucesso', () => {
    cy.visit('/login');
    cy.get('[data-testid="email"]').type('user@example.com');
    cy.get('[data-testid="password"]').type('senha123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });
});
```

## O que Testar (Prioridades)

### ✅ ALTA PRIORIDADE
1. **Funcionalidades críticas** (login, pagamento)
2. **Componentes reutilizáveis** (Button, Input)
3. **Lógica de negócio** (validações, cálculos)
4. **Interações do usuário** (cliques, formulários)

### ⚠️ MÉDIA PRIORIDADE
1. **Hooks customizados**
2. **Utilitários/helpers**
3. **Roteamento**

### ❌ BAIXA PRIORIDADE
1. **Detalhes de implementação**
2. **Bibliotecas externas**
3. **Código trivial** (getters/setters simples)

## Padrões e Boas Práticas

### 📝 Estrutura AAA (Arrange, Act, Assert)

```typescript
test('deve calcular desconto corretamente', () => {
  // Arrange - Preparar
  const preco = 100;
  const desconto = 10;
  
  // Act - Executar
  const resultado = calcularDesconto(preco, desconto);
  
  // Assert - Verificar
  expect(resultado).toBe(90);
});
```

### 🎯 Queries Recomendadas (por prioridade)

```typescript
// 1. Por papel (acessibilidade)
screen.getByRole('button', { name: /salvar/i })

// 2. Por label
screen.getByLabelText(/nome/i)

// 3. Por texto
screen.getByText(/carregando/i)

// 4. Por placeholder
screen.getByPlaceholderText(/digite seu email/i)

// 5. ÚLTIMO RECURSO: data-testid
screen.getByTestId('submit-button')
```

### 🚫 Evite Testar Implementação

```typescript
// ❌ Ruim - testa implementação
expect(component.state.isLoading).toBe(true);

// ✅ Bom - testa comportamento
expect(screen.getByText(/carregando/i)).toBeInTheDocument();
```

## Exemplos Práticos

### Componente com Estado

```typescript
// Counter.tsx
export function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrementar
      </button>
    </div>
  );
}

// Counter.test.tsx
test('deve incrementar contador ao clicar', async () => {
  const user = userEvent.setup();
  render(<Counter />);
  
  const button = screen.getByRole('button', { name: /incrementar/i });
  
  expect(screen.getByText(/contador: 0/i)).toBeInTheDocument();
  
  await user.click(button);
  
  expect(screen.getByText(/contador: 1/i)).toBeInTheDocument();
});
```

### Formulário com Validação

```typescript
// LoginForm.test.tsx
test('deve validar campos obrigatórios', async () => {
  const user = userEvent.setup();
  const mockOnSubmit = jest.fn();
  
  render(<LoginForm onSubmit={mockOnSubmit} />);
  
  // Tentar enviar formulário vazio
  await user.click(screen.getByRole('button', { name: /entrar/i }));
  
  // Verificar mensagens de erro
  expect(screen.getByText(/email é obrigatório/i)).toBeInTheDocument();
  expect(screen.getByText(/senha é obrigatória/i)).toBeInTheDocument();
  
  // Garantir que não foi enviado
  expect(mockOnSubmit).not.toHaveBeenCalled();
});
```

### Testando Chamadas de API

```typescript
// UserList.test.tsx
import { server } from '../mocks/server';
import { rest } from 'msw';

test('deve carregar lista de usuários', async () => {
  render(<UserList />);
  
  // Aguardar carregamento
  expect(screen.getByText(/carregando/i)).toBeInTheDocument();
  
  // Aguardar dados aparecerem
  await waitFor(() => {
    expect(screen.getByText('João Silva')).toBeInTheDocument();
  });
  
  expect(screen.queryByText(/carregando/i)).not.toBeInTheDocument();
});

test('deve mostrar erro quando API falha', async () => {
  // Simular erro da API
  server.use(
    rest.get('/api/users', (req, res, ctx) => {
      return res(ctx.status(500));
    })
  );
  
  render(<UserList />);
  
  await waitFor(() => {
    expect(screen.getByText(/erro ao carregar/i)).toBeInTheDocument();
  });
});
```

## Erros Comuns

### ❌ Problema: "Unable to find element"
```typescript
// Problema
screen.getByText('Botão'); // Pode não encontrar

// Solução
screen.getByText(/botão/i); // Case insensitive
// ou
screen.getByRole('button', { name: /botão/i });
```

### ❌ Problema: Testes assíncronos falhando
```typescript
// Problema
test('deve aparecer após clique', () => {
  user.click(button);
  expect(screen.getByText('Sucesso')).toBeInTheDocument(); // Falha
});

// Solução
test('deve aparecer após clique', async () => {
  await user.click(button);
  await waitFor(() => {
    expect(screen.getByText('Sucesso')).toBeInTheDocument();
  });
});
```

### ❌ Problema: Testes dependentes
```typescript
// Problema - testes dependem um do outro
let sharedState = {};

// Solução - cada teste independente
beforeEach(() => {
  // Reset estado antes de cada teste
});
```

## Checklist Rápido

### ✅ Antes de Escrever o Teste
- [ ] O comportamento é importante para o usuário?
- [ ] É uma funcionalidade crítica?
- [ ] Vai quebrar frequentemente se mudar?

### ✅ Ao Escrever o Teste
- [ ] Nome descreve o comportamento esperado?
- [ ] Usa queries acessíveis?
- [ ] Segue padrão AAA?
- [ ] Testa comportamento, não implementação?

### ✅ Ao Revisar o Teste
- [ ] Teste é independente?
- [ ] É fácil de entender?
- [ ] Falha pelo motivo certo?
- [ ] Roda rapidamente?

### ✅ Comando Úteis

```bash
# Rodar testes
npm test

# Rodar com cobertura
npm run test:coverage

# Rodar apenas um arquivo
npm test Button.test.tsx

# Rodar em modo watch
npm test --watch

# Debug de teste específico
npm test --no-coverage --verbose Button.test.tsx
```

---

**💡 Dica Final:** Comece pequeno! Teste uma funcionalidade crítica primeiro, depois expanda gradualmente. Qualidade > Quantidade.