# Design System Tutela Digital

Sistema de assinatura digital com **PrimeReact + TailwindCSS**. Tom terroso transmite confiança e profissionalismo.

## Paleta Principal

- **primary-500**: `#825b3b` - Cor principal (botões, links)
- **primary-50/100**: Fundos suaves (`#f7f2ef`, `#e9dbd3`)
- **primary-700/800**: Títulos escuros (`#553523`, `#3e2217`)
- **Neutros**: white `#f8fafc`, slate-600/700 (textos), green-500/red-500 (estados)

## Padrões Essenciais

```jsx
// Botões (usar classes CSS custom)
<Button className="primary-button px-6 py-3 rounded-lg">
<Button className="secondary-button px-6 py-3 rounded-lg">

// Cards
<div className="bg-white shadow-md rounded-xl border border-slate-200 p-6">
<div className="bg-primary-50 border border-primary-200 p-6"> // destaque

// Tipografia
<h1 className="text-3xl font-bold text-primary-800">     // título página
<h2 className="text-xl font-semibold text-primary-700">  // seção
<p className="text-slate-600 leading-relaxed">           // corpo

// Inputs (usa CSS custom para focus)
<input className="px-4 py-3 border border-slate-300 rounded-lg">
```

## Regras Rápidas

1. **Espaçamento**: múltiplos de 4 (p-4, p-6, gap-4)
2. **Transições**: `transition-all duration-200` sempre
3. **Containers**: `max-w-4xl mx-auto`
4. **Mobile-first**: sm:, md:, lg:
5. **Acessibilidade**: text-primary-700/800 em fundos claros

**Objetivo**: Interface que inspira **confiança para assinatura digital**.
