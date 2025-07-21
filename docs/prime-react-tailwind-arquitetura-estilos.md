### Visão Geral da Configuração (PrimeReact v10 + Tailwind CSS v4)

Esta configuração utiliza PrimeReact v10 no modo "styled" com um tema customizado gerado com as cores da marca Tutela Digital, combinado com Tailwind CSS v4 para ajustes finos. O PrimeReact fornece a base sólida de componentes com design consistente através do tema customizado (tutela.css), enquanto o Tailwind CSS v4 permite personalizações pontuais e utilitários específicos quando necessário.

### Fluxo de Estilos

Para entender melhor como os estilos são aplicados e sobrepostos, observe este diagrama que mostra o fluxo completo:

```mermaid
flowchart TD
    subgraph Camadas["Camadas de Estilo (v4)"]
        direction TB

        subgraph Base["Base Tailwind"]
            V4["@tailwindcss/vite plugin"]
            T1["@layer tailwind-base"]
            T2["@import 'tailwindcss'"]
        end

        subgraph Prime["PrimeReact v10 (Styled)"]
            TUT["tutela.css (Custom Theme)"]
            PI["primeicons/primeicons.css"]
            TM["twMerge para ajustes"]
        end

        subgraph Utilities["Ajustes Finos"]
            AT["@theme directive"]
            CV["CSS Variables"]
            TU["Tailwind Utilities"]
        end
    end

    V4 --> T1 --> T2
    T2 --> TUT --> PI --> TM
    AT --> CV --> TU
    TM --> TU

    classDef layer fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#000
    classDef prime fill:#f3e5f5,stroke:#4a148c,stroke-width:2px,color:#000
    classDef utilities fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px,color:#000

    class V4,T1,T2 layer
    class TUT,PI,TM prime
    class AT,CV,TU utilities
```

No diagrama acima:

- As caixas em azul representam o sistema de integração do Tailwind CSS v4 com Vite
- As caixas em roxo representam o PrimeReact v10 no modo "styled" com tema customizado da marca
- As caixas em verde representam os utilitários Tailwind para ajustes finos e customizações pontuais

Esta arquitetura híbrida é eficiente porque:

1. **Vite Plugin**: O `@tailwindcss/vite` plugin oferece compilação mais rápida e melhor integração
2. **Styled Mode**: O PrimeReact v10 em modo "styled" fornece uma base visual consistente com o tema da marca
3. **Tema Customizado**: O tutela.css define o design system da marca Tutela Digital
4. **Ajustes Finos**: O Tailwind complementa com utilitários para customizações específicas

### Configuração Detalhada

Vamos analisar cada parte da nova configuração:

1. **vite.config.ts** (Tailwind CSS v4 integração):

```typescript
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // ... resto da configuração
});
```

O plugin `@tailwindcss/vite` substitui a configuração tradicional, oferecendo melhor performance e integração nativa.

2. **tailwind.config.js** (simplificado):

```javascript
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/primereact/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7f2ef',
          // ... escala de cores
          500: '#825b3b', // Cor principal
          // ... resto da escala
        },
      },
    },
  },
};
```

3. **src/index.css** (nova estrutura de layers):

```css
@layer tailwind-base, primereact, tailwind-utilities;

@import '../src/styles/tutela.css' layer(primereact);
@import 'primeicons/primeicons.css' layer(primereact);

@layer tailwind-base {
  @import 'tailwindcss';
}

@layer tailwind-utilities {
  /* Custom utilities */
}
```

4. **src/custom-theme.css** (design tokens com @theme):

```css
@theme {
  --color-primary: #825b3b;
  --color-primary-50: #f7f2ef;
  /* ... definições de tokens */
}

:root {
  --primary-color: #825b3b;
  /* ... variáveis CSS tradicionais */
}
``` 5. **GlobalContext.tsx** (PrimeReact v10 styled com twMerge):

```typescript
<PrimeReactProvider
  value={{
    ptOptions: {
      mergeSections: true,
      mergeProps: true,
      classNameMergeFunction: twMerge,
    },
    // Sem pt: Tailwind - usando modo styled padrão
  }}
>
```

As principais características:
- **Modo Styled**: Utiliza o tema customizado tutela.css como base
- **twMerge**: Permite mesclar classes Tailwind para ajustes finos quando necessário
- **Sem passthrough**: Componentes mantêm seus estilos padrão do tema customizado

### Processo de Personalização (PrimeReact v10 Styled + Tailwind)

Com o PrimeReact v10 no modo "styled" e Tailwind para ajustes finos:

```mermaid
flowchart LR
    subgraph Base["Sistema Base"]
        ST[PrimeReact Styled]
        TC[tutela.css Theme]
    end

    subgraph Ajustes["Ajustes Finos"]
        TW[Tailwind Utilities]
        TM[twMerge]
        CV[CSS Variables]
    end

    subgraph Resultado["Resultado Final"]
        FC[Componentes com Marca + Ajustes]
    end

    ST --> TC
    TC -->|"className adicional"| TM
    TW --> TM
    CV --> TW
    TM --> FC

    classDef base fill:#f3e5f5,stroke:#4a148c,stroke-width:2px,color:#000
    classDef ajustes fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px,color:#000
    classDef result fill:#fff3e0,stroke:#e65100,stroke-width:2px,color:#000

    class ST,TC base
    class TW,TM,CV ajustes
    class FC result
```

As principais vantagens desta abordagem híbrida:

1. **Design System Consistente**: O tutela.css garante identidade visual da marca
2. **Flexibilidade Controlada**: Tailwind para ajustes específicos sem quebrar a consistência
3. **Manutenibilidade**: Tema centralizado com possibilidade de customizações pontuais
4. **Performance**: Aproveita a otimização do PrimeReact com complementos Tailwind

### Exemplo Prático de Personalização (Styled + Tailwind)

Com a estrutura híbrida, você tem o melhor dos dois mundos:

1. **Tema Base** (tutela.css já aplicado automaticamente):

```jsx
import { Button } from 'primereact/button';

// Componente com tema da marca aplicado automaticamente
<Button label="Clique aqui" />
```

2. **Ajustes finos com Tailwind**:

```jsx
// Adicionando classes Tailwind para customizações específicas
<Button 
  label="Clique aqui"
  className="shadow-lg hover:shadow-xl transition-shadow duration-300"
/>
```

3. **Combinando design tokens**:

```css
/* Em custom-theme.css - tokens disponíveis para ambos os sistemas */
@theme {
  --color-primary: #825b3b;
  --color-primary-50: #f7f2ef;
  --color-primary-500: #825b3b;
}

:root {
  --primary-color: #825b3b; /* Usado pelo tema PrimeReact */
  --white: #f8fafc;
}
```

4. **Customização avançada quando necessário**:

```jsx
<Button 
  label="Botão Especial"
  className="!bg-gradient-to-r !from-primary-400 !to-primary-600 hover:!from-primary-500 hover:!to-primary-700"
/>
```

Note o uso de `!` para forçar classes Tailwind quando necessário sobrescrever o tema.

### Benefícios desta Abordagem Híbrida (Styled + Tailwind)

1. **Consistência de Marca**: 
   - Tema customizado tutela.css garante identidade visual consistente
   - Todos os componentes seguem automaticamente o design system da marca
   - Reduz a necessidade de estilização manual repetitiva

2. **Flexibilidade Controlada**: 
   - Tailwind disponível para ajustes específicos e casos especiais
   - twMerge permite sobrescrever estilos quando necessário
   - Mantém a base sólida sem comprometer a personalização

3. **Produtividade**: 
   - Desenvolvimento mais rápido com componentes pré-estilizados
   - Menos decisões de design necessárias
   - Foco no comportamento ao invés de aparência básica

4. **Manutenibilidade**: 
   - Mudanças globais de tema centralizadas no tutela.css
   - Customizações pontuais isoladas e identificáveis
   - Estrutura de layers organizada e previsível

5. **Performance**: 
   - CSS do tema otimizado e pré-compilado
   - Tailwind tree-shaking remove utilitários não utilizados
   - Compilação Vite otimizada para ambos os sistemas

6. **Developer Experience**: 
   - IntelliSense para classes Tailwind quando necessário
   - Componentes funcionam "out of the box" com o tema da marca
   - Curva de aprendizado reduzida para novos desenvolvedores

### Migração e Considerações

**Características da configuração atual:**

- **Modo Styled mantido**: Componentes PrimeReact mantêm seus estilos base do tema customizado
- **Tema da marca**: tutela.css define toda a identidade visual da Tutela Digital
- **Tailwind complementar**: Usado apenas para ajustes finos e utilitários específicos
- **Plugin Vite**: Integração moderna do Tailwind CSS v4 via Vite
- **Design tokens híbridos**: CSS variables para PrimeReact + @theme para Tailwind

**Vantagens desta abordagem:**

- **Menor curva de aprendizado**: Desenvolvedores não precisam conhecer toda a API de passthrough
- **Desenvolvimento mais rápido**: Componentes já vêm estilizados com a marca
- **Consistência automática**: Tema centralizado garante uniformidade visual
- **Flexibilidade sob demanda**: Tailwind disponível quando precisar de ajustes específicos

Esta configuração oferece o equilíbrio ideal entre consistência de marca, produtividade de desenvolvimento e flexibilidade para customizações pontuais, aproveitando as melhorias de performance do Tailwind CSS v4 sem abrir mão da robustez do sistema de temas do PrimeReact.
