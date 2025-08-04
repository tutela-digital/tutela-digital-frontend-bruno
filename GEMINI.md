# Gemini Prompts - Tutela Digital

Este arquivo consolida as diretrizes de desenvolvimento para o projeto Tutela Digital, abrangendo refatoração, estilos e testes.

---

## Refatoração React

**Objetivo**: Criar componentes React testáveis, claros e reutilizáveis, seguindo o Princípio da Responsabilidade Única.

**Stack**: TypeScript + React Query + Zustand.

### Sinais para Refatoração

- **Tamanho**: +200 linhas.
- **Estado**: +5 `useState` ou múltiplos `setState` juntos.
- **Props**: +8 props ou *prop drilling* (>2 níveis).
- **Lógica no JSX**: Ternários aninhados, transformações de dados.
- **`useEffect` sobrecarregado**: Múltiplas responsabilidades.
- **Testes complexos**: Necessidade de mockar APIs, hooks e router simultaneamente.

### Padrões de Solução

| Anti-Padrão | Padrão Recomendado |
| :--- | :--- |
| **Lógica misturada com UI** | **Extrair para Hook Customizado** |
| `function Component() { const [data, setData] = useState(); useEffect(() => { /* fetch */ }, []); ... }` | `function Component() { const { data } = useData(); ... }` |
| **Múltiplos `useState` relacionados** | **`useReducer` + Hook Customizado** |
| `const [name, setName] = useState(''); const [email, setEmail] = useState('');` | `const { state, dispatch } = useFormState();` |
| **Prop Drilling** | **Composição de Componentes** |
| `<Layout user={user}><Header user={user} /></Layout>` | `<Layout><Header user={user} /></Layout>` |
| **Componente Monolítico** | **Componentes Compostos** |
| `<Dropdown items={...} onSelect={...} />` | `<Dropdown><Dropdown.Toggle /><Dropdown.Menu>...</Dropdown.Menu></Dropdown>` |
| **Condicionais complexas no JSX** | **Componente Filho Dedicado** |
| `{isLoading ? <Spinner /> : <Data />}` | `<DataStatus status={getStatus(isLoading, error, data)} />` |

### Regras de Refatoração

1.  **Extrair Hooks Customizados**: Para lógica com estado (data fetching, formulários).
2.  **`useReducer`**: Para estados complexos ou que mudam em conjunto.
3.  **Componentes Menores**: Uma responsabilidade por componente.
4.  **Composição**: Preferir em vez de *prop drilling*.
5.  **Funções Puras**: Para transformações de dados.
6.  **Gerenciamento de Estado**: **React Query** para *server state*, **Zustand** para *client state*.
7.  **Componentes Compostos**: Para UIs complexas com estado compartilhado.

---

## Design System

**Objetivo**: Construir uma interface que inspire confiança para assinatura digital, com um tom terroso e profissional.

**Stack**: PrimeReact + TailwindCSS.

### Paleta de Cores

| Cor | Hex | Uso |
| :--- | :--- | :--- |
| `primary-500` | `#825b3b` | Cor principal (botões, links) |
| `primary-50/100` | `#f7f2ef`, `#e9dbd3` | Fundos suaves |
| `primary-700/800` | `#553523`, `#3e2217` | Títulos e textos escuros |
| `slate-600/700` | - | Textos de corpo |
| `green-500/red-500` | - | Estados de sucesso e erro |
| `white` | `#f8fafc` | Cor de base para fundos |

### Padrões de Componentes

-   **Botões**:
    -   `<Button className="primary-button px-6 py-3 rounded-lg">`
    -   `<Button className="secondary-button px-6 py-3 rounded-lg">`
-   **Cards**:
    -   `<div className="bg-white shadow-md rounded-xl border border-slate-200 p-6">`
    -   Destaque: `<div className="bg-primary-50 border border-primary-200 p-6">`
-   **Tipografia**:
    -   `h1`: `text-3xl font-bold text-primary-800`
    -   `h2`: `text-xl font-semibold text-primary-700`
    -   `p`: `text-slate-600 leading-relaxed`
-   **Inputs**:
    -   `<input className="px-4 py-3 border border-slate-300 rounded-lg">` (com CSS custom para `focus`)

### Regras Rápidas de Estilo

1.  **Espaçamento**: Múltiplos de 4 (ex: `p-4`, `gap-8`).
2.  **Transições**: `transition-all duration-200` como padrão.
3.  **Containers**: `max-w-4xl mx-auto`.
4.  **Responsividade**: Abordagem *mobile-first* (`sm:`, `md:`, `lg:`).
5.  **Acessibilidade**: Garantir contraste (ex: `text-primary-700/800` em fundos claros).

---

## Testes Front-end

**Objetivo**: Garantir a qualidade do software e criar uma documentação viva do comportamento esperado.

**Stack**: React + TypeScript + Testing Library + Vitest.

### Prioridades de Teste

1.  **Funcionalidades Críticas**: Login, assinatura digital.
2.  **Componentes Reutilizáveis**: `Button`, `Input`, `Modal`.
3.  **Lógica de Negócio**: Validações, transformações de dados.
4.  **Interações do Usuário**: Cliques, formulários.

### Padrões Essenciais

-   **Imports (Vitest)**:
    ```tsx
    import { describe, test, expect, vi, beforeEach } from 'vitest';
    import { render, screen } from '@/test/test-utils'; // Usar test-utils customizado
    import userEvent from '@testing-library/user-event';
    ```
-   **Foco no Comportamento**:
    ```tsx
    test('deve mostrar erro ao submeter email inválido', async () => {
      const user = userEvent.setup();
      render(<LoginForm />);
      await user.type(screen.getByLabelText(/email/i), 'email-invalido');
      await user.click(screen.getByRole('button', { name: /entrar/i }));
      expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
    });
    ```
-   **Prioridade de Queries**:
    1.  `getByRole` (acessibilidade)
    2.  `getByLabelText`
    3.  `getByText`
    4.  `getByTestId` (último recurso)
-   **Mocks com `vi` (Vitest)**:
    ```tsx
    const mockFn = vi.fn();
    vi.mock('@/services/api', () => ({
      fetchUser: vi.fn().mockResolvedValue({ name: 'João' }),
    }));
    ```
-   **Estrutura AAA (Arrange, Act, Assert)**:
    ```tsx
    describe('Counter', () => {
      beforeEach(() => {
        vi.clearAllMocks(); // Resetar mocks entre testes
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

### O que **NÃO** Testar

-   Detalhes de implementação (ex: `component.state`).
-   Bibliotecas externas (PrimeReact, React Query).
-   Código trivial (getters/setters simples).
-   Estilos CSS.

### Regras Rápidas de Teste

1.  **Nomes Descritivos**: "deve fazer X quando Y".
2.  **`async/await`**: Sempre para interações do usuário.
3.  **`findBy`**: Para elementos que aparecem de forma assíncrona.
4.  **`beforeEach`**: Para resetar mocks e estado.
5.  **Regex Case-Insensitive**: `/texto/i`.
6.  **`test-utils`**: Usar o render customizado de `@/test/test-utils`.

### Comandos

-   `npm test`: Executa os testes em modo *watch*.
-   `npm run test:coverage`: Gera o relatório de cobertura.
-   `npm run test:ui`: Abre a interface visual do Vitest.
