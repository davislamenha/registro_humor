# Registro de Humor Semanal

Aplicação web para registro semanal de humor (TCC), com persistência em **localStorage** (chave `humor_data`, mesma lógica de chave por semana do protótipo `registro_humor_semanal.html`).

## Requisitos

- [Node.js](https://nodejs.org/) 20+ (inclui `npm`)

## Como executar

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal (em geral `http://localhost:5173`).

## Build para produção

```bash
npm run build
npm run preview
```

Os arquivos estáticos ficam em `dist/` e podem ser servidos por qualquer host estático.

## Estrutura

- `src/components/` — UI em componentes React reutilizáveis
- `src/hooks/useHumorApp.ts` — estado da aplicação e ações (semana, humor, sono, textos)
- `src/services/moodStorage.ts` — leitura/gravação e validação do `localStorage`
- `src/utils/week.ts` — cálculo da semana (segunda a domingo) e resumos
- `src/types/` — tipos TypeScript
- `src/styles/global.css` — estilos globais responsivos (Grid, Flexbox, media queries)

## Protótipo legado

O arquivo `registro_humor_semanal.html` é o protótipo original em um único arquivo; o app principal está na stack Vite + React + TypeScript.
