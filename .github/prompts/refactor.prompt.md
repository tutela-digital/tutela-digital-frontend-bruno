# Refatoração React - Tutela Digital

Padrões para refatorar componentes React visando **testabilidade e clareza**. Use TypeScript + React Query + Zustand.

## Sinais de Refatoração Necessária

- **+200 linhas** no componente
- **+5 useState** ou múltiplos setStates juntos
- **+8 props** ou prop drilling (>2 níveis)
- **Lógica no JSX** (ternários aninhados, transformações)
- **useEffect sobrecarregado** (múltiplas responsabilidades)
- **Pesadelo do mocking** (testes precisam mockar APIs + hooks + router)

## Padrões de Solução

```tsx
// ❌ Lógica misturada com UI
function Component() {
  const [data, setData] = useState();
  useEffect(() => { /* fetch logic */ }, []);
  return <div>{data?.map(...)}</div>;
}

// ✅ Hook customizado
function Component() {
  const { data, isLoading } = useData();
  return <div>{data?.map(...)}</div>;
}

// ❌ Múltiplos estados relacionados
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [errors, setErrors] = useState({});

// ✅ useReducer + hook customizado
const { state, dispatch } = useFormState();

// ❌ Prop drilling
<Layout user={user}>
  <Header user={user} />
</Layout>

// ✅ Composição
<Layout>
  <Header user={user} />
</Layout>

// ❌ Componente monolítico
<Dropdown items={items} onSelect={onSelect} isOpen={isOpen} />

// ✅ Componentes compostos
<Dropdown>
  <Dropdown.Toggle />
  <Dropdown.Menu>
    <Dropdown.Item value="1">Item 1</Dropdown.Item>
  </Dropdown.Menu>
</Dropdown>

// ❌ Condicionais complexas no JSX
{isLoading ? <Spinner /> : error ? <Error /> : <Data />}

// ✅ Componente filho dedicado
<DataStatus status={getStatus(isLoading, error, data)} />
```

## Regras de Refatoração

1. **Extrair hooks customizados** para lógica com estado (data fetching, forms)
2. **useReducer** para estados que mudam juntos ou lógica complexa
3. **Componentes menores** (uma responsabilidade por componente)
4. **Composição** ao invés de prop drilling
5. **Funções puras** para transformações de dados
6. **React Query** para server state, **Zustand** para client state
7. **Componentes compostos** para UIs complexas com estado compartilhado

## **Objetivo**: Componentes **testáveis** e **reutilizáveis** que seguem Single Responsibility Principle.

## Instrução Adicional

Analise o componente em questão: ele precisa de refatoração? Caso sim, faça a refatoração seguindo as instruções deste arquivo de prompt. Lembre-se sempre de revisar tudo que foi feito ao final da refatoração para evitar regressões.
