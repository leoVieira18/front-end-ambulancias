---
name: ambulancias-context-map
description: >-
  Mapa rápido de arquivos, arquitetura e regras de higiene de contexto do projeto
  Front-end Ambulâncias (SMS-Rio). Use esta skill antes de pesquisar arquivos no
  repositório para localizar imediatamente componentes, modais e stores sem ler
  pastas ignoradas (.gitignore / .antigravityignore) ou arquivos legados.
---

# Mapa Rápido & Higiene de Contexto — Front-end Ambulâncias

Use este guia como índice direto para navegar no código-fonte sem precisar varrer a árvore de diretórios.

## 1. Higiene de Contexto (O que NUNCA ler ou indexar)

Em conformidade com [`.gitignore`](../../../.gitignore) e [`.antigravityignore`](../../../.antigravityignore), **ignore sempre**:
- **Builds e Dependências**: `node_modules/`, `dist/`, `dist-ssr/`, `coverage/`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`.
- **Estáticos, Mídias e Legado PHP**: `public/`, `publico/`, `*.php` (ex.: `publico/controller/listarSessao.php`), `*.png`, `*.jpg`, `*.jpeg`, `*.svg`, `*.ico`.
- **Ambiente e IDE**: `.env`, `*.local`, `*.log`, `.vscode/`, `.idea/`, `.git/`, `cypress/videos/`, `cypress/screenshots/`.
- **Arquivos Depreciados/Cópias dentro de `src/`** (não utilizados pelas rotas ativas):
  - `src/components/cadastro/motoristaDeprecated/`
  - `src/components/cadastro/equipe/ListarProfissionalOld.vue`
  - `src/components/modals/modalRegular copy.vue`
  - `src/components/regularSolicitacao/modais/Regular.vue` (substituído por `src/components/modals/modalRegular.vue`)

---

## 2. Índice Direto por Funcionalidade (`src/`)

### Core, Layout e Utilitários
| Responsabilidade | Arquivo Exato |
| :--- | :--- |
| Bootstrap da app, componentes globais e diretiva `v-uppercase` | `src/main.js` |
| Layout raiz, WebSocket init, pre-load de selects e modais globais de erro/sucesso | `src/App.vue` |
| Cabeçalho, Rodapé, Spinner Global e Título de Seção | `src/components/layout/AppHeader.vue`, `AppFooter.vue`, `Loading.vue`, `Titulo.vue` |
| Menus de Navegação (Desktop e Mobile) filtrados por `pamb` | `src/components/layout/navbar/MainNavbar.vue`, `MobileNavbar.vue` |
| Conversão JSON -> `FormData` e Formatadores/Status Globais | `src/utils/formdata.js`, `src/utils/formatters.js` |
| Exportação para Excel (`.xls`), Paginação e Modais Compartilhados | `src/components/shared/Excel.vue`, `Paginate.vue`, `FilterButtons.vue`, `ModalChat.vue`, `ModalCancelarSolicitacao.vue`, `ModalDadosClinicos.vue`, `ModalTimeline.vue` |

### Módulos de Negócio (Views e Modais Ativos)
| Módulo | Views Principais | Modais / Subcomponentes Ativos |
| :--- | :--- | :--- |
| **Home & Acesso** | `src/components/Home.vue`<br>`src/components/NaoAutorizado.vue` | Cards da Home filtrados por `baseStore.usuario.pamb`. |
| **Solicitar Ambulância** | `src/components/solicitarAmbulancia/SolicitarAmbulancia.vue`<br>`src/components/solicitarAmbulancia/VagaZero.vue`<br>`src/components/solicitarAmbulancia/SolicitarAgendamento.vue` | `src/components/modals/modalUnidadeSolicitante.vue` |
| **Regular Solicitação** | `src/components/regularSolicitacao/RegularSolicitacao.vue`<br>`src/components/regularSolicitacao/VagaZero.vue`<br>`src/components/regularSolicitacao/Agendamento.vue` | `src/components/shared/SolicitacaoTable.vue`<br>`src/components/modals/modalRegular.vue`<br>`src/components/regularSolicitacao/modais/DadosClinicos.vue`<br>`src/components/regularSolicitacao/modais/Timeline.vue` |
| **Autorizar / Disparo (Central)** | `src/components/autorizarLiberacao/AutorizarLiberacao.vue`<br>`src/components/autorizarLiberacao/VagaZero.vue`<br>`src/components/autorizarLiberacao/Agendamento.vue`<br>`src/components/autorizarLiberacao/Hoje.vue`<br>`src/components/autorizarLiberacao/Tempos.vue`<br>`src/components/autorizarLiberacao/TemposAgendamento.vue` | `src/components/autorizarLiberacao/modais/Disparar.vue`<br>`src/components/autorizarLiberacao/modais/DispararAgendamento.vue`<br>`src/components/autorizarLiberacao/modais/DadosClinicos.vue`<br>`src/components/autorizarLiberacao/modais/DadosSolicitacao.vue` |
| **Acompanhar Solicitação** | `src/components/acompanhar/Acompanhar.vue`<br>`src/components/acompanhar/solicitacao/VagaZero.vue`<br>`src/components/acompanhar/solicitacao/Agendamento.vue` | Reutiliza `src/components/shared/SolicitacaoTable.vue`<br>`src/components/acompanhar/solicitacao/modais/DadosClinicos.vue`<br>`src/components/acompanhar/solicitacao/modais/Timeline.vue` |
| **Cadastro de Frota e Equipe** | `src/components/cadastro/ambulancia/Cadastro.vue`<br>`src/components/cadastro/ambulancia/CadastroAmbulancia.vue`<br>`src/components/cadastro/ambulancia/ListarAmbulancia.vue`<br>`src/components/cadastro/ambulancia/AtualizacaoDiaria.vue`<br>`src/components/cadastro/equipe/Equipe.vue`<br>`src/components/cadastro/equipe/CadastroProfissional.vue`<br>`src/components/cadastro/equipe/ListarProfissional.vue` | `src/components/cadastro/equipe/modais/EditarProfissional.vue` |
| **Desbloqueio & Histórico** | `src/components/cadastro/desbloquear/DesbloquearSolicitacao.vue`<br>`src/components/historico/vagaZero/historicoVagazero.vue`<br>`src/components/historico/agendamento/historicoAgendamento.vue` | Exportação via `src/components/shared/Excel.vue` |

---

## 3. Documentação Arquitetural Completa
Para detalhes adicionais sobre versões de pacotes e visão geral, consulte [`docs/ARCHITECTURE.md`](../../../docs/ARCHITECTURE.md).
