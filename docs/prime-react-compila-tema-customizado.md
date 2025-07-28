# Build do Tema Customizado PrimeReact

Processo para compilar e aplicar o tema customizado do PrimeReact no projeto Tutela Digital.

📚 **Documentação oficial**: [PrimeReact Theming](https://primereact.org/theming/#customtheme)

## Pré-requisitos

- **Node.js** (versão 19+)
- **Git** para clonar repositórios
- **PowerShell** (Windows) ou terminal Unix

## Processo de Build

### 1. Clone e Setup do Repositório
```powershell
git clone https://github.com/primefaces/primereact-sass-theme
cd primereact-sass-theme
npm install
```

### 2. Personalização das Cores Tutela Digital
Edite o arquivo `themes/lara/lara-light/cyan/theme.scss`:

```scss
// Cores da marca Tutela Digital
$primaryColor: #825b3b !default;          // Cor principal terrosa
$primaryLightColor: #d4c4b8 !default;     // Tom claro
$primaryDarkColor: #6b4a2f !default;      // Tom escuro  
$primaryDarkerColor: #543a24 !default;    // Tom mais escuro
$primaryTextColor: #ffffff !default;       // Texto em botões primários

// Estados de interação
$highlightBg: #f5f1ed !default;                      // Fundo de destaque suave
$highlightTextColor: $primaryDarkerColor !default;   // Texto destacado
$highlightFocusBg: rgba($primaryColor, 0.24) !default; // Foco/hover

// Importações obrigatórias
@import "../_variables";
@import "./_fonts";
@import "../../../../theme-base/_components";
@import "../_extensions";
```

### 3. Compilação
```powershell
# Windows
./build.bat

# Linux/macOS  
./build.sh
```

### 4. Integração no Projeto
1. **Localize o arquivo compilado**: `themes/lara/lara-light/cyan/theme.css`
2. **Copie para o projeto**: `src/styles/tutela.css`
3. **Importe no projeto**:

```typescript
// main.tsx ou App.tsx
import 'src/styles/tutela.css';
import 'primeicons/primeicons.css';
```

## Validação

Após aplicar o tema, verifique se:
- ✅ Botões primários usam a cor `#825b3b`
- ✅ Estados de hover/focus estão consistentes
- ✅ Componentes PrimeReact (Calendar, Dropdown) seguem o tema
- ✅ Contraste de texto está adequado

## Dicas de Desenvolvimento

- **Teste localmente** antes de aplicar em produção
- **Documente alterações** feitas no arquivo SCSS
- **Mantenha backup** do tema anterior
- **Valide acessibilidade** após mudanças de cor

---

**⚠️ Importante**: Sempre teste o tema em diferentes componentes PrimeReact antes de fazer deploy.

### ⚠️ Obs: Este processo deve ser realizado sempre que houver atualizações no primereact ou no tema customizado.

