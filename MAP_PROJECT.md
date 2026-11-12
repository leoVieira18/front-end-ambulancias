# Instalação & Mapeamento de Projeto Vue 3 (Vite)

Ao mapear este projeto, ignore diretórios de assets estáticos (`public/`, `publico/`), dependências compiladas (`node_modules/`, `dist/`) e arquivos de lock (`yarn.lock`, `package-lock.json`).

## Estágios de Análise Profunda

### 1. Core Config & Dependências
- Analise a estrutura base em `package.json` (apenas dependências principais e scripts) e `vite.config.js`.
- Verifique aliases de caminho configurados no `vite.config.js` ou `tsconfig.json` / `jsconfig.json` (ex: `@/`).

### 2. Mapeamento da Aplicação Vue (`src/`)
Foque toda a leitura na estrutura da pasta `src/`:
- **Ponto de Entrada:** Read `src/main.js` (ou `main.ts`) e `src/App.vue`.
- **Roteamento:** Mapeie rotas em `src/router/` ou `src/routes/`.
- **Gerenciamento de Estado:** Mapeie stores em `src/stores/` ou `src/store/` (Pinia / Vuex).
- **Componentes:** Estrutura de `src/components/` e páginas/views em `src/views/` ou `src/pages/`.
- **Serviços / API:** Chamadas HTTP em `src/services/`, `src/api/` ou `src/composables/`.

### 3. Output Esperado
Gere um resumo em `docs/ARCHITECTURE.md` com:
1. **Tech Stack Base:** Versões do Vue, Router, Pinia/Vuex, bibliotecas de UI (Tailwind, Element Plus, Vuetify, etc.).
2. **Mapa de Rotas e Telas:** Principais visões da aplicação e fluxos de usuário.
3. **Fluxo de Dados & APIs:** Como os componentes consomem as APIs/Stores.
4. **Inventário dos Arquivos-Chave:** Os 10 principais componentes e composables do sistema.