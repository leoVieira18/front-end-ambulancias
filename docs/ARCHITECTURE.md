# Arquitetura do Sistema — Front-end Ambulâncias (SMS-Rio)

Este documento descreve a arquitetura técnica, o mapeamento de rotas e perfis de acesso, o fluxo de dados (stores, APIs e WebSocket) e o inventário dos arquivos-chave da aplicação **Front-end Ambulâncias**, conforme especificado em [`MAP_PROJECT.md`](../MAP_PROJECT.md).

---

## 1. Tech Stack Base

A aplicação é uma Single Page Application (SPA) construída em **Vue 3** utilizando a Composition API (`<script setup>`) e empacotada com **Vite**.

### 1.1. Frameworks e Core
| Pacote | Versão (`package.json`) | Papel na Arquitetura |
| :--- | :--- | :--- |
| `vue` | `^3.3.4` | Framework reativo principal (Composition API / `<script setup>`). |
| `vite` | `^6.2.1` | Bundler e servidor de desenvolvimento rápido (`@vitejs/plugin-vue` `^5.2.1`, `vite-plugin-vue-devtools` `^8.1.2`). |
| `vue-router` | `^4.2.4` | Roteamento SPA utilizando `createWebHashHistory()` (URLs baseadas em `#`). |
| `pinia` | `^2.1.4` | Gerenciamento de estado global modularizado por domínio. |
| `axios` | `^1.4.0` | Cliente HTTP configurado em 3 instâncias distintas (`src/axios/`). |
| `jwt-decode` | `3.1.2` | Decodificação de token JWT utilizado no fluxo de autenticação em ambiente de desenvolvimento. |

### 1.2. UI, Componentes Visuais e Estilização
| Pacote | Versão | Uso no Projeto |
| :--- | :--- | :--- |
| `bootstrap` / `bootstrap-icons` | `^5.3.1` / `^1.10.5` | Grid layout, tabelas, botões, badges, popovers e ícones em toda a aplicação. |
| `vue-modality-v3` | `^2.0.4` | Componente global de modais (`<VueModality>` / `<vue-modality>`), usado para diálogos operacionais e alertas globais de sucesso/erro. |
| `@vuepic/vue-datepicker` | `^12.1.0` | Seletor de data e hora (`<VueDatePicker>`) usado nos filtros de histórico e formulários de agendamento. |
| `vue3-basic-autocomplete` | `^1.0.0` | Autocomplete assíncrono/local (`<vue3-basic-autocomplete>`) para busca de CID-10 e Unidades de Saúde (CNES). |
| `vue-multiselect` | `^3.1.0` | Seleção múltipla/customizada em formulários. |
| `floating-vue` / `v-tooltip` | `^5.2.2` / `^1.1.6` | Exibição de tooltips informativos em ícones de status e ações nas tabelas. |

### 1.3. Validação, Máscaras e Utilitários
| Pacote | Versão | Uso no Projeto |
| :--- | :--- | :--- |
| `@vuelidate/core` & `@vuelidate/validators` | `^2.0.3` | Validação reativa de formulários complexos (Vaga Zero, Agendamento, Cadastro de Ambulância e Profissional). |
| `maska` | `^2.1.10` | Diretiva `v-maska` para máscaras de CPF, CNS, telefone, placa, pressão arterial (PA), temperatura e peso. |
| `moment` & `date-fns` | `^2.30.1` / `^4.1.0` | Formatação de datas/horas, cálculo de estimativa de chegada (HEC), atraso e tempo decorrido. |
| `jspdf` & `html2canvas` | `^4.2.1` / `^1.4.1` | Exportação da Timeline da solicitação em arquivo PDF (`Timeline.vue`). |
| `downloadjs` | `^1.4.7` | Download de relatórios exportados em formato `.xls`/CSV (`Excel.vue`). |

### 1.4. Geolocalização, Mapas e Roteirização
- **Leaflet (`leaflet` `^1.9.4`, `@vue-leaflet/vue-leaflet` `^0.10.1`, `vue3-leaflet` `^1.0.50`, `leaflet-routing-machine` `^3.2.12`)**: Utilizado nos modais de disparo (`Disparar.vue`, `DispararAgendamento.vue`, `Regular.vue`, `Map.vue`) em conjunto com a API da **OpenRouteService** (`https://api.openrouteservice.org/v2/directions/driving-car`) para traçar rotas e calcular distância/tempo estimado entre a base da ambulância, unidade solicitante e unidade executante.
- **Google Maps (`@googlemaps/js-api-loader` `^1.16.8`, `vue3-google-map` `^0.27.2`)**: Utilizado em `src/components/modals/modalRegular.vue` via `DirectionsService` e `DirectionsRenderer` (chave `VITE_GMAPS_API_KEY`) para exibir o trajeto no mapa durante a regulação.

### 1.5. Configuração de Build (`vite.config.js`) e Inicialização (`src/main.js`)
- **Base Path Dinâmico**: `base: process.env.NODE_ENV === 'production' ? './' : '/'`, permitindo hospedar o build de produção em subdiretórios do servidor web.
- **Path Alias**: `@` mapeado para `./src` via `fileURLToPath(new URL('./src', import.meta.url))`.
- **Diretivas e Componentes Globais (`src/main.js`)**:
  - Registra globalmente `<VueModality>`, `<VueDatePicker>` e `< Vue3BasicAutocomplete >`.
  - Define a diretiva customizada global `v-uppercase`, que converte automaticamente a entrada de `<input>` e `<textarea>` para letras maiúsculas e dispara um evento `input` nativo para manter a sincronia com `v-model`.

---

## 2. Mapa de Rotas e Telas

O roteador está definido em [`src/router/index.js`](../src/router/index.js) usando `createWebHashHistory()` e protegido por guardas de navegação em [`src/router/router-guard.js`](../src/router/router-guard.js).

### 2.1. Autenticação e Controle de Acesso (`router-guard.js`)
Antes de cada rota (`router.beforeEach`), a guarda `checkAuth` executa:
1. **Ambiente de Desenvolvimento (`import.meta.env.MODE == "development"`)**:
   - Se a sessão ainda não estiver carregada na `baseStore`, realiza um `POST` para `import.meta.env.VITE_URL` usando `axiosRoot` com `VITE_CPF`, `VITE_SENHA` e `VITE_CNES`.
   - Decodifica o JWT retornado com `jwt-decode`, armazena os dados em `baseStore.usuario` e define `baseStore.usuarioGestao = true` quando `tipo_unidade == 7` ou `cnes` for `'5462886'` ou `'7106513'`.
2. **Ambiente de Produção**:
   - Consulta `GET publico/controller/listarSessao.php` via `axiosRoot`.
   - Caso `user.status` seja falso, redireciona o navegador para `/login` na plataforma principal (`window.location.href = window.location.origin + "/login"`).
3. **Validação de Perfil (`pamb`)**:
   - O campo `baseStore.usuario.pamb` identifica o perfil de acesso do usuário no módulo de Ambulâncias. Caso não exista (`!user.pamb`), o usuário é redirecionado para `/naoautorizado`.
   - Além do guard global, cada rota possui um `beforeEnter` específico que valida se `baseStore.usuario.pamb` pertence à lista de perfis permitidos.

### 2.2. Matriz de Rotas e Permissões (`pamb`)

| Rota (Hash) | Nome da Rota | Componente Principal | Perfis Permitidos (`pamb`) | Descrição / Fluxo da Tela |
| :--- | :--- | :--- | :---: | :--- |
| `/` | `home` | [`src/components/Home.vue`](../src/components/Home.vue) | `1` a `9` | Dashboard inicial com atalhos em cards exibidos dinamicamente conforme o perfil `pamb` do usuário logado. |
| `/solicitarVagaZero` | `solicitar` | [`src/components/solicitarAmbulancia/SolicitarAmbulancia.vue`](../src/components/solicitarAmbulancia/SolicitarAmbulancia.vue) | `1, 4, 7, 9` | Formulário de solicitação de ambulância de urgência (**Vaga Zero**), com consulta automática de paciente no CADWEB (CPF/CNS), dados clínicos, sinais vitais, suporte ventilatório e protocolo Cegonha Carioca. |
| `/solicitarAgendamento` | `solicitarAgendamento` | [`src/components/solicitarAmbulancia/SolicitarAgendamento.vue`](../src/components/solicitarAmbulancia/SolicitarAgendamento.vue) | `4, 7, 9` | Formulário de solicitação de **Agendamento** de ambulância (transferências programadas, exames, alta ou retorno), incluindo informações de precaução, equipamentos, suporte e acamado. |
| `/regular` | `regular` | [`src/components/regularSolicitacao/RegularSolicitacao.vue`](../src/components/regularSolicitacao/RegularSolicitacao.vue) | `3, 7, 9` | Painel do Médico Regulador com abas **Vaga Zero** e **Agendamento**. Permite analisar dados clínicos, conversar via chat com a unidade solicitante, definir/alterar unidade executante, alterar tipo de ambulância/urgência, colocar em regulação, autorizar liberação ou cancelar. |
| `/autorizar` | `autorizar` | [`src/components/autorizarLiberacao/AutorizarLiberacao.vue`](../src/components/autorizarLiberacao/AutorizarLiberacao.vue) | `4, 9` | Painel da Central de Operações/Frota com abas **Vaga Zero**, **Agendamento**, **Agendamentos do Dia** (`Hoje.vue`) e **Tempos** (`Tempos.vue` / `TemposAgendamento.vue`). Permite despachar ambulâncias/equipes no mapa e registrar os horários de saída/chegada de cada etapa da viagem. |
| `/acompanhar/acompanharSolicitacao` | `acompanharSolicitacao` | [`src/components/acompanhar/Acompanhar.vue`](../src/components/acompanhar/Acompanhar.vue) | `1, 2, 5, 6, 8, 9` | Painel de acompanhamento para unidades solicitantes/executantes com abas **Vaga Zero** e **Agendamento**, chat em tempo real com a regulação, visualização de dados da ambulância despachada e exportação da Timeline em PDF. |
| `/cadastro/equipe` | `equipe` | [`src/components/cadastro/equipe/Equipe.vue`](../src/components/cadastro/equipe/Equipe.vue) | `4, 9` | Gestão de profissionais (motoristas, médicos, enfermeiros e técnicos de enfermagem): cadastro (`CadastroProfissional.vue`), listagem, ativação/inativação e edição (`ListarProfissional.vue`, `EditarProfissional.vue`). |
| `/cadastro/ambulancia` | `ambulancia` | [`src/components/cadastro/ambulancia/Cadastro.vue`](../src/components/cadastro/ambulancia/Cadastro.vue) | `4, 9` | Gestão de frota: cadastro de ambulâncias (`CadastroAmbulancia.vue`), listagem/status (`ListarAmbulancia.vue`) e montagem de equipes no plantão diário (`AtualizacaoDiaria.vue`). |
| `/cadastro/desbloquear` | `desbloquear` | [`src/components/cadastro/desbloquear/DesbloquearSolicitacao.vue`](../src/components/cadastro/desbloquear/DesbloquearSolicitacao.vue) | `9` | Destrava solicitações que ficaram presas no status `8` ("Em Regulação") caso o regulador tenha fechado a janela sem concluir. |
| `/historico/vagazero` | `historicoVagaZero` | [`src/components/historico/vagaZero/historicoVagazero.vue`](../src/components/historico/vagaZero/historicoVagazero.vue) | `9` | Consulta histórica paginada de solicitações Vaga Zero com filtros por período, status, unidade, paciente, tipo de ambulância e exportação para Excel (`.xls`). |
| `/historico/agendamento` | `historicoAgendamento` | [`src/components/historico/agendamento/historicoAgendamento.vue`](../src/components/historico/agendamento/historicoAgendamento.vue) | `9` | Consulta histórica paginada de solicitações de Agendamento com filtros avançados e exportação para Excel (`.xls`). |
| `/naoautorizado` | `naoautorizado` | [`src/components/NaoAutorizado.vue`](../src/components/NaoAutorizado.vue) | Qualquer | Tela exibida quando o usuário tenta acessar uma rota sem permissão ou funcionalidade ainda não liberada. |

### 2.3. Ciclo de Vida de uma Solicitação (`statusSolicitacao`)
As telas de Regulação, Autorização/Disparo, Acompanhamento e Histórico operam sobre uma máquina de estados numérica compartilhada:
- **`0` — Cancelado**: Solicitação cancelada pelo regulador ou solicitante.
- **`1` — Aguardando Regulação / Liberação**: Solicitação recém-criada aguardando análise médica.
- **`8` — Em Regulação**: Solicitação bloqueada temporariamente por um médico regulador em análise ativa.
- **`2` — Aguardando Disparo de Ambulância**: Regulação médica aprovada; aguardando a Central vincular uma equipe/ambulância e disparar.
- **`3` — A Caminho da Solicitante**: Ambulância disparada pela Central; aguardando registro de chegada na unidade solicitante (`idEtapa: 1`).
- **`4` — Parada na Solicitante**: Ambulância chegou na unidade solicitante; aguardando registro de saída com o paciente (`idEtapa: 2`).
- **`5` — A Caminho da Executante (Destino)**: Ambulância saiu da solicitante rumo à unidade de destino; aguardando chegada ao destino (`idEtapa: 3`).
- **`6` — Parada na Executante (Destino)**: Ambulância chegou ao destino; aguardando liberação/saída do destino (`idEtapa: 4`).
- **`7` — Finalizado**: Transporte concluído (saída do destino registrada ou encerramento direto).
- **`9` — Ambulância Própria**: Transporte realizado por recurso próprio da unidade.

---

## 3. Fluxo de Dados & APIs

### 3.1. Instâncias Axios (`src/axios/`)
O projeto separa as chamadas HTTP em três clientes Axios:
1. **[`src/axios/axios-api.js`](../src/axios/axios-api.js)** (`baseURL: 'https://dev2.smsrio.org/ambulancias/api/'`):
   - Cliente principal que consome a API REST do back-end de Ambulâncias.
   - Autenticado via cabeçalho `Authorization: "Bearer " + baseStore.usuario.tokenAcesso`, montado nas actions das stores ou diretamente nos componentes.
2. **[`src/axios/axios-root.js`](../src/axios/axios-root.js)** (`baseURL: '/'`):
   - Aponta para a raiz do domínio hospedeiro para integrar com controladores PHP legados da plataforma SMS-Rio:
     - `GET publico/controller/listarSessao.php`: Recupera a sessão ativa do usuário em produção.
     - `POST publico/controller/consultarCADWEB.php`: Consulta dados demográficos do paciente no CADWEB a partir do CPF ou CNS, enviando um token **Google reCAPTCHA v3** gerado por `baseStore.atualizaToken()`.
3. **[`src/axios/axios.js`](../src/axios/axios.js)** (`baseURL: './server/controller/'`):
   - Instância residual para controladores locais relativos (mantida por compatibilidade).

### 3.2. Arquitetura de Estado com Pinia (`src/stores/`)
O gerenciamento de estado é dividido em **10 stores Pinia**:

1. **[`src/stores/base.js`](../src/stores/base.js) (`useBaseStore`)**:
   - Store central da aplicação. Mantém os dados do usuário logado (`usuario`, `usuarioGestao`), flag de carregamento global (`loading`), estado de erro/sucesso (`error` / `statusAjax`), token reCAPTCHA (`token`), controle de trava de modal (`travaModal`) e listas globais de domínio em `selects` (`TipoAmbulancia`, `Cargo`, `Glasgow`, `TipoUrgencia`, `OpcaoVentilacao`, `Unidades`, `UnidadesSolicitantes`, `UnidadesExecutantes`, `EmpresaAmbulancia`, `Cid`, `OpcaoRecusa`, `base`, etc.).
   - Ao iniciar o [`App.vue`](../src/App.vue), `baseStore.getOpcao(...)` pré-carrega os catálogos essenciais em paralelo.
2. **[`src/stores/solicitacao.js`](../src/stores/solicitacao.js) (`useSolicitacaoStore`)**:
   - Gerencia o formulário reativo de solicitação **Vaga Zero**, validações condicionais (ex.: protocolo Cegonha Carioca para gestantes, justificativa de ausência de CPF, cálculo de idade em meses para menores de 1 ano), busca de paciente no CADWEB (`getPaciente`) e envio (`solicitacao/inserir`).
3. **[`src/stores/agendamento/solicitacao.js`](../src/stores/agendamento/solicitacao.js) (`useSolicitacaoAgendamentoStore`)**:
   - Equivalente à store de solicitação, porém voltada para **Agendamento** (`solicitacao/agendamento/inserir`), incluindo campos de exame/retorno/alta, risco de transporte, precauções, equipamentos e múltiplos destinos.
4. **[`src/stores/regulacao.js`](../src/stores/regulacao.js) (`useRegulacaoStore`)**:
   - Gerencia a fila e paginação de solicitações Vaga Zero (`/regulacao/getLista`, `/solicitacao/getHistorico`), contadores por status (`count`), histórico de alterações de unidade executante (`regulacao/getHistoricoAlteracao`) e estatísticas de regulações por unidade (`regulacao/getQtdRegulacaoUnidExec`).
5. **[`src/stores/agendamento/regulacao.js`](../src/stores/agendamento/regulacao.js) (`useRegulacaoAgendamentoStore`)**:
   - Gerencia a fila, filtros e paginação de solicitações de Agendamento (`/regulacao/agendamento/getLista`, `/solicitacao/agendamento/getHistorico`) e histórico de alterações (`regulacao/agendamento/getHistoricoAlteracao`).
6. **[`src/stores/agendamento/regulacaoHoje.js`](../src/stores/agendamento/regulacaoHoje.js) (`useRegulacaoAgendamentoHojeStore`)**:
   - Gerencia especificamente a aba de **Agendamentos do Dia** na Central de Autorização (`GET /regulacao/agendamento/getLista?agendadosHoje=1`).
7. **[`src/stores/disparo.js`](../src/stores/disparo.js) (`useDisparoStore`)**:
   - Gerencia a listagem e paginação das solicitações em andamento na aba **Tempos** (`/disparo/getLista` para Vaga Zero e `/disparo/agendamento/getLista` para Agendamento), além da busca de equipes disponíveis para disparo (`/equipe/getLista`).
8. **[`src/stores/chat.js`](../src/stores/chat.js) (`useChatStore`)**:
   - Mantém a lista de mensagens (`listaChat`) da solicitação atualmente aberta no modal de chat e método `addMsg` acionado via WebSocket.
9. **[`src/stores/cadastroAmbulancia.js`](../src/stores/cadastroAmbulancia.js) (`useCadastroAmbulanciaStore`)**:
   - Gerencia o cadastro (`ambulancia/inserir`), listagem paginada (`ambulancia/getLista`) e alteração de status (`ambulancia/setStatus`) das ambulâncias.
10. **[`src/stores/cadastroProfissional.js`](../src/stores/cadastroProfissional.js) (`useCadastroProfissionalStore`)**:
    - Gerencia o cadastro (`equipe/setProfissional`), listagem paginada (`equipe/getProfissional`) e ativação/inativação (`equipe/setStatusProfissional`) dos profissionais das equipes.

### 3.3. Padrão Híbrido de Consumo de API e Feedback Global
- **Listagens e Cadastros Principais**: Executados via *actions* nas stores Pinia, utilizando o utilitário [`src/utils/formdata.js`](../src/utils/formdata.js) (`jsonToFormData`) quando o endpoint espera `FormData`.
- **Ações Transacionais de Modais**: Operações pontuais dentro de modais — como alterar tipo de ambulância (`regulacao/setTipoAmbulancia`), alterar unidade executante (`regulacao/setUnidadeExecutante`), colocar em regulação (`regulacao/setEmRegulacao`), autorizar liberação (`regulacao/setAutorizar`), cancelar (`solicitacao/setCancelar`), disparar ambulância (`disparo/inserir`), registrar tempos de etapa (`disparo/setTempo`), montar equipe diária (`equipe/setEquipe`) e enviar mensagens no chat (`chat/enviar`) — chamam diretamente a instância [`axios-api.js`](../src/axios/axios-api.js) dentro do próprio componente.
- **Feedback Visual Centralizado (`App.vue`)**: Tanto as stores quanto as chamadas diretas nos componentes manipulam `baseStore.loading` (que exibe/oculta o overlay global [`Loading.vue`](../src/components/layout/Loading.vue)) e atribuem objetos `{ status: Boolean, msg: String }` a `baseStore.error`. O componente raiz [`src/App.vue`](../src/App.vue) observa (`watch`) a propriedade computada `statusAjax` (`baseStore.error`) e abre automaticamente os modais globais de sucesso ou erro (`<vue-modality>`).

### 3.4. Comunicação em Tempo Real via WebSocket (`src/components/shared/websocket.js`)
- Inicializado no `onMounted` do [`src/App.vue`](../src/App.vue) através da função `startWebsocket()`.
- Conecta-se ao endpoint `wss://dev2.smsrio.org/wss2/ambulancias/regulador`.
- Possui reconexão automática (`setTimeout(startWebsocket, 5000)`) no evento `onclose`.
- Processa mensagens JSON recebidas no evento `onmessage` de acordo com a propriedade `op`:
  - **`op == "chat"`**: Empurra a nova mensagem para `useChatStore().listaChat` via `chatStore.addMsg( data.msg )` e rola o container `.box-chat` para o final.
  - **`op == "insert"`**: Insere imediatamente (`unshift`) a nova solicitação recebida no topo da fila `useRegulacaoStore().selects.Lista`, atualizando a tela do regulador em tempo real sem necessidade de recarregar a página.

---

## 4. Inventário dos Arquivos-Chave

Abaixo estão listados os **10 principais arquivos** (entre componentes estruturais, views de negócio, stores e utilitários) que sustentam o funcionamento do sistema:

| # | Arquivo | Tipo | Responsabilidade Principal |
| :-: | :--- | :--- | :--- |
| **1** | [`src/App.vue`](../src/App.vue) | Componente Raiz | Orquestra o layout principal (`AppHeader`, `RouterView`, `AppFooter`, `Loading`), inicializa a conexão WebSocket, atualiza o token reCAPTCHA v3, pré-carrega os catálogos globais na `baseStore` e gerencia os modais globais de feedback (sucesso/erro) observando `baseStore.error`. |
| **2** | [`src/router/router-guard.js`](../src/router/router-guard.js) | Guarda de Rotas | Centraliza a segurança de navegação: autentica via JWT em desenvolvimento (`VITE_URL`) ou via sessão PHP em produção (`listarSessao.php`), popula `baseStore.usuario`, identifica unidades de gestão (`usuarioGestao`) e valida o perfil `pamb`. |
| **3** | [`src/stores/base.js`](../src/stores/base.js) | Pinia Store | Estado global compartilhado (`useBaseStore`): armazena sessão/token do usuário, controle de loading/erros globais, integração com Google reCAPTCHA v3 (`atualizaToken`) e cache de todas as tabelas auxiliares (`selects`) consumidas pelos formulários e filtros. |
| **4** | [`src/components/shared/SolicitacaoTable.vue`](../src/components/shared/SolicitacaoTable.vue) | Componente Compartilhado | Tabela principal reutilizada nos módulos de **Regulação** e **Acompanhamento**. Renderiza a fila de solicitações, badges de status e tempos, alertas visuais de novas mensagens no chat (` pisca `), modais de Chat em tempo real, Dados Clínicos, Timeline e modal de Regulação (`modalRegular.vue`). |
| **5** | [`src/components/modals/modalRegular.vue`](../src/components/modals/modalRegular.vue) | Modal de Negócio | Núcleo da operação do Médico Regulador: exibe quadro clínico completo, histórico de recusas/alterações de destino, estatísticas de regulação por clínica/unidade, integração com Google Maps (`DirectionsService`) para cálculo de rota/distância e ações de bloquear ("Em Regulação"), alterar ambulância/urgência/destino, cancelar ou autorizar liberação. |
| **6** | [`src/components/autorizarLiberacao/AutorizarLiberacao.vue`](../src/components/autorizarLiberacao/AutorizarLiberacao.vue) | View / Operação de Frota | Painel da Central de Operações que articula o despacho de ambulâncias (`VagaZero.vue`, `Agendamento.vue`, `Hoje.vue`) com os modais de roteirização Leaflet/OpenRouteService (`Disparar.vue`, `DispararAgendamento.vue`) e o controle de etapas de deslocamento (`Tempos.vue`, `TemposAgendamento.vue`). |
| **7** | [`src/stores/solicitacao.js`](../src/stores/solicitacao.js) | Pinia Store | Concentra toda a regra de negócio e estado do formulário de solicitação **Vaga Zero**, incluindo integração com CADWEB (`consultarCADWEB.php`), regras etárias/obstétricas (Cegonha Carioca) e submissão para a API (`solicitacao/inserir`). |
| **8** | [`src/stores/regulacao.js`](../src/stores/regulacao.js) | Pinia Store | Gerencia o estado das filas de regulação e histórico Vaga Zero, filtros multicritério, contadores de status em tempo real, paginação e consultas de histórico de recusa/alteração de unidade executante. |
| **9** | [`src/components/cadastro/ambulancia/AtualizacaoDiaria.vue`](../src/components/cadastro/ambulancia/AtualizacaoDiaria.vue) | Componente de Gestão | Interface de montagem diária das equipes de plantão por ambulância (vinculando motorista, médico, enfermeiro e técnico de enfermagem de acordo com o tipo de ambulância: Básica, UTI, Cegonha, etc.) para disponibilizá-las no disparo. |
| **10** | [`src/components/shared/websocket.js`](../src/components/shared/websocket.js) | Utilitário Real-Time | Cliente WebSocket (`wss://dev2.smsrio.org/wss2/ambulancias/regulador`) com reconexão automática que alimenta reativamente a `useChatStore` (novas mensagens de chat) e a `useRegulacaoStore` (novas solicitações de ambulância). |
