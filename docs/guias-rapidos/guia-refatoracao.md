
# **Guia Rápido de Refatoração de Componentes React: Uma Árvore de Decisão**

Este guia serve como uma referência rápida para avaliar componentes e aplicar os padrões de refatoração corretos, com o objetivo de aumentar a testabilidade e a clareza do código.

---

### **Passo 1: O Componente Precisa de Refatoração? (Diagnóstico)**

Use estas heurísticas para identificar rapidamente um "code smell". Se a resposta for "sim" para qualquer uma das perguntas abaixo, o componente é um forte candidato à refatoração.

#### **A. Verificação Quantitativa (Os Números)**

| Métrica                    | Sinal de Alerta                                            | Por que é um problema?                                                                                         |
| :------------------------- | :--------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------- |
| **Linhas de Código (LOC)** | Mais de 200-250 linhas?                                    | Geralmente indica múltiplas responsabilidades, tornando os testes unitários quase impossíveis. 1               |
| **Contagem de useState**   | Mais de 5-6 chamadas? Múltiplos set no mesmo evento?       | Sinaliza estado complexo e interligado. Testar todas as combinações de estado se torna frágil e complicado. 3  |
| **Contagem de Props**      | Mais de 8-10 props?                                        | A configuração do teste se torna verbosa. O componente pode estar tentando fazer coisas demais. 4              |
| **Prop Drilling**          | A mesma prop é passada por mais de 2 níveis sem ser usada? | Acopla componentes que não precisam dos dados, complicando a configuração dos testes com props irrelevantes. 5 |
| **Condicionais no JSX**    | Lógica aninhada (ternários, &&) com mais de 2 níveis?      | Mistura lógica de negócio com a UI, tornando difícil testar a lógica de forma isolada. 6                       |

#### **B. Verificação Qualitativa (O "Sentimento")**

* **Emaranhado Lógica-UI:** A lógica de negócio (filtros, transformações de dados) está misturada diretamente no JSX? 7  
  * *Sinal:* Para testar a lógica, você precisa renderizar a UI e inspecionar o DOM.  
* **useEffect Sobrecarregado:** Um único useEffect lida com múltiplas preocupações não relacionadas (ex: busca de dados E manipulação do DOM)? 8  
  * *Sinal:* O array de dependências contém variáveis que não têm relação entre si.  
* **Pesadelo do Mocking:** Para escrever um teste simples, você precisa fazer o mock de APIs, hooks de bibliotecas externas e o router? 9  
  * *Sinal:* **Seus testes estão lhe dizendo para parar.** A dor ao escrever o teste é o indicador mais forte de que o componente está mal projetado e precisa ser decomposto. 10

---

### **Passo 2: Qual Padrão de Refatoração Usar? (A Solução)**

Uma vez que um problema foi identificado, use esta árvore de decisão para escolher a solução correta.

#### **SE O PROBLEMA É...**

**Lógica com estado misturada com a renderização** (busca de dados, gerenciamento de estado, efeitos colaterais, manipuladores de eventos complexos).

* **AÇÃO → Extrair para um Hook Customizado.** 11  
  * **Resultado:** A lógica pode ser testada de forma isolada com renderHook da @testing-library/react, sem precisar de um DOM. O componente se torna puramente apresentacional e fácil de testar com props mockadas. 12

#### **SE O PROBLEMA É...**

**Múltiplas chamadas useState para estados que são atualizados juntos.**

* **AÇÃO → Consolidar com useReducer.** 3  
  * **Resultado:** A lógica de transição de estado é centralizada em uma função redutora pura, que é trivial de testar unitariamente. Frequentemente, este useReducer viverá dentro de um hook customizado. 19

#### **SE O PROBLEMA É...**

**Prop Drilling** (passar props por componentes intermediários que não as usam).

* **AÇÃO → Usar Composição com children.** 5  
  * **Resultado:** Componentes intermediários se tornam mais simples e podem ser testados sem a necessidade de receber props irrelevantes. 21  
* **ALTERNATIVA (para estado verdadeiramente global):**  
  * **AÇÃO → Usar a Context API.** 23  
  * **Resultado:** Evita completamente o prop drilling para dados como tema, autenticação ou idioma.

#### **SE O PROBLEMA É...**

**Um componente monolítico de UI com muitas props de configuração** (ex: um \<Dropdown\> complexo).

* **AÇÃO → Refatorar para Componentes Compostos.** 27  
  * **Resultado:** O estado implícito é compartilhado via Context API, e cada subcomponente (\<Dropdown.Trigger\>, \<Dropdown.Menu\>) pode ser testado de forma isolada, recebendo um provedor de contexto mockado. 28

#### **SE O PROBLEMA É...**

**Renderização condicional complexa dentro do JSX.**

* **AÇÃO → Extrair ramos condicionais para componentes filhos separados.** 33  
  * **Resultado:** O componente pai se torna um "roteador" simples, cuja única responsabilidade é decidir qual componente filho renderizar. Cada componente filho pode ser testado de forma independente.

---

### **Tabela de Referência Rápida: Problema vs. Solução**

| Problema / "Code Smell"          | Padrão Recomendado           | Exemplo (Antes)                                            | Exemplo (Depois)                                                                    | Ganho de Testabilidade                                                                     |
| :------------------------------- | :--------------------------- | :--------------------------------------------------------- | :---------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| Lógica com estado misturada à UI | **Hook Customizado**         | useEffect para busca de dados dentro de Component.tsx      | const { data } \= useData();                                                        | A lógica é testável com renderHook sem um DOM.                                             |
| Múltiplos useState relacionados  | **Hook useReducer**          | const \[a, setA\] \=...; const \=...;                      | const \[state, dispatch\] \= useReducer(...)                                        | Transições de estado são centralizadas em uma função pura, que é trivial de testar.        |
| Prop Drilling                    | **Composição (children)**    | \<Layout user={user} /\> \-\> \<Header user={user} /\>     | \<Layout\>\<Header user={user} /\>\</Layout\>                                       | Componentes intermediários podem ser testados sem props irrelevantes.                      |
| UI monolítica com muitas props   | **Componentes Compostos**    | \<Dropdown items={...} onSelect={...} /\>                  | \<Dropdown\>\<Dropdown.Toggle/\>\<Dropdown.Menu\>...\</Dropdown.Menu\>\</Dropdown\> | Cada subcomponente pode ser testado isoladamente com um contexto mockado.                  |
| Condicionais complexos no JSX    | **Extrair Componente Filho** | isLoading? \<Spinner /\> : error? \<Error /\> : \<Data /\> | \<DataStatus status={status} /\>                                                    | O componente pai se torna um simples seletor; cada estado visual é um componente testável. |
| Lógica de utilidade repetitiva   | **Função Auxiliar**          | const formatted \= data.map(...).filter(...) no componente | import { formatData } from './utils';                                               | A função de utilidade pode ser testada como uma função pura com várias entradas.           |

