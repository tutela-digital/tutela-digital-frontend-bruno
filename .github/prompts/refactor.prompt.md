# Refatoração React - Tutela Digital

Padrões para refatorar componentes React visando **testabilidade e clareza**. Use TypeScript + React Query + Zustand.

## Sinais de Refatoração Necessária

- **+200 linhas** no componente
- **+5 useState** ou múltiplos setStates juntos
- **+8 props** ou prop drilling (>2 níveis)
- **Lógica no JSX** (ternários aninhados, transformações)
- **useEffect sobrecarregado** (múltiplas responsabilidades)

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

// ✅ useReducer + hook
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

// ✅ Componente composto
<Dropdown>
  <Dropdown.Toggle />
  <Dropdown.Menu>
    <Dropdown.Item />
  </Dropdown.Menu>
</Dropdown>
```

## Regras de Refatoração

1. **Extrair hooks** para lógica com estado (data fetching, forms)
2. **useReducer** para estados que mudam juntos
3. **Componentes menores** (uma responsabilidade por componente)
4. **Composição** ao invés de prop drilling
5. **Funções puras** para transformações de dados
6. **Zustand** para estado global, **React Query** para server state

**Objetivo**: Componentes **testáveis** e **reutilizáveis** que seguem Single Responsibility Principle.
