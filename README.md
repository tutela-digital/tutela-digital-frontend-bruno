# Tutela Digital - Frontend

## Visão Geral

- Nome do projeto: Tutela Digital
- Descrição: A Tutela Digital oferece soluções digitais inovadoras para segurança de informações e gerenciamento de arquivos digitais imutáveis utilizando tecnologia Blockchain.

## Pré-requisitos

- Node.js 18.x
- npm 

## Início Rápido

1. Clone o repositório
```bash
git clone [url-do-repositorio]
cd tutela-digital-frontend
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. Inicie o projeto
```bash
npm run dev
```

## Tecnologias Utilizadas

- Framework: React
- Linguagem: TypeScript
- Gerenciador de pacotes: Vite
- Outras tecnologias:
  - @ebay/nice-modal-react: Biblioteca de modais
  - @hookform/resolvers: Resolvedores para validação de formulários
  - @tanstack/react-query: Gerenciamento de estado e cache de dados
  - axios: Cliente HTTP
  - class-variance-authority: Utilitário para estilização condicional
  - clsx: Utilitário para composição de classes CSS
  - date-fns: Manipulação de datas
  - input-otp: Componente para entrada de códigos OTP
  - jwt-decode: Decodificação de tokens JWT
  - lucide-react: Biblioteca de ícones
  - motion: Biblioteca de animações
  - react-day-picker: Componente de calendário
  - react-dropzone: Upload de arquivos
  - react-hook-form: Gerenciamento de formulários
  - react-icons: Biblioteca de ícones
  - react-input-mask: Máscaras de input
  - react-router-dom: Roteamento
  - tailwindcss: Framework de CSS
  - zod: Validação de schemas
  - zustand: Gerenciamento de estado global

## Estrutura do Projeto
```
src/
├── components/     # Componentes reutilizáveis
│   ├── spinner.tsx
│   └── ui/         # Componentes base UI (chadcn/ui)
│
├── contexts/       # Contextos React para estado global
│
├── features/       # Módulos da aplicação organizados por funcionalidade
│   ├── Cadastro/
│   ├── Home/
│   ├── Login/
│   └── ValidaArquivos/
│
├── hooks/          # Hooks React customizados
│
├── infra/          # Configurações de infraestrutura (react-router-dom e react-query)
│
├── lib/            # Utilitários e funções auxiliares
│   
├── services/       # Integrações com APIs
│
├── shared/         # Componentes e utilitários compartilhados
│
├── utils/          # Funções utilitárias
│
└── App.tsx         # Componente raiz
```

## Arquitetura de Estilos
A arquitetura de estilos segue o padrão de design system do PrimeReact com ajustes finos do Tailwind CSS. Para entender melhor, consulte a documentação de setup do projeto  [AQUI](./docs/styling-architecture.md)

## Padrões de Desenvolvimento

### Branches
- `main`: Produção
- `develop`: Desenvolvimento
- `feature/*`: Novas funcionalidades
- `hotfix/*`: Correções urgentes

### Commits
Seguimos o padrão Conventional Commits:
```
feat: nova funcionalidade
fix: correção de bug
docs: atualização de documentação
style: formatação de código
refactor: refatoração de código
test: adição/modificação de testes
```

Veja mais sobre o padrão Conventional Commits [AQUI](https://github.com/iuricode/padroes-de-commits)

## Testes
Ainda não implementado

## Deploy
O deploy em desenvolvimento é feito automaticamente através de um pipeline do GitHub Actions quando há um push na branch `develop`. O processo inclui:

1. Configuração do ambiente com Node.js 18.x
2. Instalação das dependências com `npm ci`
3. Build do projeto com `npm run build:dev`
4. Deploy dos arquivos para um bucket S3 da AWS
5. Invalidação do cache do CloudFront para atualizar o CDN

O pipeline utiliza secrets do GitHub para gerenciar as credenciais AWS e configurações do ambiente de desenvolvimento de forma segura.

## Ambiente de Desenvolvimento
 O ambiente de desenvolvimento é feito através de um pipeline do GitHub Actions quando há um push na branch `develop`. Após o deploy, o ambiente fica disponível em [Tutela Digital](https://app-stage.tuteladigital.com.br).


## Protótipo

Todo protótipo está disponível no [Figma](https://www.figma.com/design/V18gaIGHmjzut6tK62GyOm/React-Design-System?node-id=7946-31667&t=iAz8UxkkXtKDEvGP-0).


## Documentações externas

- Documentação arquitetural do projeto (Pode ser necessário solicitar acesso) [Google Docs](https://docs.google.com/document/d/1KiFWvMtlR1VsU8tKosj7UTmIpBMx9KAhpCeFFI51lZE/edit?tab=t.0#heading=h.9f6rnbqkcvpe). 
- Documentação da extensão [Bry](https://api-assinatura.bry.com.br/api-assinatura-digital#servico-assinatura-cms)
  - login: **rodolfo.ramos.tut**
  - senha: **[solicitar senha ao Rodolfo]**

## Backlog

O backlog do projeto está disponível na aba `project` do repositório.

## Contribuição

1. Crie uma branch a partir de `develop`
2. Faça suas alterações seguindo os padrões do projeto
3. Teste suas alterações
4. Submeta um Pull Request

## Suporte

Para questões técnicas ou acesso às documentações, contate:
- Tech Lead: Rodolfo Ramos
- Product Owner: Rodolfo Ramos
- Frontend: Diogo Saucedo

