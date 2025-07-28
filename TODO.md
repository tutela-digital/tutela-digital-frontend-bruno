# Arquivos para apagar

- /src/features/Login/components/Button.tsx (Ainda em uso)
- /src/features/Login/components/Input.tsx (Ainda em uso)

## Bibliotecas para desinstalar

- react-input-mask (Tem no primereact)
- react-icons (Tem no primereact)
- lucide-react (Tem no primereact)
- input-otp (Tem no primereact)

## Mesclar funcionalidades/componentes

- /src/features/Login/components/CertificateSelectorModal.tsx(+complementos)
- /src/features/Cadastro/components/SelecionarCert.tsx(+complementos)

## Revisar pastas /src/components e /src/shared

Ambas as pastas tem componentes customizados que podem ter sido substituidos por componentes do primereact.


## Refatoração recomendada para hooks de Register

### ✅ Hooks críticos (🔴)

#### 2. useWizard.ts (🟠) 
Observações: O componente que utiliza este hook será refatorado e pode alterar toda estrutura do hook. O hook será refatorado junto com o componente.

**Problemas:**
- Múltiplas responsabilidades: gerencia steps, userId, planId, plan, temporaryLogin
- Muitos estados relacionados, lógica de navegação misturada com armazenamento de dados
**Refatoração:**
- Usar useReducer para consolidar estados relacionados
- Separar lógica de dados do wizard


#### 7. useScrollDetection.ts (opcional)

Observações: O componente que utiliza este hook será refatorado e pode alterar toda estrutura do hook. O hook será refatorado junto com o componente.

**Problema:**
- Lógica específica misturada com DOM (querySelector)
**Refatoração:**
- Extrair lógica de scroll para função utilitária mais genérica
