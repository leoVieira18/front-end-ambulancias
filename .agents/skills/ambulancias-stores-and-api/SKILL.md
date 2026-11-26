---
name: ambulancias-stores-and-api
description: >-
  Padrões de consumo de API (Axios), gerenciamento de estado (Pinia stores),
  integração CADWEB/reCAPTCHA e eventos em tempo real via WebSocket no Front-end
  Ambulâncias. Use esta skill ao criar ou dar manutenção em chamadas HTTP, actions
  do Pinia, modais de feedback global ou chat em tempo real.
---

# Stores Pinia, Clientes HTTP e WebSocket — Front-end Ambulâncias

## 1. Clientes HTTP (`src/axios/`)

Sempre utilize a instância correta dependendo do destino da requisição:

| Instância | Arquivo | `baseURL` | Quando usar |
| :--- | :--- | :--- | :--- |
| **`axios-api`** | [`src/axios/axios-api.js`](../../../src/axios/axios-api.js) | `https://dev2.smsrio.org/ambulancias/api/` | Todas as chamadas de negócio da API REST de Ambulâncias. Exige header `Authorization: "Bearer " + baseStore.usuario.tokenAcesso`. |
| **`axios-root`** | [`src/axios/axios-root.js`](../../../src/axios/axios-root.js) | `/` | Controladores PHP da plataforma hospedeira (`publico/controller/listarSessao.php`, `publico/controller/consultarCADWEB.php`) e login local via `VITE_URL`. |
| **`axios`** | [`src/axios/axios.js`](../../../src/axios/axios.js) | `./server/controller/` | Legado; não utilizar para novos endpoints da API REST. |

---

## 2. Padrão de Loading e Feedback Global (`useBaseStore` + `App.vue`)

O componente raiz [`src/App.vue`](../../../src/App.vue) exibe automaticamente o spinner `<Loading />` e os modais `<vue-modality>` de sucesso ou erro observando `baseStore.loading` e `baseStore.error`.

Ao implementar qualquer chamada assíncrona (seja numa store ou num componente):
```javascript
const baseStore = useBaseStore();
baseStore.loading = true;
baseStore.error = null;

const config = {
  headers: {
    Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
  },
};

try {
  const resp = await axios.post("endpoint/acao", dados, config);
  baseStore.loading = false;
  if (resp.data.success) {
    baseStore.error = { status: true, msg: "Operação realizada com sucesso!" };
  } else {
    baseStore.error = { status: false, msg: resp.data.content };
  }
} catch (e) {
  baseStore.loading = false;
  baseStore.error = {
    status: false,
    msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
  };
}
```

---

## 3. Mapa das 10 Stores Pinia (`src/stores/`)

| Store (`defineStore`) | Arquivo | Estado e Actions Principais |
| :--- | :--- | :--- |
| `useBaseStore` (`base`) | `src/stores/base.js` | `usuario`, `usuarioGestao`, `loading`, `error`, `selects` (tabelas auxiliares carregadas via `getOpcao(item)`), `atualizaToken()` (Google reCAPTCHA v3). |
| `useSolicitacaoStore` (`solicitacao`) | `src/stores/solicitacao.js` | Formulário Vaga Zero (`form`), consulta CADWEB (`getPaciente`), `enviar()` -> `POST solicitacao/inserir` (via `jsonToFormData`). |
| `useSolicitacaoAgendamentoStore` (`solicitacaoAgendamento`) | `src/stores/agendamento/solicitacao.js` | Formulário Agendamento (`form`), consulta CADWEB (`getPaciente`), `enviar()` -> `POST solicitacao/agendamento/inserir`. |
| `useRegulacaoStore` (`regulacao`) | `src/stores/regulacao.js` | Fila e histórico Vaga Zero (`getLista`, `getHistorico`), contadores por status (`count`), `getHistoricoAlteracao`, `getQtdRegulacaoUnidExec`, `desbloquearSolicitacao`. |
| `useRegulacaoAgendamentoStore` (`regulacaoAgendamento`) | `src/stores/agendamento/regulacao.js` | Fila e histórico de Agendamento (`getLista`, `getHistorico`), `getHistoricoAlteracao`, `desbloquearSolicitacao`. |
| `useRegulacaoAgendamentoHojeStore` (`regulacaoAgendamentoHoje`) | `src/stores/agendamento/regulacaoHoje.js` | Aba "Agendamentos do Dia" (`GET /regulacao/agendamento/getLista?agendadosHoje=1`). |
| `useDisparoStore` (`disparo`) | `src/stores/disparo.js` | Filas de Tempos e Disparo (`getLista`, `getListaAgendamento`, `getListaEquipes` -> `GET /equipe/getLista`). |
| `useChatStore` (`chat`) | `src/stores/chat.js` | Mensagens do modal de chat ativo (`listaChat`, `addMsg`, `setChat`). Endpoints usados nos componentes: `chat/getMensagens`, `chat/enviar`, `chat/setLida`. |
| `useCadastroAmbulanciaStore` (`cadastroAmbulancia`) | `src/stores/cadastroAmbulancia.js` | Frota (`enviar` -> `POST ambulancia/inserir`, `getLista` -> `GET ambulancia/getLista`, `setStatus` -> `POST ambulancia/setStatus`). |
| `useCadastroProfissionalStore` (`cadastroProfissional`) | `src/stores/cadastroProfissional.js` | Equipe (`enviar` -> `POST equipe/setProfissional`, `getLista` -> `GET equipe/getProfissional`, `setStatus` -> `POST equipe/setStatusProfissional`). |

---

## 4. WebSocket em Tempo Real (`src/components/shared/websocket.js`)

- **Conexão**: `wss://dev2.smsrio.org/wss2/ambulancias/regulador` (iniciado em `App.vue` via `startWebsocket()`, reconecta em 5s no `onclose`).
- **Eventos (`data.op`)**:
  - `op === "chat"`: Chama `useChatStore().addMsg(data.msg)` e faz scroll automático de `.box-chat`.
  - `op === "insert"`: Faz `useRegulacaoStore().selects.Lista.unshift(data.msg)` para exibir novas solicitações instantaneamente na fila de regulação.
