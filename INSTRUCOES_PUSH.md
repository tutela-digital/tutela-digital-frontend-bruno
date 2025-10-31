# Instruções para fazer Push e criar PR

## Passo 1: Criar Personal Access Token no GitHub

1. Acesse: https://github.com/settings/tokens/new
2. Dê um nome: "Tutela Digital Frontend Development"
3. Marque as permissões:
   - ✅ `repo` (Full control of private repositories)
4. Clique em "Generate token"
5. **COPIE O TOKEN** (você só verá uma vez!)

## Passo 2: Fazer Push da Branch

### Opção A: Usando token na URL (seguro)
Quando o git pedir credenciais:
- **Username:** seu username do GitHub
- **Password:** cole o token que você copiou

### Opção B: Usando token diretamente no comando
```bash
git push -u https://SEU_TOKEN@github.com/tutela-digital/tutela-digital-frontend.git fix/vite-node18-compatibility
```
(Substitua SEU_TOKEN pelo token real)

### Opção C: Usar GitHub Desktop (se instalado)
1. Abra o GitHub Desktop
2. Vá em Repository > Push origin
3. Use suas credenciais do GitHub

## Passo 3: Criar Pull Request

Após o push bem-sucedido:

1. Acesse: https://github.com/tutela-digital/tutela-digital-frontend
2. Você verá uma mensagem sugerindo criar PR da branch `fix/vite-node18-compatibility`
3. Clique em "Compare & pull request"

**Título:**
```
fix: Compatibilidade Vite com Node.js 18
```

**Descrição:**
```markdown
## Descrição
Resolve problema de compatibilidade do Vite 7.0.5 com Node.js 18.17.0

## Mudanças
- Downgrade do Vite de ^7.0.5 para ^6.0.0
- Corrigido caminho da imagem illustration.svg no Login (de `./` para `/`)
- Removidos imports e comentários temporários do mkcert no vite.config.ts

## Problema resolvido
- **Erro:** `TypeError: crypto.hash is not a function`
- **Causa:** Vite 7.0.5 requer Node.js 19.0.0+
- **Solução:** Downgrade para Vite 6.4.1 compatível com Node.js 18.17.0

## Como testar
1. Executar `npm run dev`
2. Servidor deve iniciar na porta 5173 sem erros
3. Página de login deve carregar corretamente
```

## Status Atual

✅ Branch criada: `fix/vite-node18-compatibility`
✅ Commit criado: `f6bad20`
✅ Arquivos prontos para push

⏳ **Próximo passo:** Criar token e fazer push

