# Instruções de Desenvolvimento - Tutela Contracts Frontend

## UI e Design System

- Use PrimeReact como framework de UI e Design System principal
- Faça pequenos ajustes de UI com Tailwind CSS
- Sempre prefira componentes do PrimeReact ao invés de criar do zero

## TypeScript e React

- Todos os componentes devem ser escritos em TypeScript
- Evite usar `any`, prefira tipos mais específicos
- Componentes muito grandes devem ser divididos em componentes menores
- Extraia lógicas complexas para hooks personalizados

## Gerenciamento de Estado e Dados

- Use Zustand para state management global
- Use React Query (@tanstack/react-query) para data fetching e cache
- Para validação de formulários, use Zod + React Hook Form

## Estrutura de Arquivos e Imports

- Organize features em pastas com: components/, hooks/, store/, schemas/, validators/
- Use barrel exports (index.ts) para facilitar imports
- Mantenha hooks customizados na pasta hooks/ da feature ou global
- Use o path alias @ para imports (ex: @/components, @/hooks)

## Padrões de Código

- Use o hook useToast personalizado para notificações
- Para modais, use Nice Modal React (@ebay/nice-modal-react)
- Prefira async/await ao invés de .then() para promises
- Respeite as configurações do Prettier e ESLint definidas no projeto
