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

### Hooks críticos (🔴) – Refatoração urgente

#### 1. useBrowser.ts
**Problemas:**
- Múltiplas responsabilidades: busca IP, geolocalização, info do navegador, tratamento de erro
- Lógica complexa misturada (navigator, fetch, geolocation, toast)
- Testabilidade ruim: precisa mockar navigator, fetch, geolocation e toast
**Refatoração:**
- Dividir em hooks menores: useBrowserInfo, useUserLocation, useUserIP, e um hook orquestrador

#### 2. useWizard.ts
**Problemas:**
- Múltiplas responsabilidades: gerencia steps, userId, planId, plan, temporaryLogin
- Muitos estados relacionados, lógica de navegação misturada com armazenamento de dados
**Refatoração:**
- Usar useReducer para consolidar estados relacionados
- Separar lógica de dados do wizard

### Hooks com prioridade alta (🟠)

#### 3. useScheduling.ts
**Problemas:**
- Query de dados, mutation, formatação de datas e gerenciamento de modal no mesmo hook
- Lógica de data, API calls e UI state misturados
- Dependências complexas (auth, wizard, toast, modal)
**Refatoração:**
- Separar em useAvailableSlots (query), useScheduleAppointment (mutation) e mover lógica de data para utils

### Hooks com prioridade média (🟡)

#### 4. usePlanSelection.ts
**Problemas:**
- Estado local, lógica de negócio, handlers de eventos e side effects misturados
- useEffect para tratamento de erro (poderia ser tratado na query)
- Lógica de validação misturada
**Refatoração:**
- Mover validação para um validator
- Remover useEffect e tratar erro na query
- Separar handlers de evento

#### 5. usePayment.ts
**Problemas:**
- Transformação complexa de dados no mutationFn
- Lógica de negócio misturada (formatação, API call, navegação)
- Dependência forte do wizard
**Refatoração:**
- Extrair buildPaymentPayload para utils
- Separar navegação da mutation

#### 6. useRegisterPersonalData.ts
**Problemas:**
- Transformação complexa de dados (CNPJ/CPF, data)
- Múltiplas responsabilidades: validação, transformação, API call, error handling
**Refatoração:**
- Extrair transformações para utils
- Separar lógica de CNPJ/CPF

#### 7. useScrollDetection.ts (opcional)
**Problema:**
- Lógica específica misturada com DOM (querySelector)
**Refatoração:**
- Extrair lógica de scroll para função utilitária mais genérica
